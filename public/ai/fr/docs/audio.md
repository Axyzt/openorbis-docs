# Audio

Lier : `-lSceAudioOut -lSceUserService`.

## Lire du PCM 16 bits stéréo

L'exemple `audio-wav` décode le fichier avec [dr_wav](https://mackron.github.io/dr_wav), puis envoie des blocs de 256 échantillons par canal.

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
    if (!drwav_init_file(&wav, "/app0/assets/audio/musique.wav", NULL)) return -1;

    size_t count = wav.totalPCMFrameCount * wav.channels;
    drwav_int16 *samples = (drwav_int16 *)malloc(count * sizeof(drwav_int16));
    drwav_read_pcm_frames_s16(&wav, wav.totalPCMFrameCount, samples);

    for (size_t off = 0;;) {
        sceAudioOutOutput(audio, NULL);              // attend la fin du bloc précédent
        sceAudioOutOutput(audio, samples + off);
        off += 256 * 2;
        if (off + 256 * 2 > count) off = 0;
    }
}
```

> [!NOTE]
> L'exemple suppose un fichier à **48 kHz stéréo**. Dans cette version, la condition de rebouclage a été resserrée pour ne pas lire après la fin du tampon.

## Formats

| `ORBIS_AUDIO_OUT_PARAM_FORMAT_…` | Valeur |
|---|---|
| `S16_MONO` | 0 |
| `S16_STEREO` | 1 |
| `FLOAT_MONO` | 3 |
| `FLOAT_STEREO` | 4 |
