# orbis/ErrorDialog.h

```c
#include <orbis/ErrorDialog.h>
```

## Fonctions avec prototype (ErrorDialog.h)

### sceErrorDialogClose

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 12)
- Édition de liens: `-lSceErrorDialog`
- NID: `ekXHb1kDBl0`

```c
int32_t sceErrorDialogClose();
```

Commentaire du header: closes the opened error dialog

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 65e51f4, 4250bf6

### sceErrorDialogGetStatus

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 15)
- Édition de liens: `-lSceErrorDialog`
- NID: `t2FvHRXzgqk`

```c
OrbisErrorDialogStatus sceErrorDialogGetStatus();
```

Commentaire du header: returns the status of the running error dialog

**Retour**: `OrbisErrorDialogStatus`

**Commits ayant modifié la déclaration**: a9a1dbd, 4250bf6

### sceErrorDialogInitialize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 18)
- Édition de liens: `-lSceErrorDialog`
- NID: `I88KChlynSs`

```c
int32_t sceErrorDialogInitialize();
```

Commentaire du header: Initializes the error dialog libary, this needs to be called prior to using this library

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a9a1dbd, 4250bf6

### sceErrorDialogOpen

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 21)
- Édition de liens: `-lSceErrorDialog`
- NID: `M2ZF-ClLhgY`

```c
int32_t sceErrorDialogOpen(OrbisErrorDialogParam*);
```

Commentaire du header: Opens the error dialog with the set Params

**Paramètres**

1. `non nommé` (`OrbisErrorDialogParam*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a9a1dbd, 4250bf6

### sceErrorDialogOpenDetail

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 24)
- Édition de liens: `-lSceErrorDialog`
- NID: `jrpnVQfJYgQ`

```c
int32_t sceErrorDialogOpenDetail(void*, char*, char*, char*, char*);
```

Commentaire du header: Unkown, first arg might be OrbisErrorDialogParam?

**Paramètres**

1. `non nommé` (`void*`)
2. `non nommé` (`char*`)
3. `non nommé` (`char*`)
4. `non nommé` (`char*`)
5. `non nommé` (`char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 65e51f4, a9a1dbd, 4250bf6

### sceErrorDialogOpenWithReport

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 27)
- Édition de liens: `-lSceErrorDialog`
- NID: `wktCiyWoDTI`

```c
int32_t sceErrorDialogOpenWithReport(void*, char*);
```

Commentaire du header: Unkown, first arg might be OrbisErrorDialogParam?

**Paramètres**

1. `non nommé` (`void*`)
2. `non nommé` (`char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 65e51f4, a9a1dbd, 4250bf6

### sceErrorDialogTerminate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 30)
- Édition de liens: `-lSceErrorDialog`
- NID: `9XAxK2PMwk8`

```c
int32_t sceErrorDialogTerminate();
```

Commentaire du header: force clsoing of the error dialog

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 65e51f4, 4250bf6

### sceErrorDialogUpdateStatus

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/ErrorDialog.h` (line 33)
- Édition de liens: `-lSceErrorDialog`
- NID: `WWiGuh9XfgQ`

```c
OrbisErrorDialogStatus sceErrorDialogUpdateStatus();
```

Commentaire du header: Gets the updated status of the currently running error dialog

**Retour**: `OrbisErrorDialogStatus`

**Commits ayant modifié la déclaration**: a9a1dbd, 4250bf6

