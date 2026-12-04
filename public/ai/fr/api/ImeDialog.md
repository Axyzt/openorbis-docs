# orbis/ImeDialog.h

```c
#include <orbis/ImeDialog.h>
```

## Fonctions avec prototype (ImeDialog.h)

### sceImeDialogGetResult

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ImeDialog.h` (line 25)
- Édition de liens: `-lSceImeDialog`
- NID: `x01jxu+vxlc`

```c
int32_t sceImeDialogGetResult(OrbisDialogResult *result);
```

**Paramètres**

1. `result` (`OrbisDialogResult *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 07bd286, 4250bf6

### sceImeDialogGetStatus

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ImeDialog.h` (line 27)
- Édition de liens: `-lSceImeDialog`
- NID: `IADmD4tScBY`

```c
OrbisDialogStatus sceImeDialogGetStatus();
```

**Retour**: `OrbisDialogStatus`

**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

### sceImeDialogInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ImeDialog.h` (line 29)
- Édition de liens: `-lSceImeDialog`
- NID: `NUeBrN7hzf0`

```c
int32_t sceImeDialogInit(const OrbisImeDialogSetting *param, OrbisImeSettingsExtended* paramExtended);
```

**Paramètres**

1. `param` (`const OrbisImeDialogSetting *`)
2. `paramExtended` (`OrbisImeSettingsExtended*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 26c3d1d, 07bd286, 4250bf6

### sceImeDialogTerm

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ImeDialog.h` (line 39)
- Édition de liens: `-lSceImeDialog`
- NID: `gyTyVn+bXMw`

```c
int32_t sceImeDialogTerm();
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 26c3d1d, 07bd286, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (ImeDialog.h)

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

