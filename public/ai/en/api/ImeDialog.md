# orbis/ImeDialog.h

```c
#include <orbis/ImeDialog.h>
```

## Functions with a prototype (ImeDialog.h)

### sceImeDialogGetResult

No written description: only the header declaration is known.

- Header: `orbis/ImeDialog.h` (line 25)
- Link flag: `-lSceImeDialog`
- NID: `x01jxu+vxlc`

```c
int32_t sceImeDialogGetResult(OrbisDialogResult *result);
```

**Parameters**

1. `result` (`OrbisDialogResult *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 07bd286, 4250bf6

### sceImeDialogGetStatus

No written description: only the header declaration is known.

- Header: `orbis/ImeDialog.h` (line 27)
- Link flag: `-lSceImeDialog`
- NID: `IADmD4tScBY`

```c
OrbisDialogStatus sceImeDialogGetStatus();
```

**Return value**: `OrbisDialogStatus`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceImeDialogInit

No written description: only the header declaration is known.

- Header: `orbis/ImeDialog.h` (line 29)
- Link flag: `-lSceImeDialog`
- NID: `NUeBrN7hzf0`

```c
int32_t sceImeDialogInit(const OrbisImeDialogSetting *param, OrbisImeSettingsExtended* paramExtended);
```

**Parameters**

1. `param` (`const OrbisImeDialogSetting *`)
2. `paramExtended` (`OrbisImeSettingsExtended*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 26c3d1d, 07bd286, 4250bf6

### sceImeDialogTerm

No written description: only the header declaration is known.

- Header: `orbis/ImeDialog.h` (line 39)
- Link flag: `-lSceImeDialog`
- NID: `gyTyVn+bXMw`

```c
int32_t sceImeDialogTerm();
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 26c3d1d, 07bd286, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (ImeDialog.h)

```text
sceImeDialogAbort  oBmw4xrmfKs  -lSceImeDialog
sceImeDialogForceClose  bX4H+sxPI-o  -lSceImeDialog
sceImeDialogGetCurrentStarState  fy6ntM25pEc  -lSceImeDialog
sceImeDialogGetPanelPositionAndForm  8jqzzPioYl8  -lSceImeDialog
sceImeDialogGetPanelSize  wqsJvRXwl58  -lSceImeDialog
sceImeDialogGetPanelSizeExtended  CRD+jSErEJQ  -lSceImeDialog
sceImeDialogInitInternal  KR6QDasuKco  -lSceImeDialog
sceImeDialogInitInternal2  oe92cnJQ9HE  -lSceImeDialog
sceImeDialogInitInternal3  IoKIpNf9EK0  -lSceImeDialog
sceImeDialogSetPanelPosition  -2WqB87KKGg  -lSceImeDialog
```

