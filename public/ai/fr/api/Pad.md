# orbis/Pad.h

```c
#include <orbis/Pad.h>
```

## Fonctions avec prototype (Pad.h)

### scePadInit

Initialise la bibliothèque manette. À appeler avant les autres fonctions scePad.

- Header: `orbis/Pad.h` (line 22)
- Édition de liens: `-lScePad`
- NID: `hv1luiJrqQM`

```c
int32_t scePadInit(void);
```

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadOpen

Ouvre la manette d'un utilisateur.

- Header: `orbis/Pad.h` (line 23)
- Édition de liens: `-lScePad`
- NID: `xk0AcarP3V4`

```c
int32_t scePadOpen(int32_t userID, int32_t type, int32_t index, void *param);
```

**Paramètres**

1. `userID` (`int32_t`): Obtenu avec sceUserServiceGetInitialUser.
2. `type` (`int32_t`): ORBIS_PAD_PORT_TYPE_STANDARD (0).
3. `index` (`int32_t`): 0.
4. `param` (`void *`): NULL.

**Retour**: `int32_t` : Handle, négatif en cas d'erreur.

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadOpenExt

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 24)
- Édition de liens: `-lScePad`
- NID: `WFIiSfXGUq8`

```c
int32_t scePadOpenExt(int32_t userID, int32_t type, int32_t index, OrbisPadExtParam *param);
```

**Paramètres**

1. `userID` (`int32_t`)
2. `type` (`int32_t`)
3. `index` (`int32_t`)
4. `param` (`OrbisPadExtParam *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 391c003, 4250bf6

### scePadClose

Ferme un handle manette.

- Header: `orbis/Pad.h` (line 25)
- Édition de liens: `-lScePad`
- NID: `6ncge5+l5Qs`

```c
int32_t scePadClose(int32_t handle);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/_common/ootk/ootk_InputManager.cpp:14`

```cpp
}

ootk::InputManager::~InputManager() {
    int err{scePadClose(handle)};

    handle = -1;
    if (err != ORBIS_OK) {
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadRead

Lit jusqu'à `count` états mis en tampon.

- Header: `orbis/Pad.h` (line 26)
- Édition de liens: `-lScePad`
- NID: `q1cHNfGycLI`

```c
int32_t scePadRead(int32_t handle, OrbisPadData *data, int32_t count);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `data` (`OrbisPadData *`): Tableau de sortie.
3. `count` (`int32_t`): Taille du tableau, au plus 0x40.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadReadState

Lit l'état courant de la manette.

- Header: `orbis/Pad.h` (line 27)
- Édition de liens: `-lScePad`
- NID: `YndgXqQVV7c`

```c
int32_t scePadReadState(int32_t handle, OrbisPadData *data);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `data` (`OrbisPadData *`): Sortie : OrbisPadData.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: b48ec8d, 391c003, 4250bf6

**Guides**: controller, lib-pad

### scePadResetLightBar

Rétablit la couleur par défaut.

- Header: `orbis/Pad.h` (line 28)
- Édition de liens: `-lScePad`
- NID: `DscD1i9HX1w`

```c
int32_t scePadResetLightBar(int32_t handle);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadSetLightBar

Change la couleur de la barre lumineuse.

- Header: `orbis/Pad.h` (line 29)
- Édition de liens: `-lScePad`
- NID: `RR4novUEENY`

```c
int32_t scePadSetLightBar(int32_t handle, OrbisPadColor *inputColor);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `inputColor` (`OrbisPadColor *`): r, g, b, a.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadGetControllerInformation

Donne les informations matérielles (pavé tactile, zones mortes, connexion).

- Header: `orbis/Pad.h` (line 30)
- Édition de liens: `-lScePad`
- NID: `gjP9-KQzoUk`

```c
int32_t scePadGetControllerInformation(int32_t handle, OrbisPadInformation *info);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `info` (`OrbisPadInformation *`): Sortie.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 391c003, 4250bf6

**Guides**: lib-pad

### scePadGetExtControllerInformation

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 31)
- Édition de liens: `-lScePad`
- NID: `hGbf2QTBmqc`

```c
int32_t scePadGetExtControllerInformation(int32_t handle, OrbisPadInformation *info);
```

**Paramètres**

1. `handle` (`int32_t`)
2. `info` (`OrbisPadInformation *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 391c003, 4250bf6

### scePadGetHandle

Récupère le handle d'une manette.

- Header: `orbis/Pad.h` (line 32)
- Édition de liens: `-lScePad`
- NID: `u1GRHp+oWoY`

```c
int32_t scePadGetHandle(int32_t userID, uint32_t controller_type, uint32_t controller_index);
```

**Paramètres**

1. `userID` (`int32_t`): Utilisateur.
2. `controller_type` (`uint32_t`): Type.
3. `controller_index` (`uint32_t`): Index.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### scePadResetOrientation

Remet à zéro l'orientation du gyroscope.

- Header: `orbis/Pad.h` (line 33)
- Édition de liens: `-lScePad`
- NID: `rIZnR6eSpvk`

```c
int32_t scePadResetOrientation(int32_t handle);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-pad

### scePadSetVibration

Pilote les deux moteurs de vibration.

- Header: `orbis/Pad.h` (line 34)
- Édition de liens: `-lScePad`
- NID: `yFVnOdGxvZY`

```c
int32_t scePadSetVibration(int32_t handle, const OrbisPadVibeParam *param);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `param` (`const OrbisPadVibeParam *`): lgMotor et smMotor, de 0 à 255.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: controller, lib-pad

### scePadOutputReport

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 35)
- Édition de liens: `-lScePad`
- NID: `DrUu8cPrje8`

```c
int32_t scePadOutputReport(int32_t handle, int32_t type, uint8_t *report, int32_t length);
```

**Paramètres**

1. `handle` (`int32_t`)
2. `type` (`int32_t`)
3. `report` (`uint8_t *`)
4. `length` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 391c003, 4250bf6

### scePadSetProcessPrivilege

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 36)
- Édition de liens: `-lScePad`
- NID: `DmBx8K+jDWw`

```c
int32_t scePadSetProcessPrivilege(int32_t privilage);
```

**Paramètres**

1. `privilage` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: ff09d5b, de68cfe, 4250bf6

### scePadGetBluetoothAddress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 37)
- Édition de liens: `-lScePad`
- NID: `Q66U8FdrMaw`

```c
int32_t scePadGetBluetoothAddress(int handle, uint64_t *BluetoothAddress);
```

**Paramètres**

1. `handle` (`int`)
2. `BluetoothAddress` (`uint64_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a2f0d7f, 4250bf6

### scePadReadExt

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 75)
- Édition de liens: `-lScePad`
- NID: `QjwkT2Ycmew`

```c
int scePadReadExt(int handle, OrbisPadData* data, int count);
```

**Paramètres**

1. `handle` (`int`)
2. `data` (`OrbisPadData*`)
3. `count` (`int`)

**Retour**: `int`

**Commits ayant modifié la déclaration**: 7c821c2, 4250bf6

### scePadReadStateExt

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pad.h` (line 78)
- Édition de liens: `-lScePad`
- NID: `5Wf4q349s+Q`

```c
int scePadReadStateExt(int handle, OrbisPadData* data);
```

**Paramètres**

1. `handle` (`int`)
2. `data` (`OrbisPadData*`)

**Retour**: `int`

**Commits ayant modifié la déclaration**: 7c821c2, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Pad.h)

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

