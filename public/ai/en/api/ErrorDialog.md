# orbis/ErrorDialog.h

```c
#include <orbis/ErrorDialog.h>
```

## Functions with a prototype (ErrorDialog.h)

### sceErrorDialogClose

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 12)
- Link flag: `-lSceErrorDialog`
- NID: `ekXHb1kDBl0`

```c
int32_t sceErrorDialogClose();
```

Header comment: closes the opened error dialog

**Return value**: `int32_t`

**Commits that changed the declaration**: 65e51f4, 4250bf6

### sceErrorDialogGetStatus

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 15)
- Link flag: `-lSceErrorDialog`
- NID: `t2FvHRXzgqk`

```c
OrbisErrorDialogStatus sceErrorDialogGetStatus();
```

Header comment: returns the status of the running error dialog

**Return value**: `OrbisErrorDialogStatus`

**Commits that changed the declaration**: a9a1dbd, 4250bf6

### sceErrorDialogInitialize

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 18)
- Link flag: `-lSceErrorDialog`
- NID: `I88KChlynSs`

```c
int32_t sceErrorDialogInitialize();
```

Header comment: Initializes the error dialog libary, this needs to be called prior to using this library

**Return value**: `int32_t`

**Commits that changed the declaration**: a9a1dbd, 4250bf6

### sceErrorDialogOpen

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 21)
- Link flag: `-lSceErrorDialog`
- NID: `M2ZF-ClLhgY`

```c
int32_t sceErrorDialogOpen(OrbisErrorDialogParam*);
```

Header comment: Opens the error dialog with the set Params

**Parameters**

1. `unnamed` (`OrbisErrorDialogParam*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a9a1dbd, 4250bf6

### sceErrorDialogOpenDetail

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 24)
- Link flag: `-lSceErrorDialog`
- NID: `jrpnVQfJYgQ`

```c
int32_t sceErrorDialogOpenDetail(void*, char*, char*, char*, char*);
```

Header comment: Unkown, first arg might be OrbisErrorDialogParam?

**Parameters**

1. `unnamed` (`void*`)
2. `unnamed` (`char*`)
3. `unnamed` (`char*`)
4. `unnamed` (`char*`)
5. `unnamed` (`char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 65e51f4, a9a1dbd, 4250bf6

### sceErrorDialogOpenWithReport

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 27)
- Link flag: `-lSceErrorDialog`
- NID: `wktCiyWoDTI`

```c
int32_t sceErrorDialogOpenWithReport(void*, char*);
```

Header comment: Unkown, first arg might be OrbisErrorDialogParam?

**Parameters**

1. `unnamed` (`void*`)
2. `unnamed` (`char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 65e51f4, a9a1dbd, 4250bf6

### sceErrorDialogTerminate

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 30)
- Link flag: `-lSceErrorDialog`
- NID: `9XAxK2PMwk8`

```c
int32_t sceErrorDialogTerminate();
```

Header comment: force clsoing of the error dialog

**Return value**: `int32_t`

**Commits that changed the declaration**: 65e51f4, 4250bf6

### sceErrorDialogUpdateStatus

No written description: only the header declaration is known.

- Header: `orbis/ErrorDialog.h` (line 33)
- Link flag: `-lSceErrorDialog`
- NID: `WWiGuh9XfgQ`

```c
OrbisErrorDialogStatus sceErrorDialogUpdateStatus();
```

Header comment: Gets the updated status of the currently running error dialog

**Return value**: `OrbisErrorDialogStatus`

**Commits that changed the declaration**: a9a1dbd, 4250bf6

