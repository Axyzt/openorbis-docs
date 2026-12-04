# orbis/AudioOut.h

```c
#include <orbis/AudioOut.h>
```

## Fonctions avec prototype (AudioOut.h)

### sceAudioOutClose

Ferme un port audio et libère ses ressources.

- Header: `orbis/AudioOut.h` (line 14)
- Édition de liens: `-lSceAudioOut`
- NID: `s1--uE9mBFw`

```c
int32_t sceAudioOutClose(int32_t);
```

Commentaire du header: Close the audio out handle & resource.

**Paramètres**

1. `handle` (`int32_t`): Handle du port.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutGetLastOutputTime

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AudioOut.h` (line 17)
- Édition de liens: `-lSceAudioOut`
- NID: `Ptlts326pds`

```c
int32_t sceAudioOutGetLastOutputTime(int32_t, uint64_t *);
```

Commentaire du header: Gets the last output process time.

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`uint64_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutGetPortState

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AudioOut.h` (line 20)
- Édition de liens: `-lSceAudioOut`
- NID: `GrQ9s4IrNaQ`

```c
int32_t sceAudioOutGetPortState(int32_t, void *);
```

Commentaire du header: Gets the port state.

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`void *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutGetSystemState

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AudioOut.h` (line 23)
- Édition de liens: `-lSceAudioOut`
- NID: `R5hemoKKID8`

```c
int32_t sceAudioOutGetSystemState(void *);
```

Commentaire du header: Gets the system state

**Paramètres**

1. `non nommé` (`void *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutInit

Initialise la sortie audio. À appeler avant tout sceAudioOutOpen.

- Header: `orbis/AudioOut.h` (line 26)
- Édition de liens: `-lSceAudioOut`
- NID: `JfEPXVxhFqA`

```c
int32_t sceAudioOutInit(void);
```

Commentaire du header: Audio Out Init

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: 4250bf6

**Guides**: audio

### sceAudioOutMasteringGetState

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AudioOut.h` (line 29)
- Édition de liens: `-lSceAudioOut`
- NID: `r+qKw+ueD+Q`

```c
int32_t sceAudioOutMasteringGetState(void *);
```

**Paramètres**

1. `non nommé` (`void *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutMasteringInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AudioOut.h` (line 30)
- Édition de liens: `-lSceAudioOut`
- NID: `xX4RLegarbg`

```c
int32_t sceAudioOutMasteringInit(uint32_t);
```

**Paramètres**

1. `non nommé` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutOpen

Ouvre un port de sortie audio pour un utilisateur.

- Header: `orbis/AudioOut.h` (line 33)
- Édition de liens: `-lSceAudioOut`
- NID: `ekNvsT22rsY`

```c
int32_t sceAudioOutOpen(OrbisUserServiceUserId UserId, enum OrbisAudioOutPort, int32_t, uint32_t length, uint32_t sample_rate, uint32_t param_type);
```

Commentaire du header: Opens the audio port to the system.

**Paramètres**

1. `UserId` (`OrbisUserServiceUserId`): Utilisateur ; les exemples passent ORBIS_USER_SERVICE_USER_ID_SYSTEM (0xFF).
2. `OrbisAudioOutPort` (`enum`): Port, ORBIS_AUDIO_OUT_PORT_TYPE_MAIN.
3. `index` (`int32_t`): 0 dans les exemples.
4. `length` (`uint32_t`): Échantillons par canal et par bloc (256).
5. `sample_rate` (`uint32_t`): Fréquence en Hz (48000).
6. `param_type` (`uint32_t`): Format, ORBIS_AUDIO_OUT_PARAM_FORMAT_*.

**Retour**: `int32_t` : Handle strictement positif en cas de succès.

**Utilisation dans les exemples**

`samples/audio-wav/audio-wav/main.cpp:38`

```cpp
    }

    // Open a handle to audio output device
    audio = sceAudioOutOpen(userId, ORBIS_AUDIO_OUT_PORT_TYPE_MAIN, 0, 256, 48000, ORBIS_AUDIO_OUT_PARAM_FORMAT_S16_STEREO);

    if (audio <= 0)
    {
```


**Commits ayant modifié la déclaration**: 80fc9b5, 4250bf6

**Guides**: audio

### sceAudioOutOutput

Envoie un bloc d'échantillons. Avec un pointeur NULL, attend la fin du bloc précédent.

- Header: `orbis/AudioOut.h` (line 36)
- Édition de liens: `-lSceAudioOut`
- NID: `QOQtbeDqsT4`

```c
int32_t sceAudioOutOutput(int32_t, const void *);
```

**Paramètres**

1. `handle` (`int32_t`): Handle du port.
2. `data` (`const void *`): Bloc de `length` échantillons par canal, ou NULL.

**Retour**: `int32_t` : Négatif en cas d'erreur.

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: 4250bf6

**Guides**: audio

### sceAudioOutOutputs

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AudioOut.h` (line 37)
- Édition de liens: `-lSceAudioOut`
- NID: `w3PdaSTSwGE`

```c
int32_t sceAudioOutOutputs(void *, uint32_t);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudioOutSetVolume

Règle le volume d'un port. Les valeurs attendues ne sont pas documentées dans le header.

- Header: `orbis/AudioOut.h` (line 38)
- Édition de liens: `-lSceAudioOut`
- NID: `b+uAV89IlxE`

```c
int32_t sceAudioOutSetVolume(int32_t, int32_t, int32_t *);
```

**Paramètres**

1. `handle` (`int32_t`): Handle du port.
2. `flags` (`int32_t`): Sélection des canaux (non documentée).
3. `volumes` (`int32_t *`): Tableau de volumes.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (AudioOut.h)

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

