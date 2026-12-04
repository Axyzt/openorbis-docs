# orbis/SystemService.h

```c
#include <orbis/SystemService.h>
```

## Fonctions avec prototype (SystemService.h)

### sceSystemServiceHideSplashScreen

Masque l'écran de démarrage de l'application.

- Header: `orbis/SystemService.h` (line 13)
- Édition de liens: `-lSceSystemService`
- NID: `Vo5V8KAwCmk`

```c
int32_t sceSystemServiceHideSplashScreen(void);
```

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/piglet/piglet/PigletApplication.cpp:553`

```cpp
        // need to load it once, no need to unload.
        sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_SYSTEM_SERVICE);

        ret = sceSystemServiceHideSplashScreen();
        if (ret < ORBIS_OK) {
            std::cerr << "sceSystemServiceHideSplashScreen failed: " << std::hex << ret << std::endl;
            goto err;
```


**Commits ayant modifié la déclaration**: 6814f08, 4250bf6

### sceSystemServiceParamGetInt

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 14)
- Édition de liens: `-lSceSystemService`
- NID: `fZo48un7LK4`

```c
int32_t sceSystemServiceParamGetInt(int32_t paramId, int32_t *value);
```

**Paramètres**

1. `paramId` (`int32_t`)
2. `value` (`int32_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: e5ff4be, 4250bf6

### sceSystemServiceParamGetString

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 15)
- Édition de liens: `-lSceSystemService`
- NID: `SsC-m-S9JTA`

```c
int32_t sceSystemServiceParamGetString(int32_t paramId, char *buf, size_t bufSize);
```

**Paramètres**

1. `paramId` (`int32_t`)
2. `buf` (`char *`)
3. `bufSize` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: e5ff4be, 4250bf6

### sceSystemServiceGetAppIdOfBigApp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 16)
- Édition de liens: `-lSceSystemService`
- NID: `f4oDTxAJCHE`

```c
int32_t sceSystemServiceGetAppIdOfBigApp(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 6814f08, f071a1c, 4250bf6

### sceSystemServiceGetAppIdOfMiniApp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 17)
- Édition de liens: `-lSceSystemService`
- NID: `BBSmGrxok5o`

```c
int32_t sceSystemServiceGetAppIdOfMiniApp(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 6814f08, f071a1c, 4250bf6

### sceLncUtilLaunchApp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 18)
- Édition de liens: `-lSceLncUtil`
- NID: `+nRJUD-7qCk`

```c
int32_t sceLncUtilLaunchApp(const char* title_id, const char* argv[], LncAppParam* param);
```

**Paramètres**

1. `title_id` (`const char*`)
2. `argv` (`const char*[]`)
3. `param` (`LncAppParam*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 616c1f4

### sceSystemServiceKillApp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 19)
- Édition de liens: `-lSceSystemService`
- NID: `N4RkyJh7FtA`

```c
int32_t sceSystemServiceKillApp(uint32_t appid, int32_t opt, int32_t method, int32_t reason);
```

**Paramètres**

1. `appid` (`uint32_t`)
2. `opt` (`int32_t`)
3. `method` (`int32_t`)
4. `reason` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, f071a1c, 4250bf6

### sceSystemServiceAddLocalProcess

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 21)
- Édition de liens: `-lSceSystemService`
- NID: `0cl8SuwosPQ`

```c
int32_t sceSystemServiceAddLocalProcess(int app_id, const char* eboot_path, int param_size, const char* args[]);
```

**Paramètres**

1. `app_id` (`int`)
2. `eboot_path` (`const char*`)
3. `param_size` (`int`)
4. `args` (`const char*[]`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 3fe9eeb, fab6938, 4250bf6

### sceSystemServiceLaunchApp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 60)
- Édition de liens: `-lSceSystemService`
- NID: `l4FB3wNa-Ac`

```c
int32_t sceSystemServiceLaunchApp(const char* title_id, const char* argv[], LncAppParam* param);
```

**Paramètres**

1. `title_id` (`const char*`)
2. `argv` (`const char*[]`)
3. `param` (`LncAppParam*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: fffa2eb, 4250bf6

### sceSystemServiceLoadExec

Remplace le programme courant par un autre exécutable.

- Header: `orbis/SystemService.h` (line 64)
- Édition de liens: `-lSceSystemService`
- NID: `JoBqSQt1yyA`

```c
int32_t sceSystemServiceLoadExec(const char *path, const char *args[]);
```

**Paramètres**

1. `path` (`const char *`): Chemin.
2. `args` (`const char *[]`): Arguments, terminés par NULL.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 1f33167, 4250bf6

### sceSystemServiceRegisterDaemon

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 73)
- Édition de liens: `-lSceSystemService`
- NID: `Pi3K47Xw0ss`

```c
int32_t sceSystemServiceRegisterDaemon();
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 79a725c, 4250bf6

### sceSystemStateMgrIsStandbyModeEnabled

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 91)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `j3IrOCL+DmM`

```c
bool sceSystemStateMgrIsStandbyModeEnabled();
```

**Retour**: `bool`

**Commits ayant modifié la déclaration**: 965cfae

### sceSystemStateMgrGetTriggerCode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 92)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `wlxvESTUplk`

```c
int sceSystemStateMgrGetTriggerCode();
```

**Retour**: `int`

**Commits ayant modifié la déclaration**: 965cfae

### sceSystemStateMgrWakeUp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 93)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `6gtqLPVTdJY`

```c
int sceSystemStateMgrWakeUp(enum TriggerCode trigger);
```

**Paramètres**

1. `trigger` (`enum TriggerCode`)

**Retour**: `int`

**Commits ayant modifié la déclaration**: 965cfae

### sceSystemStateMgrReboot

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 94)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `uR1wFHXX1XQ`

```c
int sceSystemStateMgrReboot();
```

**Retour**: `int`

**Commits ayant modifié la déclaration**: 965cfae

### sceSystemStateMgrTurnOff

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 95)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `gK3EX6ZKtKc`

```c
int sceSystemStateMgrTurnOff();
```

**Retour**: `int`

**Commits ayant modifié la déclaration**: 965cfae

### sceSystemStateMgrEnterStandby

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 96)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `Laac0S4FuhE`

```c
int sceSystemStateMgrEnterStandby();
```

**Retour**: `int`

**Commits ayant modifié la déclaration**: 965cfae

### sceSystemStateMgrGetCurrentState

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SystemService.h` (line 97)
- Édition de liens: `-lSceSystemStateMgr`
- NID: `ze0ky5Q1yE8`

```c
int sceSystemStateMgrGetCurrentState();
```

**Retour**: `int`

**Commits ayant modifié la déclaration**: 965cfae

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (SystemService.h)

```text
sceSystemServiceAcquireFb0  0z7srulNt7U  -lSceSystemService
sceSystemServiceAddLocalProcessForPsmKit  cltshBrDLC0  -lSceSystemService
sceSystemServiceChangeAcpClock  FI+VqGdttvI  -lSceSystemService
sceSystemServiceChangeCpuClock  ec72vt3WEQo  -lSceSystemService
sceSystemServiceChangeGpuClock  Z5RgV4Chwxg  -lSceSystemService
sceSystemServiceChangeMemoryClock  LFo00RWzqRU  -lSceSystemService
sceSystemServiceChangeMemoryClockToBaseMode  MyBXslDE+2o  -lSceSystemService
sceSystemServiceChangeMemoryClockToDefault  qv+X8gozqF4  -lSceSystemService
sceSystemServiceChangeMemoryClockToMultiMediaMode  fOsE5pTieqY  -lSceSystemService
sceSystemServiceChangeNumberOfGpuCu  5MLppFJZyX4  -lSceSystemService
sceSystemServiceChangeSamuClock  lgTlIAEJ33M  -lSceSystemService
sceSystemServiceChangeUvdClock  BQUi7AW+2tQ  -lSceSystemService
sceSystemServiceChangeVceClock  fzguXBQzNvI  -lSceSystemService
sceSystemServiceDisableMusicPlayer  x1UB9bwDSOw  -lSceSystemService
sceSystemServiceDisablePersonalEyeToEyeDistanceSetting  Mr1IgQaRff0  -lSceSystemService
sceSystemServiceDisableSuspendConfirmationDialog  PQ+SjXAg3EM  -lSceSystemService
sceSystemServiceEnablePersonalEyeToEyeDistanceSetting  O3irWUQ2s-g  -lSceSystemService
sceSystemServiceEnableSuspendConfirmationDialog  Rn32O5PDlmo  -lSceSystemService
sceSystemServiceGetAppFocusedAppStatus  xjE7xLfrLUk  -lSceSystemService
sceSystemServiceGetAppStatus  t5ShV0jWEFE  -lSceSystemService
sceSystemServiceGetAppType  YLbhAXS20C0  -lSceSystemService
sceSystemServiceGetDisplaySafeAreaInfo  1n37q1Bvc5Y  -lSceSystemService
sceSystemServiceGetEventForDaemon  JFg3az5ITN4  -lSceSystemService
sceSystemServiceGetGpuLoadEmulationMode  4imyVMxX5-8  -lSceSystemService
sceSystemServiceGetLocalProcessStatusList  ZNIuJjqdtgI  -lSceSystemService
sceSystemServiceGetParentSocket  UMIlrOlGNQU  -lSceSystemService
sceSystemServiceGetParentSocketForPsmKit  4ZYuSI8i2aM  -lSceSystemService
sceSystemServiceGetPSButtonEvent  gbUBqHCEgAI  -lSceSystemService
sceSystemServiceGetRenderingMode  jA629PcMCKU  -lSceSystemService
sceSystemServiceGetStatus  rPo6tV8D9bM  -lSceSystemService
sceSystemServiceGetTitleWorkaroundInfo  VrvpoJEoSSU  -lSceSystemService
sceSystemServiceGetVersionNumberOfCameraCalibrationData  s4OcLqLsKn0  -lSceSystemService
sceSystemServiceIsAppSuspended  d-15YTCUMVU  -lSceSystemService
sceSystemServiceIsBgmPlaying  SYqaqLuQU6w  -lSceSystemService
sceSystemServiceIsEyeToEyeDistanceAdjusted  O4x1B7aXRYE  -lSceSystemService
sceSystemServiceIsScreenSaverOn  bMDbofWFNfQ  -lSceSystemService
sceSystemServiceIsShellUiFgAndGameBgCpuMode  KQFyDkgAjVs  -lSceSystemService
sceSystemServiceKillLocalProcess  6jpZY0WUwLM  -lSceSystemService
sceSystemServiceKillLocalProcessForPsmKit  7cTc7seJLfQ  -lSceSystemService
sceSystemServiceLaunchEventDetails  wX9wVFaegaM  -lSceSystemService
sceSystemServiceLaunchTournamentsTeamProfile  wIc92b0x6hk  -lSceSystemService
sceSystemServiceLaunchWebBrowser  -+3hY+y8bNo  -lSceSystemService
sceSystemServiceNavigateToAnotherApp  9ScDVErRRgw  -lSceSystemService
sceSystemServiceNavigateToGoBack  e4E3MIEAS2A  -lSceSystemService
sceSystemServiceNavigateToGoBackWithValue  ZeubLhPDitw  -lSceSystemService
sceSystemServiceNavigateToGoHome  x2-o9eBw3ZU  -lSceSystemService
sceSystemServicePowerTick  XbbJC3E+L5M  -lSceSystemService
sceSystemServiceRaiseExceptionLocalProcess  2xenlv7M-UU  -lSceSystemService
sceSystemServiceReceiveEvent  656LMQSrg6U  -lSceSystemService
sceSystemServiceReenableMusicPlayer  9kPCz7Or+1Y  -lSceSystemService
sceSystemServiceReleaseFb0  Oms065qIClY  -lSceSystemService
sceSystemServiceReportAbnormalTermination  3s8cHiCBKBE  -lSceSystemService
sceSystemServiceRequestCameraCalibration  3ZFpzcRqYsk  -lSceSystemService
sceSystemServiceRequestToChangeRenderingMode  P71fvnHyFTQ  -lSceSystemService
sceSystemServiceResumeLocalProcess  tMuzuZcUIcA  -lSceSystemService
sceSystemServiceSetControllerFocusPermission  DNE77sfNw5Y  -lSceSystemService
sceSystemServiceSetGpuLoadEmulationMode  eLWnPuja+Y8  -lSceSystemService
sceSystemServiceSetOutOfVrPlayAreaFlag  Xn-eH9-Fu60  -lSceSystemService
sceSystemServiceSetOutOfVrPlayZoneWarning  sgRPNJjrWjg  -lSceSystemService
sceSystemServiceShowControllerSettings  w9wlKcHrmm8  -lSceSystemService
sceSystemServiceShowDisplaySafeAreaSettings  tPfQU2pD4-M  -lSceSystemService
sceSystemServiceShowEyeToEyeDistanceSetting  f8eZvJ8hV6o  -lSceSystemService
sceSystemServiceSuspendBackgroundApp  vY1-RZtvvbk  -lSceSystemService
sceSystemServiceSuspendLocalProcess  kTiAx7e2zU4  -lSceSystemService
sceSystemServiceTickVideoPlayback  zlXqkzPY-ds  -lSceSystemService
sceSystemServiceTurnOffScreenSaver  vOhqz-IMiW4  -lSceSystemService
```

