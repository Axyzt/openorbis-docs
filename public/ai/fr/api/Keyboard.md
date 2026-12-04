# orbis/Keyboard.h

```c
#include <orbis/Keyboard.h>
```

## Fonctions avec prototype (Keyboard.h)

### sceKeyboardInit

Initialise le clavier. Chargez d'abord ORBIS_SYSMODULE_KEYBOARD.

- Header: `orbis/Keyboard.h` (line 12)
- Édition de liens: `-lSceKeyboard`
- NID: `wadT3QBCGY0`

```c
int32_t sceKeyboardInit(void);
```

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/keyboard/keyboard/keyboard.cpp:28`

```cpp
    }

    // Initialize the Keyboard library
    if(sceKeyboardInit() != 0)
    {
        DEBUGLOG << "[DEBUG] [ERROR] Failed to initialize keyboard library!";
        return false;
```


**Commits ayant modifié la déclaration**: b48ec8d, 3601650

**Guides**: keyboard

### sceKeyboardOpen

Ouvre le clavier d'un utilisateur.

- Header: `orbis/Keyboard.h` (line 13)
- Édition de liens: `-lSceKeyboard`
- NID: `HJ+KnEHcaxI`

```c
int32_t sceKeyboardOpen(int32_t userID, int32_t type, int32_t index, void* param);
```

**Paramètres**

1. `userID` (`int32_t`): Utilisateur.
2. `type` (`int32_t`): 0.
3. `index` (`int32_t`): 0.
4. `param` (`void*`): NULL.

**Retour**: `int32_t` : Handle, négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/keyboard/keyboard/keyboard.cpp:48`

```cpp
    }

    // Open a handle for the keyboard
    this->handle = sceKeyboardOpen(this->userID, 0, 0, NULL);

    if(this->handle < 0)
    {
```


**Commits ayant modifié la déclaration**: b48ec8d, 3601650

**Guides**: keyboard

### sceKeyboardClose

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 14)
- Édition de liens: `-lSceKeyboard`
- NID: `0LWei+c7RNc`

```c
int32_t sceKeyboardClose(int32_t handle);
```

**Paramètres**

1. `handle` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 3601650

### sceKeyboardReadState

Lit les touches et modificateurs enfoncés.

- Header: `orbis/Keyboard.h` (line 15)
- Édition de liens: `-lSceKeyboard`
- NID: `6HpE68bzX6M`

```c
int32_t sceKeyboardReadState(int32_t handle, OrbisKeyboardData* data);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `data` (`OrbisKeyboardData*`): Sortie : état.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/keyboard/keyboard/keyboard.cpp:111`

```cpp

void Keyboard::Poll()
{
    sceKeyboardReadState(this->handle, &this->data);
}
```


**Commits ayant modifié la déclaration**: b48ec8d, 3601650

### sceKeyboardGetKey2Char

Convertit un code de touche en caractère selon verrous et modificateurs.

- Header: `orbis/Keyboard.h` (line 16)
- Édition de liens: `-lSceKeyboard`
- NID: `yO9JwdRhtSA`

```c
int32_t sceKeyboardGetKey2Char(int32_t handle, bool unknown, int32_t locks, int32_t mods, int32_t keycode, OrbisKeyboardKey2Char* data);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `unknown` (`bool`): false dans l'exemple.
3. `locks` (`int32_t`): Verrous actifs.
4. `mods` (`int32_t`): Modificateurs.
5. `keycode` (`int32_t`): Code.
6. `data` (`OrbisKeyboardKey2Char*`): Sortie.

**Retour**: `int32_t` : Négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/keyboard/keyboard/keyboard.cpp:89`

```cpp
{
    OrbisKeyboardKey2Char k2c;
    Poll();
    if(sceKeyboardGetKey2Char(handle, false, this->data.locks, this->data.mods, keyCode, &k2c) < 0)
        return -1;
    if(!k2c.ok)
        return -1;
```


**Commits ayant modifié la déclaration**: b48ec8d, 3601650

### sceKeyboardConnectPort

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 19)
- Édition de liens: `-lSceKeyboard`
- NID: `cKyUWdEKBME`

```c
void sceKeyboardConnectPort(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardDebugGetDeviceId

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 20)
- Édition de liens: `-lSceKeyboard`
- NID: `qkHOAYtCFxg`

```c
void sceKeyboardDebugGetDeviceId(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardDeviceOpen

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 21)
- Édition de liens: `-lSceKeyboard`
- NID: `0lAFLqZonXI`

```c
void sceKeyboardDeviceOpen(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardDisconnectDevice

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 22)
- Édition de liens: `-lSceKeyboard`
- NID: `DhTavziiZ80`

```c
void sceKeyboardDisconnectDevice(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardDisconnectPort

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 23)
- Édition de liens: `-lSceKeyboard`
- NID: `Hdm6rO0xlnw`

```c
void sceKeyboardDisconnectPort(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardGetConnection

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 24)
- Édition de liens: `-lSceKeyboard`
- NID: `XNArvUsT18s`

```c
void sceKeyboardGetConnection(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardGetDeviceInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 25)
- Édition de liens: `-lSceKeyboard`
- NID: `84mvEJFMYK4`

```c
void sceKeyboardGetDeviceInfo(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardMbusInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 26)
- Édition de liens: `-lSceKeyboard`
- NID: `6zKouhabgjM`

```c
void sceKeyboardMbusInit(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardRead

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 27)
- Édition de liens: `-lSceKeyboard`
- NID: `xybbGMCr738`

```c
void sceKeyboardRead(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardSetProcessFocus

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 28)
- Édition de liens: `-lSceKeyboard`
- NID: `jqRcNtZmLuE`

```c
void sceKeyboardSetProcessFocus(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

### sceKeyboardSetProcessPrivilege

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Keyboard.h` (line 29)
- Édition de liens: `-lSceKeyboard`
- NID: `K1A7IJp5xYc`

```c
void sceKeyboardSetProcessPrivilege(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3601650

