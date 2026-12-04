# orbis/Pad.h

```c
#include <orbis/Pad.h>
```

## Functions with a prototype (Pad.h)

### scePadInit

Initialises the pad library. Call before other scePad functions.

- Header: `orbis/Pad.h` (line 22)
- Link flag: `-lScePad`
- NID: `hv1luiJrqQM`

```c
int32_t scePadInit(void);
```

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/ootk/ootk_InputManager.cpp:6`

```cpp
#include <algorithm>

ootk::InputManager::InputManager() {
    int err{scePadInit()};

    if (err < 0) {
        throw Exception("Failed to initialize scePad, %d.", err);
```

`samples/input/input/controller.cpp:15`

```cpp
bool Controller::Init(int controllerUserID)
{
    // Initialize the Pad library
    if (scePadInit() != 0)
    {
        DEBUGLOG << "[DEBUG] [ERROR] Failed to initialize pad library!";
        return false;
```


**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadOpen

Opens a user's controller.

- Header: `orbis/Pad.h` (line 23)
- Link flag: `-lScePad`
- NID: `xk0AcarP3V4`

```c
int32_t scePadOpen(int32_t userID, int32_t type, int32_t index, void *param);
```

**Parameters**

1. `userID` (`int32_t`): From sceUserServiceGetInitialUser.
2. `type` (`int32_t`): ORBIS_PAD_PORT_TYPE_STANDARD (0).
3. `index` (`int32_t`): 0.
4. `param` (`void *`): NULL.

**Return value**: `int32_t` : Handle, negative on error.

**Usage in the samples**

`samples/_common/ootk/ootk_InputManager.cpp:38`

```cpp
        }
    }

    handle = scePadOpen(userId, ORBIS_PAD_PORT_TYPE_STANDARD, 0, nullptr);
    user = userId;

    if (handle < 0) {
```

`samples/input/input/controller.cpp:35`

```cpp
    }

    // Open a handle for the controller
    this->pad = scePadOpen(this->userID, 0, 0, NULL);

    if (this->pad < 0)
    {
```


**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadOpenExt

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 24)
- Link flag: `-lScePad`
- NID: `WFIiSfXGUq8`

```c
int32_t scePadOpenExt(int32_t userID, int32_t type, int32_t index, OrbisPadExtParam *param);
```

**Parameters**

1. `userID` (`int32_t`)
2. `type` (`int32_t`)
3. `index` (`int32_t`)
4. `param` (`OrbisPadExtParam *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 391c003, 4250bf6

### scePadClose

Closes a pad handle.

- Header: `orbis/Pad.h` (line 25)
- Link flag: `-lScePad`
- NID: `6ncge5+l5Qs`

```c
int32_t scePadClose(int32_t handle);
```

**Parameters**

1. `handle` (`int32_t`): Handle.

**Return value**: `int32_t`

**Usage in the samples**

`samples/_common/ootk/ootk_InputManager.cpp:14`

```cpp
}

ootk::InputManager::~InputManager() {
    int err{scePadClose(handle)};

    handle = -1;
    if (err != ORBIS_OK) {
```


**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadRead

Reads up to `count` buffered states.

- Header: `orbis/Pad.h` (line 26)
- Link flag: `-lScePad`
- NID: `q1cHNfGycLI`

```c
int32_t scePadRead(int32_t handle, OrbisPadData *data, int32_t count);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `data` (`OrbisPadData *`): Output array.
3. `count` (`int32_t`): Array size, at most 0x40.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadReadState

Reads the controller's current state.

- Header: `orbis/Pad.h` (line 27)
- Link flag: `-lScePad`
- NID: `YndgXqQVV7c`

```c
int32_t scePadReadState(int32_t handle, OrbisPadData *data);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `data` (`OrbisPadData *`): Output: OrbisPadData.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/ootk/ootk_InputManager.cpp:51`

```cpp

    buttonsPrev = buttons;
    std::memset(&state, 0, sizeof(state));
    ok = scePadReadState(handle, &state);
    buttons = state.buttons;

    return (ok == ORBIS_OK);
```

`samples/input/input/controller.cpp:54`

```cpp

bool Controller::CheckButtonsPressed(int stateToCheck)
{
	scePadReadState(this->pad, &this->padData);
	setButtonState(this->padData.buttons);
        
	if (stateToCheck & ORBIS_PAD_BUTTON_TRIANGLE && !(this->buttonState & ORBIS_PAD_BUTTON_TRIANGLE))
```


**Commits that changed the declaration**: b48ec8d, 391c003, 4250bf6

**Guides**: controller, lib-pad

### scePadResetLightBar

Restores the default colour.

- Header: `orbis/Pad.h` (line 28)
- Link flag: `-lScePad`
- NID: `DscD1i9HX1w`

```c
int32_t scePadResetLightBar(int32_t handle);
```

**Parameters**

1. `handle` (`int32_t`): Handle.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadSetLightBar

Sets the light bar colour.

- Header: `orbis/Pad.h` (line 29)
- Link flag: `-lScePad`
- NID: `RR4novUEENY`

```c
int32_t scePadSetLightBar(int32_t handle, OrbisPadColor *inputColor);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `inputColor` (`OrbisPadColor *`): r, g, b, a.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadGetControllerInformation

Returns hardware information (touchpad, dead zones, connection).

- Header: `orbis/Pad.h` (line 30)
- Link flag: `-lScePad`
- NID: `gjP9-KQzoUk`

```c
int32_t scePadGetControllerInformation(int32_t handle, OrbisPadInformation *info);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `info` (`OrbisPadInformation *`): Output.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 391c003, 4250bf6

**Guides**: lib-pad

### scePadGetExtControllerInformation

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 31)
- Link flag: `-lScePad`
- NID: `hGbf2QTBmqc`

```c
int32_t scePadGetExtControllerInformation(int32_t handle, OrbisPadInformation *info);
```

**Parameters**

1. `handle` (`int32_t`)
2. `info` (`OrbisPadInformation *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 391c003, 4250bf6

### scePadGetHandle

Gets a controller handle.

- Header: `orbis/Pad.h` (line 32)
- Link flag: `-lScePad`
- NID: `u1GRHp+oWoY`

```c
int32_t scePadGetHandle(int32_t userID, uint32_t controller_type, uint32_t controller_index);
```

**Parameters**

1. `userID` (`int32_t`): User.
2. `controller_type` (`uint32_t`): Type.
3. `controller_index` (`uint32_t`): Index.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### scePadResetOrientation

Resets gyroscope orientation.

- Header: `orbis/Pad.h` (line 33)
- Link flag: `-lScePad`
- NID: `rIZnR6eSpvk`

```c
int32_t scePadResetOrientation(int32_t handle);
```

**Parameters**

1. `handle` (`int32_t`): Handle.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadSetVibration

Drives the two rumble motors.

- Header: `orbis/Pad.h` (line 34)
- Link flag: `-lScePad`
- NID: `yFVnOdGxvZY`

```c
int32_t scePadSetVibration(int32_t handle, const OrbisPadVibeParam *param);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `param` (`const OrbisPadVibeParam *`): lgMotor and smMotor, 0 to 255.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadOutputReport

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 35)
- Link flag: `-lScePad`
- NID: `DrUu8cPrje8`

```c
int32_t scePadOutputReport(int32_t handle, int32_t type, uint8_t *report, int32_t length);
```

**Parameters**

1. `handle` (`int32_t`)
2. `type` (`int32_t`)
3. `report` (`uint8_t *`)
4. `length` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 391c003, 4250bf6

### scePadSetProcessPrivilege

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 36)
- Link flag: `-lScePad`
- NID: `DmBx8K+jDWw`

```c
int32_t scePadSetProcessPrivilege(int32_t privilage);
```

**Parameters**

1. `privilage` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: ff09d5b, de68cfe, 4250bf6

### scePadGetBluetoothAddress

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 37)
- Link flag: `-lScePad`
- NID: `Q66U8FdrMaw`

```c
int32_t scePadGetBluetoothAddress(int handle, uint64_t *BluetoothAddress);
```

**Parameters**

1. `handle` (`int`)
2. `BluetoothAddress` (`uint64_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a2f0d7f, 4250bf6

### scePadReadExt

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 75)
- Link flag: `-lScePad`
- NID: `QjwkT2Ycmew`

```c
int scePadReadExt(int handle, OrbisPadData* data, int count);
```

**Parameters**

1. `handle` (`int`)
2. `data` (`OrbisPadData*`)
3. `count` (`int`)

**Return value**: `int`

**Commits that changed the declaration**: 7c821c2, 4250bf6

### scePadReadStateExt

No written description: only the header declaration is known.

- Header: `orbis/Pad.h` (line 78)
- Link flag: `-lScePad`
- NID: `5Wf4q349s+Q`

```c
int scePadReadStateExt(int handle, OrbisPadData* data);
```

**Parameters**

1. `handle` (`int`)
2. `data` (`OrbisPadData*`)

**Return value**: `int`

**Commits that changed the declaration**: 7c821c2, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Pad.h)

```text
scePadConnectPort  kazv1NzSB8c  -lScePad
scePadDeviceClassGetExtendedInformation  AcslpN1jHR8  -lScePad
scePadDeviceClassParseData  IHPqcbc0zCA  -lScePad
scePadDeviceOpen  d7bXuEBycDI  -lScePad
scePadDisableVibration  0aziJjRZxqQ  -lScePad
scePadDisconnectDevice  pnZXireDoeI  -lScePad
scePadDisconnectPort  9ez71nWSvD0  -lScePad
scePadEnableAutoDetect  77ooWxGOIVs  -lScePad
scePadEnableExtensionPort  +cE4Jx431wc  -lScePad
scePadEnableSpecificDeviceClass  E1KEw5XMGQQ  -lScePad
scePadEnableUsbConnection  DD-KiRLBqkQ  -lScePad
scePadGetCapability  qtasqbvwgV4  -lScePad
scePadGetDataInternal  Uq6LgTJEmQs  -lScePad
scePadGetDeviceId  hDgisSGkOgw  -lScePad
scePadGetDeviceInfo  4rS5zG7RFaM  -lScePad
scePadGetExtensionUnitInfo  1DmZjZAuzEM  -lScePad
scePadGetFeatureReport  PZSoY8j0Pko  -lScePad
scePadGetIdleCount  kiA9bZhbnAg  -lScePad
scePadGetInfo  1Odcw19nADw  -lScePad
scePadGetInfoByPortType  4x5Im8pr0-4  -lScePad
scePadGetLicenseControllerInformation  vegw8qax5MI  -lScePad
scePadGetMotionSensorPosition  WPIB7zBWxVE  -lScePad
scePadGetMotionTimerUnit  k4+nDV9vbT0  -lScePad
scePadGetSphereRadius  do-JDWX+zRs  -lScePad
scePadGetVersionInfo  QuOaoOcSOw0  -lScePad
scePadIsBlasterConnected  bi0WNvZ1nug  -lScePad
scePadIsDS4Connected  mEC+xJKyIjQ  -lScePad
scePadIsLightBarBaseBrightnessControllable  d2Qk-i8wGak  -lScePad
scePadIsMoveConnected  4y9RNPSBsqg  -lScePad
scePadIsMoveReproductionModel  9e56uLgk5y0  -lScePad
scePadIsValidHandle  pFTi-yOrVeQ  -lScePad
scePadMbusInit  CfwUlQtCFi4  -lScePad
scePadMbusTerm  s7CvzS+9ZIs  -lScePad
scePadOpenExt2  71E9e6n+2R8  -lScePad
scePadReadBlasterForTracker  fm1r2vv5+OU  -lScePad
scePadReadForTracker  2NhkFTRnXHk  -lScePad
scePadReadHistory  3u4M8ck9vJM  -lScePad
scePadResetLightBarAll  +4c9xRLmiXQ  -lScePad
scePadResetLightBarAllByPortType  +Yp6+orqf1M  -lScePad
scePadResetOrientationForTracker  jbAqAvLEP4A  -lScePad
scePadSetAngularVelocityDeadbandState  r44mAxdSG+U  -lScePad
scePadSetAutoPowerOffCount  ew647HuKi2Y  -lScePad
scePadSetButtonRemappingInfo  MbTt1EHYCTg  -lScePad
scePadSetConnection  MLA06oNfF+4  -lScePad
scePadSetExtensionReport  bsbHFI0bl5s  -lScePad
scePadSetFeatureReport  xqgVCEflEDY  -lScePad
scePadSetForceIntercepted  lrjFx4xWnY8  -lScePad
scePadSetLightBarBaseBrightness  dhQXEvmrVNQ  -lScePad
scePadSetLightBarBlinking  etaQhgPHDRY  -lScePad
scePadSetLightBarForTracker  iHuOWdvQVpg  -lScePad
scePadSetLoginUserNumber  o-6Y99a8dKU  -lScePad
scePadSetMotionSensorState  clVvL4ZDntw  -lScePad
scePadSetProcessFocus  flYYxek1wy8  -lScePad
scePadSetProcessPrivilegeOfButtonRemapping  FbxEpTRDou8  -lScePad
scePadSetTiltCorrectionState  vDLMoJLde8I  -lScePad
scePadSetUserColor  z+GEemoTxOo  -lScePad
scePadSetVibrationForce  8BOObG94-tc  -lScePad
scePadSetVrTrackingMode  --jrY4SHfm8  -lScePad
scePadShareOutputData  zFJ35q3RVnY  -lScePad
scePadStartRecording  80XdmVYsNPA  -lScePad
scePadStopRecording  gAHvg6JPIic  -lScePad
scePadSwitchConnection  Oi7FzRWFr0Y  -lScePad
scePadVertualDeviceAddDevice  0MB5x-ieRGI  -lScePad
scePadVirtualDeviceAddDevice  N7tpsjWQ87s  -lScePad
scePadVirtualDeviceDeleteDevice  PFec14-UhEQ  -lScePad
scePadVirtualDeviceGetRemoteSetting  LKXfw7VJYqg  -lScePad
scePadVirtualDeviceInsertData  IWOyO5jKuZg  -lScePad
```

