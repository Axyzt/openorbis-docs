# Audio

Link: `-lSceAudioOut -lSceUserService`.

## Play 16-bit stereo PCM

The `audio-wav` sample decodes the file with [dr_wav](https://mackron.github.io/dr_wav), then sends blocks of 256 samples per channel.

```cpp
#define DR_WAV_IMPLEMENTATION
#include "dr_wav.h"
#include <stdlib.h>
#include <orbis/AudioOut.h>
#include <orbis/UserService.h>

int main()
{
    sceUserServiceInitialize(NULL);
    if (sceAudioOutInit() != 0) return -1;

    int32_t audio = sceAudioOutOpen(
        ORBIS_USER_SERVICE_USER_ID_SYSTEM,
        ORBIS_AUDIO_OUT_PORT_TYPE_MAIN, 0,
        256, 48000,
        ORBIS_AUDIO_OUT_PARAM_FORMAT_S16_STEREO);
    if (audio <= 0) return -1;

    drwav wav;
    if (!drwav_init_file(&wav, "/app0/assets/audio/music.wav", NULL)) return -1;

    size_t count = wav.totalPCMFrameCount * wav.channels;
    drwav_int16 *samples = (drwav_int16 *)malloc(count * sizeof(drwav_int16));
    drwav_read_pcm_frames_s16(&wav, wav.totalPCMFrameCount, samples);

    for (size_t off = 0;;) {
        sceAudioOutOutput(audio, NULL);              // wait for the previous block
        sceAudioOutOutput(audio, samples + off);
        off += 256 * 2;
        if (off + 256 * 2 > count) off = 0;
    }
}
```

> [!NOTE]
> The sample assumes a **48 kHz stereo** file. In this version, the loop-back condition was tightened to avoid reading past the end of the buffer.

## Formats

| `ORBIS_AUDIO_OUT_PARAM_FORMAT_…` | Value |
|---|---|
| `S16_MONO` | 0 |
| `S16_STEREO` | 1 |
| `FLOAT_MONO` | 3 |
| `FLOAT_STEREO` | 4 |
