# orbis/MsgDialog.h

```c
#include <orbis/MsgDialog.h>
```

## Functions with a prototype (MsgDialog.h)

### sceMsgDialogInitialize

Initialises the message dialog. Load ORBIS_SYSMODULE_MESSAGE_DIALOG first.

- Header: `orbis/MsgDialog.h` (line 14)
- Link flag: `-lSceMsgDialog`
- NID: `lDqxaY1UbEo`

```c
int32_t sceMsgDialogInitialize(void);
```

Header comment: Initialize the message dialog. Should be called before trying to use the message dialog.

**Return value**: `int32_t`

**Usage in the samples**

`samples/dialogs/dialogs/main.c:48`

```cpp
    vsprintf(str, format, opt);
    va_end(opt);

    sceMsgDialogInitialize();
    orbisMsgDialogParamInitialize(&param);
    param.mode = ORBIS_MSG_DIALOG_MODE_USER_MSG;
```


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogOpen

Shows the dialog described by `param`.

- Header: `orbis/MsgDialog.h` (line 17)
- Link flag: `-lSceMsgDialog`
- NID: `b06Hh0DPEaE`

```c
int32_t sceMsgDialogOpen(const OrbisMsgDialogParam *param);
```

Header comment: Display the message dialog.

**Parameters**

1. `param` (`const OrbisMsgDialogParam *`): Initialised structure, with size and magic number.

**Return value**: `int32_t` : Negative on error.

**Usage in the samples**

`samples/dialogs/dialogs/main.c:57`

```cpp
    userMsgParam.buttonType = (dialog_type ? ORBIS_MSG_DIALOG_BUTTON_TYPE_YESNO_FOCUS_NO : ORBIS_MSG_DIALOG_BUTTON_TYPE_OK);
    param.userMsgParam = &userMsgParam;

    if (sceMsgDialogOpen(&param) < 0)
        return 0;

    do { } while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED);
```


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogGetResult

Gets the result after closing, including the chosen button.

- Header: `orbis/MsgDialog.h` (line 21)
- Link flag: `-lSceMsgDialog`
- NID: `Lr8ovHH9l6A`

```c
int32_t sceMsgDialogGetResult(OrbisMsgDialogResult *result);
```

Header comment: Get the result of the message dialog after the user closes the dialog. This can be used to detect which option was pressed (yes, no, cancel, etc).

**Parameters**

1. `result` (`OrbisMsgDialogResult *`): Output; zero it before the call.

**Return value**: `int32_t`

**Usage in the samples**

`samples/dialogs/dialogs/main.c:64`

```cpp
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
    sceMsgDialogTerminate();

    return (result.buttonId == ORBIS_MSG_DIALOG_BUTTON_ID_YES);
```


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogGetStatus

Returns the current state without advancing it.

- Header: `orbis/MsgDialog.h` (line 25)
- Link flag: `-lSceMsgDialog`
- NID: `CWVW78Qc3fI`

```c
OrbisCommonDialogStatus sceMsgDialogGetStatus();
```

Header comment: Get the status of the message dialog. This can be used to check if a message dialog is initialized, is being displayed, or is finished.

**Return value**: `OrbisCommonDialogStatus` : An OrbisCommonDialogStatus value.

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceMsgDialogUpdateStatus

Updates and returns the dialog state. Poll until FINISHED.

- Header: `orbis/MsgDialog.h` (line 28)
- Link flag: `-lSceMsgDialog`
- NID: `6fIC3XKt2k0`

```c
OrbisCommonDialogStatus sceMsgDialogUpdateStatus(void);
```

Header comment: Update the current status of the message dialog.

**Return value**: `OrbisCommonDialogStatus` : An OrbisCommonDialogStatus value.

**Usage in the samples**

`samples/dialogs/dialogs/main.c:60`

```cpp
    if (sceMsgDialogOpen(&param) < 0)
        return 0;

    do { } while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED);
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
```


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogProgressBarInc

No written description: only the header declaration is known.

- Header: `orbis/MsgDialog.h` (line 32)
- Link flag: `-lSceMsgDialog`
- NID: `Gc5k1qcK4fs`

```c
int32_t sceMsgDialogProgressBarInc(OrbisMsgDialogProgressBarTarget target, uint32_t delta);
```

Header comment: Increase the message dialog progress bar percentage. OrbisMsgDialogMode must be initialized with ORBIS_MSG_DIALOG_MODE_PROGRESS_BAR.

**Parameters**

1. `target` (`OrbisMsgDialogProgressBarTarget`)
2. `delta` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceMsgDialogProgressBarSetMsg

No written description: only the header declaration is known.

- Header: `orbis/MsgDialog.h` (line 36)
- Link flag: `-lSceMsgDialog`
- NID: `6H-71OdrpXM`

```c
int32_t sceMsgDialogProgressBarSetMsg(OrbisMsgDialogProgressBarTarget target, const char *barMsg);
```

Header comment: Add a message to the message dialog progress bar. OrbisMsgDialogMode must be initialized with ORBIS_MSG_DIALOG_MODE_PROGRESS_BAR.

**Parameters**

1. `target` (`OrbisMsgDialogProgressBarTarget`)
2. `barMsg` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceMsgDialogProgressBarSetValue

Sets the progress bar without animation (PROGRESS_BAR mode).

- Header: `orbis/MsgDialog.h` (line 40)
- Link flag: `-lSceMsgDialog`
- NID: `wTpfglkmv34`

```c
int32_t sceMsgDialogProgressBarSetValue(OrbisMsgDialogProgressBarTarget target, uint32_t rate);
```

Header comment: Set the message dialog progress bar immediately without animation. OrbisMsgDialogMode must be initialized with ORBIS_MSG_DIALOG_MODE_PROGRESS_BAR.

**Parameters**

1. `target` (`OrbisMsgDialogProgressBarTarget`): Target bar.
2. `rate` (`uint32_t`): Progress value.

**Return value**: `int32_t`

**Commits that changed the declaration**: 07bd286, 4250bf6

### sceMsgDialogClose

Closes the dialog.

- Header: `orbis/MsgDialog.h` (line 43)
- Link flag: `-lSceMsgDialog`
- NID: `HTrcDKlFKuM`

```c
int32_t sceMsgDialogClose(void);
```

Header comment: Close the message dialog.

**Return value**: `int32_t`

**Usage in the samples**

`samples/dialogs/dialogs/main.c:61`

```cpp
        return 0;

    do { } while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED);
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
```


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceMsgDialogTerminate

Terminates the message dialog.

- Header: `orbis/MsgDialog.h` (line 47)
- Link flag: `-lSceMsgDialog`
- NID: `ePw-kqZmelo`

```c
int32_t sceMsgDialogTerminate(void);
```

Header comment: Terminate the message dialog. Should be called when all message dialog operations are finished.

**Return value**: `int32_t`

**Usage in the samples**

`samples/dialogs/dialogs/main.c:65`

```cpp

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
    sceMsgDialogTerminate();

    return (result.buttonId == ORBIS_MSG_DIALOG_BUTTON_ID_YES);
}
```


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

