# orbis/SystemService.h

```c
#include <orbis/SystemService.h>
```

## Functions with a prototype (SystemService.h)

### sceSystemServiceHideSplashScreen

Hides the application's splash screen.

- Header: `orbis/SystemService.h` (line 13)
- Link flag: `-lSceSystemService`
- NID: `Vo5V8KAwCmk`

```c
int32_t sceSystemServiceHideSplashScreen(void);
```

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/piglet/piglet/PigletApplication.cpp:553`

```cpp
        // need to load it once, no need to unload.
        sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_SYSTEM_SERVICE);

        ret = sceSystemServiceHideSplashScreen();
        if (ret < ORBIS_OK) {
            std::cerr << "sceSystemServiceHideSplashScreen failed: " << std::hex << ret << std::endl;
            goto err;
```


**Commits that changed the declaration**: 6814f08, 4250bf6

### sceSystemServiceParamGetInt

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 14)
- Link flag: `-lSceSystemService`
- NID: `fZo48un7LK4`

```c
int32_t sceSystemServiceParamGetInt(int32_t paramId, int32_t *value);
```

**Parameters**

1. `paramId` (`int32_t`)
2. `value` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: e5ff4be, 4250bf6

### sceSystemServiceParamGetString

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 15)
- Link flag: `-lSceSystemService`
- NID: `SsC-m-S9JTA`

```c
int32_t sceSystemServiceParamGetString(int32_t paramId, char *buf, size_t bufSize);
```

**Parameters**

1. `paramId` (`int32_t`)
2. `buf` (`char *`)
3. `bufSize` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: e5ff4be, 4250bf6

### sceSystemServiceGetAppIdOfBigApp

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 16)
- Link flag: `-lSceSystemService`
- NID: `f4oDTxAJCHE`

```c
int32_t sceSystemServiceGetAppIdOfBigApp(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: 6814f08, f071a1c, 4250bf6

### sceSystemServiceGetAppIdOfMiniApp

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 17)
- Link flag: `-lSceSystemService`
- NID: `BBSmGrxok5o`

```c
int32_t sceSystemServiceGetAppIdOfMiniApp(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: 6814f08, f071a1c, 4250bf6

### sceLncUtilLaunchApp

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 18)
- Link flag: `-lSceLncUtil`
- NID: `+nRJUD-7qCk`

```c
int32_t sceLncUtilLaunchApp(const char* title_id, const char* argv[], LncAppParam* param);
```

**Parameters**

1. `title_id` (`const char*`)
2. `argv` (`const char*[]`)
3. `param` (`LncAppParam*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 616c1f4

### sceSystemServiceKillApp

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 19)
- Link flag: `-lSceSystemService`
- NID: `N4RkyJh7FtA`

```c
int32_t sceSystemServiceKillApp(uint32_t appid, int32_t opt, int32_t method, int32_t reason);
```

**Parameters**

1. `appid` (`uint32_t`)
2. `opt` (`int32_t`)
3. `method` (`int32_t`)
4. `reason` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, f071a1c, 4250bf6

### sceSystemServiceAddLocalProcess

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 21)
- Link flag: `-lSceSystemService`
- NID: `0cl8SuwosPQ`

```c
int32_t sceSystemServiceAddLocalProcess(int app_id, const char* eboot_path, int param_size, const char* args[]);
```

**Parameters**

1. `app_id` (`int`)
2. `eboot_path` (`const char*`)
3. `param_size` (`int`)
4. `args` (`const char*[]`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 3fe9eeb, fab6938, 4250bf6

### sceSystemServiceLaunchApp

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 60)
- Link flag: `-lSceSystemService`
- NID: `l4FB3wNa-Ac`

```c
int32_t sceSystemServiceLaunchApp(const char* title_id, const char* argv[], LncAppParam* param);
```

**Parameters**

1. `title_id` (`const char*`)
2. `argv` (`const char*[]`)
3. `param` (`LncAppParam*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: fffa2eb, 4250bf6

### sceSystemServiceLoadExec

Replaces the current program with another executable.

- Header: `orbis/SystemService.h` (line 64)
- Link flag: `-lSceSystemService`
- NID: `JoBqSQt1yyA`

```c
int32_t sceSystemServiceLoadExec(const char *path, const char *args[]);
```

**Parameters**

1. `path` (`const char *`): Path.
2. `args` (`const char *[]`): NULL-terminated arguments.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 1f33167, 4250bf6

### sceSystemServiceRegisterDaemon

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 73)
- Link flag: `-lSceSystemService`
- NID: `Pi3K47Xw0ss`

```c
int32_t sceSystemServiceRegisterDaemon();
```

**Return value**: `int32_t`

**Commits that changed the declaration**: 79a725c, 4250bf6

### sceSystemStateMgrIsStandbyModeEnabled

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 91)
- Link flag: `-lSceSystemStateMgr`
- NID: `j3IrOCL+DmM`

```c
bool sceSystemStateMgrIsStandbyModeEnabled();
```

**Return value**: `bool`

**Commits that changed the declaration**: 965cfae

### sceSystemStateMgrGetTriggerCode

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 92)
- Link flag: `-lSceSystemStateMgr`
- NID: `wlxvESTUplk`

```c
int sceSystemStateMgrGetTriggerCode();
```

**Return value**: `int`

**Commits that changed the declaration**: 965cfae

### sceSystemStateMgrWakeUp

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 93)
- Link flag: `-lSceSystemStateMgr`
- NID: `6gtqLPVTdJY`

```c
int sceSystemStateMgrWakeUp(enum TriggerCode trigger);
```

**Parameters**

1. `trigger` (`enum TriggerCode`)

**Return value**: `int`

**Commits that changed the declaration**: 965cfae

### sceSystemStateMgrReboot

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 94)
- Link flag: `-lSceSystemStateMgr`
- NID: `uR1wFHXX1XQ`

```c
int sceSystemStateMgrReboot();
```

**Return value**: `int`

**Commits that changed the declaration**: 965cfae

### sceSystemStateMgrTurnOff

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 95)
- Link flag: `-lSceSystemStateMgr`
- NID: `gK3EX6ZKtKc`

```c
int sceSystemStateMgrTurnOff();
```

**Return value**: `int`

**Commits that changed the declaration**: 965cfae

### sceSystemStateMgrEnterStandby

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 96)
- Link flag: `-lSceSystemStateMgr`
- NID: `Laac0S4FuhE`

```c
int sceSystemStateMgrEnterStandby();
```

**Return value**: `int`

**Commits that changed the declaration**: 965cfae

### sceSystemStateMgrGetCurrentState

No written description: only the header declaration is known.

- Header: `orbis/SystemService.h` (line 97)
- Link flag: `-lSceSystemStateMgr`
- NID: `ze0ky5Q1yE8`

```c
int sceSystemStateMgrGetCurrentState();
```

**Return value**: `int`

**Commits that changed the declaration**: 965cfae

## Symbols without a prototype (declared void name(); parameters and return type unknown) (SystemService.h)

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

