# orbis/CommonDialog.h

```c
#include <orbis/CommonDialog.h>
```

## Fonctions avec prototype (CommonDialog.h)

### sceCommonDialogInitialize

Initialise l'infrastructure des dialogues système. Requis avant les boîtes de message.

- Header: `orbis/CommonDialog.h` (line 13)
- Édition de liens: `-lSceCommonDialog`
- NID: `uoUpLGNkygk`

```c
int32_t sceCommonDialogInitialize();
```

Commentaire du header: Initialize system dialog.

**Retour**: `int32_t` : Négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:74`

```cpp
{
    // Load the Message Dialog module
    if (sceSysmoduleLoadModule(ORBIS_SYSMODULE_MESSAGE_DIALOG) < 0 ||
        sceCommonDialogInitialize() < 0)
    {
        printf("Failed to initialize CommonDialog\n");
        for(;;);
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceCommonDialogIsUsed

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/CommonDialog.h` (line 15)
- Édition de liens: `-lSceCommonDialog`
- NID: `BQ3tey0JmQM`

```c
bool sceCommonDialogIsUsed();
```

Commentaire du header: Check if a system dialog is currently running.

**Retour**: `bool`

**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

