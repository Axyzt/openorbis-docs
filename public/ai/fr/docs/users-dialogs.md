# Utilisateur et dialogues

## Utilisateur connecté

Lier : `-lSceUserService`.

```cpp
OrbisUserServiceInitializeParams params;
params.priority = ORBIS_KERNEL_PRIO_FIFO_LOWEST;
sceUserServiceInitialize(&params);

int userID;
char name[32] = { 0 };
sceUserServiceGetInitialUser(&userID);
sceUserServiceGetUserName(userID, name, sizeof(name) - 1);
printf("%s (0x%x)\n", name, userID);
```

## Boîte de dialogue système

Lier : `-lSceMsgDialog -lSceCommonDialog -lSceSysmodule`. Les structures doivent porter un « nombre magique » calculé à partir de leur adresse.

```c
#include <string.h>
#include <orbis/CommonDialog.h>
#include <orbis/MsgDialog.h>
#include <orbis/Sysmodule.h>

static int ask(const char *question)
{
    OrbisMsgDialogParam param;
    OrbisMsgDialogUserMessageParam msg;
    OrbisMsgDialogResult result;

    sceMsgDialogInitialize();

    memset(&param, 0, sizeof(param));
    param.baseParam.size = (uint32_t)sizeof(param.baseParam);
    param.baseParam.magic = (uint32_t)(ORBIS_COMMON_DIALOG_MAGIC_NUMBER + (uint64_t)&param.baseParam);
    param.size = sizeof(param);
    param.mode = ORBIS_MSG_DIALOG_MODE_USER_MSG;

    memset(&msg, 0, sizeof(msg));
    msg.msg = question;
    msg.buttonType = ORBIS_MSG_DIALOG_BUTTON_TYPE_YESNO_FOCUS_NO;
    param.userMsgParam = &msg;

    if (sceMsgDialogOpen(&param) < 0) return 0;
    while (sceMsgDialogUpdateStatus() != ORBIS_COMMON_DIALOG_STATUS_FINISHED) {}
    sceMsgDialogClose();

    memset(&result, 0, sizeof(result));
    sceMsgDialogGetResult(&result);
    sceMsgDialogTerminate();
    return result.buttonId == ORBIS_MSG_DIALOG_BUTTON_ID_YES;
}

int main()
{
    if (sceSysmoduleLoadModule(ORBIS_SYSMODULE_MESSAGE_DIALOG) < 0 ||
        sceCommonDialogInitialize() < 0) {
        for (;;);
    }
    ask("Tu aimes OpenOrbis ?");
    for (;;);
}
```
