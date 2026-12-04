# orbis/Keyboard.h

```c
#include <orbis/Keyboard.h>
```

## Functions with a prototype (Keyboard.h)

### sceKeyboardInit

Initialises the keyboard library. Load ORBIS_SYSMODULE_KEYBOARD first.

- Header: `orbis/Keyboard.h` (line 12)
- Link flag: `-lSceKeyboard`
- NID: `wadT3QBCGY0`

```c
int32_t sceKeyboardInit(void);
```

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/keyboard/keyboard/keyboard.cpp:28`

```cpp
    }

    // Initialize the Keyboard library
    if(sceKeyboardInit() != 0)
    {
        DEBUGLOG << "[DEBUG] [ERROR] Failed to initialize keyboard library!";
        return false;
```


**Commits that changed the declaration**: b48ec8d, 3601650

**Guides**: keyboard

### sceKeyboardOpen

Opens a user's keyboard.

- Header: `orbis/Keyboard.h` (line 13)
- Link flag: `-lSceKeyboard`
- NID: `HJ+KnEHcaxI`

```c
int32_t sceKeyboardOpen(int32_t userID, int32_t type, int32_t index, void* param);
```

**Parameters**

1. `userID` (`int32_t`): User.
2. `type` (`int32_t`): 0.
3. `index` (`int32_t`): 0.
4. `param` (`void*`): NULL.

**Return value**: `int32_t` : Handle, negative on error.

**Usage in the samples**

`samples/keyboard/keyboard/keyboard.cpp:48`

```cpp
    }

    // Open a handle for the keyboard
    this->handle = sceKeyboardOpen(this->userID, 0, 0, NULL);

    if(this->handle < 0)
    {
```


**Commits that changed the declaration**: b48ec8d, 3601650

**Guides**: keyboard

### sceKeyboardClose

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 14)
- Link flag: `-lSceKeyboard`
- NID: `0LWei+c7RNc`

```c
int32_t sceKeyboardClose(int32_t handle);
```

**Parameters**

1. `handle` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 3601650

### sceKeyboardReadState

Reads pressed keys and modifiers.

- Header: `orbis/Keyboard.h` (line 15)
- Link flag: `-lSceKeyboard`
- NID: `6HpE68bzX6M`

```c
int32_t sceKeyboardReadState(int32_t handle, OrbisKeyboardData* data);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `data` (`OrbisKeyboardData*`): Output: state.

**Return value**: `int32_t`

**Usage in the samples**

`samples/keyboard/keyboard/keyboard.cpp:111`

```cpp

void Keyboard::Poll()
{
    sceKeyboardReadState(this->handle, &this->data);
}
```


**Commits that changed the declaration**: b48ec8d, 3601650

### sceKeyboardGetKey2Char

Converts a key code to a character given locks and modifiers.

- Header: `orbis/Keyboard.h` (line 16)
- Link flag: `-lSceKeyboard`
- NID: `yO9JwdRhtSA`

```c
int32_t sceKeyboardGetKey2Char(int32_t handle, bool unknown, int32_t locks, int32_t mods, int32_t keycode, OrbisKeyboardKey2Char* data);
```

**Parameters**

1. `handle` (`int32_t`): Handle.
2. `unknown` (`bool`): false in the sample.
3. `locks` (`int32_t`): Active locks.
4. `mods` (`int32_t`): Modifiers.
5. `keycode` (`int32_t`): Key code.
6. `data` (`OrbisKeyboardKey2Char*`): Output.

**Return value**: `int32_t` : Negative on error.

**Usage in the samples**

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


**Commits that changed the declaration**: b48ec8d, 3601650

### sceKeyboardConnectPort

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 19)
- Link flag: `-lSceKeyboard`
- NID: `cKyUWdEKBME`

```c
void sceKeyboardConnectPort(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardDebugGetDeviceId

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 20)
- Link flag: `-lSceKeyboard`
- NID: `qkHOAYtCFxg`

```c
void sceKeyboardDebugGetDeviceId(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardDeviceOpen

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 21)
- Link flag: `-lSceKeyboard`
- NID: `0lAFLqZonXI`

```c
void sceKeyboardDeviceOpen(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardDisconnectDevice

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 22)
- Link flag: `-lSceKeyboard`
- NID: `DhTavziiZ80`

```c
void sceKeyboardDisconnectDevice(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardDisconnectPort

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 23)
- Link flag: `-lSceKeyboard`
- NID: `Hdm6rO0xlnw`

```c
void sceKeyboardDisconnectPort(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardGetConnection

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 24)
- Link flag: `-lSceKeyboard`
- NID: `XNArvUsT18s`

```c
void sceKeyboardGetConnection(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardGetDeviceInfo

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 25)
- Link flag: `-lSceKeyboard`
- NID: `84mvEJFMYK4`

```c
void sceKeyboardGetDeviceInfo(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardMbusInit

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 26)
- Link flag: `-lSceKeyboard`
- NID: `6zKouhabgjM`

```c
void sceKeyboardMbusInit(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardRead

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 27)
- Link flag: `-lSceKeyboard`
- NID: `xybbGMCr738`

```c
void sceKeyboardRead(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardSetProcessFocus

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 28)
- Link flag: `-lSceKeyboard`
- NID: `jqRcNtZmLuE`

```c
void sceKeyboardSetProcessFocus(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

### sceKeyboardSetProcessPrivilege

No written description: only the header declaration is known.

- Header: `orbis/Keyboard.h` (line 29)
- Link flag: `-lSceKeyboard`
- NID: `K1A7IJp5xYc`

```c
void sceKeyboardSetProcessPrivilege(void);
```

**Return value**: `void`

**Commits that changed the declaration**: 3601650

