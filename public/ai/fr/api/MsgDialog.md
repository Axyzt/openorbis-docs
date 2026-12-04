# orbis/MsgDialog.h

```c
#include <orbis/MsgDialog.h>
```

## Fonctions avec prototype (MsgDialog.h)

### sceMsgDialogInitialize

Initialise la boîte de message. Chargez d'abord ORBIS_SYSMODULE_MESSAGE_DIALOG.

- Header: `orbis/MsgDialog.h` (line 14)
- Édition de liens: `-lSceMsgDialog`
- NID: `lDqxaY1UbEo`

```c
int32_t sceMsgDialogInitialize(void);
```

Commentaire du header: Initialize the message dialog. Should be called before trying to use the message dialog.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:48`

```cpp
    vsprintf(str, format, opt);
    va_end(opt);

    sceMsgDialogInitialize();
    orbisMsgDialogParamInitialize(&param);
    param.mode = ORBIS_MSG_DIALOG_MODE_USER_MSG;
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogOpen

Affiche la boîte de dialogue décrite par `param`.

- Header: `orbis/MsgDialog.h` (line 17)
- Édition de liens: `-lSceMsgDialog`
- NID: `b06Hh0DPEaE`

```c
int32_t sceMsgDialogOpen(const OrbisMsgDialogParam *param);
```

Commentaire du header: Display the message dialog.

**Paramètres**

1. `param` (`const OrbisMsgDialogParam *`): Structure initialisée, avec taille et nombre magique.

**Retour**: `int32_t` : Négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:57`

```cpp
    userMsgParam.buttonType = (dialog_type ? ORBIS_MSG_DIALOG_BUTTON_TYPE_YESNO_FOCUS_NO : ORBIS_MSG_DIALOG_BUTTON_TYPE_OK);
    param.userMsgParam = &userMsgParam;

    if (sceMsgDialogOpen(&param) < 0)
        return 0;

    do { } while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED);
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogGetResult

Récupère le résultat après fermeture, dont le bouton choisi.

- Header: `orbis/MsgDialog.h` (line 21)
- Édition de liens: `-lSceMsgDialog`
- NID: `Lr8ovHH9l6A`

```c
int32_t sceMsgDialogGetResult(OrbisMsgDialogResult *result);
```

Commentaire du header: Get the result of the message dialog after the user closes the dialog. This can be used to detect which option was pressed (yes, no, cancel, etc).

**Paramètres**

1. `result` (`OrbisMsgDialogResult *`): Sortie ; mettre à zéro avant l'appel.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:64`

```cpp
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
    sceMsgDialogTerminate();

    return (result.buttonId == ORBIS_MSG_DIALOG_BUTTON_ID_YES);
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogGetStatus

Retourne l'état courant sans le faire progresser.

- Header: `orbis/MsgDialog.h` (line 25)
- Édition de liens: `-lSceMsgDialog`
- NID: `CWVW78Qc3fI`

```c
OrbisCommonDialogStatus sceMsgDialogGetStatus();
```

Commentaire du header: Get the status of the message dialog. This can be used to check if a message dialog is initialized, is being displayed, or is finished.

**Retour**: `OrbisCommonDialogStatus` : Valeur OrbisCommonDialogStatus.

**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

### sceMsgDialogUpdateStatus

Met à jour et retourne l'état du dialogue. À appeler en boucle jusqu'à FINISHED.

- Header: `orbis/MsgDialog.h` (line 28)
- Édition de liens: `-lSceMsgDialog`
- NID: `6fIC3XKt2k0`

```c
OrbisCommonDialogStatus sceMsgDialogUpdateStatus(void);
```

Commentaire du header: Update the current status of the message dialog.

**Retour**: `OrbisCommonDialogStatus` : Valeur OrbisCommonDialogStatus.

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:60`

```cpp
    if (sceMsgDialogOpen(&param) < 0)
        return 0;

    do { } while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED);
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogProgressBarInc

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/MsgDialog.h` (line 32)
- Édition de liens: `-lSceMsgDialog`
- NID: `Gc5k1qcK4fs`

```c
int32_t sceMsgDialogProgressBarInc(OrbisMsgDialogProgressBarTarget target, uint32_t delta);
```

Commentaire du header: Increase the message dialog progress bar percentage. OrbisMsgDialogMode must be initialized with ORBIS_MSG_DIALOG_MODE_PROGRESS_BAR.

**Paramètres**

1. `target` (`OrbisMsgDialogProgressBarTarget`)
2. `delta` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

### sceMsgDialogProgressBarSetMsg

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/MsgDialog.h` (line 36)
- Édition de liens: `-lSceMsgDialog`
- NID: `6H-71OdrpXM`

```c
int32_t sceMsgDialogProgressBarSetMsg(OrbisMsgDialogProgressBarTarget target, const char *barMsg);
```

Commentaire du header: Add a message to the message dialog progress bar. OrbisMsgDialogMode must be initialized with ORBIS_MSG_DIALOG_MODE_PROGRESS_BAR.

**Paramètres**

1. `target` (`OrbisMsgDialogProgressBarTarget`)
2. `barMsg` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

### sceMsgDialogProgressBarSetValue

Fixe la barre de progression sans animation (mode PROGRESS_BAR).

- Header: `orbis/MsgDialog.h` (line 40)
- Édition de liens: `-lSceMsgDialog`
- NID: `wTpfglkmv34`

```c
int32_t sceMsgDialogProgressBarSetValue(OrbisMsgDialogProgressBarTarget target, uint32_t rate);
```

Commentaire du header: Set the message dialog progress bar immediately without animation. OrbisMsgDialogMode must be initialized with ORBIS_MSG_DIALOG_MODE_PROGRESS_BAR.

**Paramètres**

1. `target` (`OrbisMsgDialogProgressBarTarget`): Barre visée.
2. `rate` (`uint32_t`): Avancement.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

### sceMsgDialogClose

Ferme la boîte de dialogue.

- Header: `orbis/MsgDialog.h` (line 43)
- Édition de liens: `-lSceMsgDialog`
- NID: `HTrcDKlFKuM`

```c
int32_t sceMsgDialogClose(void);
```

Commentaire du header: Close the message dialog.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:61`

```cpp
        return 0;

    do { } while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED);
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogTerminate

Libère la boîte de message.

- Header: `orbis/MsgDialog.h` (line 47)
- Édition de liens: `-lSceMsgDialog`
- NID: `ePw-kqZmelo`

```c
int32_t sceMsgDialogTerminate(void);
```

Commentaire du header: Terminate the message dialog. Should be called when all message dialog operations are finished.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/dialogs/dialogs/main.c:65`

```cpp

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
    sceMsgDialogTerminate();

    return (result.buttonId == ORBIS_MSG_DIALOG_BUTTON_ID_YES);
}
```


**Commits ayant modifié la déclaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

