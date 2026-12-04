# orbis/AudioOut.h

```c
#include <orbis/AudioOut.h>
```

## Functions with a prototype (AudioOut.h)

### sceAudioOutClose

Closes an audio port and releases its resources.

- Header: `orbis/AudioOut.h` (line 14)
- Link flag: `-lSceAudioOut`
- NID: `s1--uE9mBFw`

```c
int32_t sceAudioOutClose(int32_t);
```

Header comment: Close the audio out handle & resource.

**Parameters**

1. `handle` (`int32_t`): Port handle.

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutGetLastOutputTime

No written description: only the header declaration is known.

- Header: `orbis/AudioOut.h` (line 17)
- Link flag: `-lSceAudioOut`
- NID: `Ptlts326pds`

```c
int32_t sceAudioOutGetLastOutputTime(int32_t, uint64_t *);
```

Header comment: Gets the last output process time.

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`uint64_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutGetPortState

No written description: only the header declaration is known.

- Header: `orbis/AudioOut.h` (line 20)
- Link flag: `-lSceAudioOut`
- NID: `GrQ9s4IrNaQ`

```c
int32_t sceAudioOutGetPortState(int32_t, void *);
```

Header comment: Gets the port state.

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`void *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutGetSystemState

No written description: only the header declaration is known.

- Header: `orbis/AudioOut.h` (line 23)
- Link flag: `-lSceAudioOut`
- NID: `R5hemoKKID8`

```c
int32_t sceAudioOutGetSystemState(void *);
```

Header comment: Gets the system state

**Parameters**

1. `unnamed` (`void *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutInit

Initialises audio output. Call it before any sceAudioOutOpen.

- Header: `orbis/AudioOut.h` (line 26)
- Link flag: `-lSceAudioOut`
- NID: `JfEPXVxhFqA`

```c
int32_t sceAudioOutInit(void);
```

Header comment: Audio Out Init

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/ootk/ootk_AudioManager.cpp:4`

```cpp
#include "ootk_AudioManager.hpp"

ootk::AudioManager::AudioManager() {
    int ok{sceAudioOutInit()};
    if (ok < ORBIS_OK) {
        throw Exception("Failed to initialize AudioOut, %d.", ok);
    }
```

`samples/audio-wav/audio-wav/main.cpp:29`

```cpp
    sceUserServiceInitialize(NULL);

    // Initialize audio output library
    rc = sceAudioOutInit();

    if (rc != 0)
    {
```


**Commits that changed the declaration**: 4250bf6

**Guides**: audio

### sceAudioOutMasteringGetState

No written description: only the header declaration is known.

- Header: `orbis/AudioOut.h` (line 29)
- Link flag: `-lSceAudioOut`
- NID: `r+qKw+ueD+Q`

```c
int32_t sceAudioOutMasteringGetState(void *);
```

**Parameters**

1. `unnamed` (`void *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutMasteringInit

No written description: only the header declaration is known.

- Header: `orbis/AudioOut.h` (line 30)
- Link flag: `-lSceAudioOut`
- NID: `xX4RLegarbg`

```c
int32_t sceAudioOutMasteringInit(uint32_t);
```

**Parameters**

1. `unnamed` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutOpen

Opens an audio output port for a user.

- Header: `orbis/AudioOut.h` (line 33)
- Link flag: `-lSceAudioOut`
- NID: `ekNvsT22rsY`

```c
int32_t sceAudioOutOpen(OrbisUserServiceUserId UserId, enum OrbisAudioOutPort, int32_t, uint32_t length, uint32_t sample_rate, uint32_t param_type);
```

Header comment: Opens the audio port to the system.

**Parameters**

1. `UserId` (`OrbisUserServiceUserId`): User; samples pass ORBIS_USER_SERVICE_USER_ID_SYSTEM (0xFF).
2. `OrbisAudioOutPort` (`enum`): Port, ORBIS_AUDIO_OUT_PORT_TYPE_MAIN.
3. `index` (`int32_t`): 0 in the samples.
4. `length` (`uint32_t`): Samples per channel per block (256).
5. `sample_rate` (`uint32_t`): Rate in Hz (48000).
6. `param_type` (`uint32_t`): Format, ORBIS_AUDIO_OUT_PARAM_FORMAT_*.

**Return value**: `int32_t` : Positive handle on success.

**Usage in the samples**

`samples/audio-wav/audio-wav/main.cpp:38`

```cpp
    }

    // Open a handle to audio output device
    audio = sceAudioOutOpen(userId, ORBIS_AUDIO_OUT_PORT_TYPE_MAIN, 0, 256, 48000, ORBIS_AUDIO_OUT_PARAM_FORMAT_S16_STEREO);

    if (audio <= 0)
    {
```


**Commits that changed the declaration**: 80fc9b5, 4250bf6

**Guides**: audio

### sceAudioOutOutput

Queues one block of samples. With a NULL pointer, waits for the previous block to finish.

- Header: `orbis/AudioOut.h` (line 36)
- Link flag: `-lSceAudioOut`
- NID: `QOQtbeDqsT4`

```c
int32_t sceAudioOutOutput(int32_t, const void *);
```

**Parameters**

1. `handle` (`int32_t`): Port handle.
2. `data` (`const void *`): Block of `length` samples per channel, or NULL.

**Return value**: `int32_t` : Negative on error.

**Usage in the samples**

`samples/audio-wav/audio-wav/main.cpp:74`

```cpp
        pSample = &pSampleData[sOffs];

        /* Output audio */
        sceAudioOutOutput(audio, NULL);	// NULL: wait for completion

        if (sceAudioOutOutput(audio, pSample) < 0) {
```

`samples/audio-wav/audio-wav/main.cpp:76`

```cpp
        /* Output audio */
        sceAudioOutOutput(audio, NULL);	// NULL: wait for completion

        if (sceAudioOutOutput(audio, pSample) < 0) {

            printf("Failed to output audio\n");
            return -1;
```


**Commits that changed the declaration**: 4250bf6

**Guides**: audio

### sceAudioOutOutputs

No written description: only the header declaration is known.

- Header: `orbis/AudioOut.h` (line 37)
- Link flag: `-lSceAudioOut`
- NID: `w3PdaSTSwGE`

```c
int32_t sceAudioOutOutputs(void *, uint32_t);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudioOutSetVolume

Sets a port's volume. The header does not document the expected values.

- Header: `orbis/AudioOut.h` (line 38)
- Link flag: `-lSceAudioOut`
- NID: `b+uAV89IlxE`

```c
int32_t sceAudioOutSetVolume(int32_t, int32_t, int32_t *);
```

**Parameters**

1. `handle` (`int32_t`): Port handle.
2. `flags` (`int32_t`): Channel selection (undocumented).
3. `volumes` (`int32_t *`): Volume array.

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (AudioOut.h)

```text
sceAudioOutA3dControl  Iz9X7ISldhs  -lSceAudioOut
sceAudioOutA3dExit  9RVIoocOVAo  -lSceAudioOut
sceAudioOutA3dInit  n7KgxE8rOuE  -lSceAudioOut
sceAudioOutAttachToApplicationByPid  WBAO6-n0-4M  -lSceAudioOut
sceAudioOutChangeAppModuleState  O3FM2WXIJaI  -lSceAudioOut
sceAudioOutDetachFromApplicationByPid  ol4LbeTG8mc  -lSceAudioOut
sceAudioOutExConfigureOutputMode  r1V9IFEE+Ts  -lSceAudioOut
sceAudioOutExGetSystemInfo  wZakRQsWGos  -lSceAudioOut
sceAudioOutExPtClose  xjjhT5uw08o  -lSceAudioOut
sceAudioOutExPtGetLastOutputTime  DsST7TNsyfo  -lSceAudioOut
sceAudioOutExPtOpen  4UlW3CSuCa4  -lSceAudioOut
sceAudioOutExSystemInfoIsSupportedAudioOutExMode  Xcj8VTtnZw0  -lSceAudioOut
sceAudioOutGetFocusEnablePid  I3Fwcmkg5Po  -lSceAudioOut
sceAudioOutGetHandleStatusInfo  Y3lXfCFEWFY  -lSceAudioOut
sceAudioOutGetInfo  -00OAutAw+c  -lSceAudioOut
sceAudioOutGetInfoOpenNum  RqmKxBqB8B4  -lSceAudioOut
sceAudioOutGetSimulatedHandleStatusInfo  pWmS7LajYlo  -lSceAudioOut
sceAudioOutGetSimulatedHandleStatusInfo2  oPLghhAWgMM  -lSceAudioOut
sceAudioOutGetSparkVss  5+r7JYHpkXg  -lSceAudioOut
sceAudioOutInitIpmiGetSession  n16Kdoxnvl0  -lSceAudioOut
sceAudioOutMasteringSetParam  4055yaUg3EY  -lSceAudioOut
sceAudioOutMasteringTerm  RVWtUgoif5o  -lSceAudioOut
sceAudioOutMbusInit  -LXhcGARw3k  -lSceAudioOut
sceAudioOutOpenEx  qLpSK75lXI4  -lSceAudioOut
sceAudioOutPtClose  MapHTgeogbk  -lSceAudioOut
sceAudioOutPtGetLastOutputTime  YZaq+UKbriQ  -lSceAudioOut
sceAudioOutPtOpen  xyT8IUCL3CI  -lSceAudioOut
sceAudioOutSetConnections  o4OLQQqqA90  -lSceAudioOut
sceAudioOutSetConnectionsForUser  QHq2ylFOZ0k  -lSceAudioOut
sceAudioOutSetDevConnection  r9KGqGpwTpg  -lSceAudioOut
sceAudioOutSetHeadphoneOutMode  08MKi2E-RcE  -lSceAudioOut
sceAudioOutSetJediJackVolume  18IVGrIQDU4  -lSceAudioOut
sceAudioOutSetJediSpkVolume  h0o+D4YYr1k  -lSceAudioOut
sceAudioOutSetMainOutput  KI9cl22to7E  -lSceAudioOut
sceAudioOutSetMixLevelPadSpk  wVwPU50pS1c  -lSceAudioOut
sceAudioOutSetMorpheusParam  eeRsbeGYe20  -lSceAudioOut
sceAudioOutSetMorpheusWorkingMode  IZrItPnflBM  -lSceAudioOut
sceAudioOutSetPortConnections  Gy0ReOgXW00  -lSceAudioOut
sceAudioOutSetPortStatuses  oRBFflIrCg0  -lSceAudioOut
sceAudioOutSetRecMode  ae-IVPMSWjU  -lSceAudioOut
sceAudioOutSetSparkParam  d3WL2uPE1eE  -lSceAudioOut
sceAudioOutSetUsbVolume  X7Cfsiujm8Y  -lSceAudioOut
sceAudioOutSetVolumeDown  rho9DH-0ehs  -lSceAudioOut
sceAudioOutStartAuxBroadcast  I91P0HAPpjw  -lSceAudioOut
sceAudioOutStartSharePlay  uo+eoPzdQ-s  -lSceAudioOut
sceAudioOutStopAuxBroadcast  AImiaYFrKdc  -lSceAudioOut
sceAudioOutStopSharePlay  teCyKKZPjME  -lSceAudioOut
sceAudioOutSuspendResume  95bdtHdNUic  -lSceAudioOut
sceAudioOutSysConfigureOutputMode  oRJZnXxok-M  -lSceAudioOut
sceAudioOutSysGetHdmiMonitorInfo  Tf9-yOJwF-A  -lSceAudioOut
sceAudioOutSysGetSystemInfo  y2-hP-KoTMI  -lSceAudioOut
sceAudioOutSysHdmiMonitorInfoIsSupportedAudioOutMode  YV+bnMvMfYg  -lSceAudioOut
sceAudioOutSystemControlGet  JEHhANREcLs  -lSceAudioOut
sceAudioOutSystemControlSet  9CHWVv6r3Dg  -lSceAudioOut
```

