# orbis/CommonDialog.h

```c
#include <orbis/CommonDialog.h>
```

## Functions with a prototype (CommonDialog.h)

### sceCommonDialogInitialize

Initialises the system dialog framework. Required before message dialogs.

- Header: `orbis/CommonDialog.h` (line 13)
- Link flag: `-lSceCommonDialog`
- NID: `uoUpLGNkygk`

```c
int32_t sceCommonDialogInitialize();
```

Header comment: Initialize system dialog.

**Return value**: `int32_t` : Negative on error.

**Usage in the samples**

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


**Commits that changed the declaration**: 07bd286, 4250bf6

**Guides**: users-dialogs

### sceCommonDialogIsUsed

No written description: only the header declaration is known.

- Header: `orbis/CommonDialog.h` (line 15)
- Link flag: `-lSceCommonDialog`
- NID: `BQ3tey0JmQM`

```c
bool sceCommonDialogIsUsed();
```

Header comment: Check if a system dialog is currently running.

**Return value**: `bool`

**Commits that changed the declaration**: 07bd286, 4250bf6

