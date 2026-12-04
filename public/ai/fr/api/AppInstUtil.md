# orbis/AppInstUtil.h

```c
#include <orbis/AppInstUtil.h>
```

## Fonctions avec prototype (AppInstUtil.h)

### sceAppInstUtilInitialize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 12)
- Édition de liens: `-lSceAppInstUtil`
- NID: `540lotO7oHE`

```c
int32_t sceAppInstUtilInitialize(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilTerminate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 13)
- Édition de liens: `-lSceAppInstUtil`
- NID: `kLLazhNh6d4`

```c
int32_t sceAppInstUtilTerminate(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetTitleIdFromPkg

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 15)
- Édition de liens: `-lSceAppInstUtil`
- NID: `fAG-kjDm-io`

```c
int32_t sceAppInstUtilGetTitleIdFromPkg(const char* pkgPath, char* titleId, int32_t* isApp);
```

**Paramètres**

1. `pkgPath` (`const char*`)
2. `titleId` (`char*`)
3. `isApp` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetPrimaryAppSlot

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 16)
- Édition de liens: `-lSceAppInstUtil`
- NID: `PFfR4JFlCAM`

```c
int32_t sceAppInstUtilGetPrimaryAppSlot(const char* titleId, int32_t* slot);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `slot` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppPrepareOverwritePkg

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 18)
- Édition de liens: `-lSceAppInstUtil`
- NID: `joyu2ZxJvZY`

```c
int32_t sceAppInstUtilAppPrepareOverwritePkg(const char* pkgPath);
```

**Paramètres**

1. `pkgPath` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppInstallPkg

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 20)
- Édition de liens: `-lSceAppInstUtil`
- NID: `bpLyMf0oVwQ`

```c
int32_t sceAppInstUtilAppInstallPkg(const char* pkgPath, void* reserved);
```

**Paramètres**

1. `pkgPath` (`const char*`)
2. `reserved` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstall

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 22)
- Édition de liens: `-lSceAppInstUtil`
- NID: `Sx4TTyrQccE`

```c
int32_t sceAppInstUtilAppUnInstall(const char* titleId);
```

**Paramètres**

1. `titleId` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallByUser

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 23)
- Édition de liens: `-lSceAppInstUtil`
- NID: `WCzf02AY1FY`

```c
int32_t sceAppInstUtilAppUnInstallByUser(const char* titleId, int32_t userId);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `userId` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallPat

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 24)
- Édition de liens: `-lSceAppInstUtil`
- NID: `kUayHU5rWDo`

```c
int32_t sceAppInstUtilAppUnInstallPat(const char* titleId);
```

**Paramètres**

1. `titleId` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallTypes

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 25)
- Édition de liens: `-lSceAppInstUtil`
- NID: `8SXJpzhlCJg`

```c
int32_t sceAppInstUtilAppUnInstallTypes(const char* titleId, uint32_t deleteTypes);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `deleteTypes` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallAddcont

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 26)
- Édition de liens: `-lSceAppInstUtil`
- NID: `UNREoPNQFas`

```c
int32_t sceAppInstUtilAppUnInstallAddcont(const char* titleId, const char* addcontName);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `addcontName` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallTheme

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 27)
- Édition de liens: `-lSceAppInstUtil`
- NID: `WUXkX70ly+8`

```c
int32_t sceAppInstUtilAppUnInstallTheme(const char* contentId);
```

**Paramètres**

1. `contentId` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppIsInInstalling

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 29)
- Édition de liens: `-lSceAppInstUtil`
- NID: `zUgEW9fMnxs`

```c
bool sceAppInstUtilAppIsInInstalling(const char* contentId);
```

**Paramètres**

1. `contentId` (`const char*`)

**Retour**: `bool`

**Commits ayant modifié la déclaration**: aba9ee9, 4250bf6

### sceAppInstUtilAppIsInUpdating

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 30)
- Édition de liens: `-lSceAppInstUtil`
- NID: `CjM2EuBIMV0`

```c
int32_t sceAppInstUtilAppIsInUpdating(const char* titleId, int32_t* updating);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `updating` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppExists

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 31)
- Édition de liens: `-lSceAppInstUtil`
- NID: `kUT4RpxclMQ`

```c
int32_t sceAppInstUtilAppExists(const char* titleId, int32_t* exists);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `exists` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppGetSize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 32)
- Édition de liens: `-lSceAppInstUtil`
- NID: `X41cYKFlQv8`

```c
int32_t sceAppInstUtilAppGetSize(const char* titleId, uint32_t* size);
```

**Paramètres**

1. `titleId` (`const char*`)
2. `size` (`uint32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppRecoverApp

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 34)
- Édition de liens: `-lSceAppInstUtil`
- NID: `fD1RuR3+DdE`

```c
int32_t sceAppInstUtilAppRecoverApp(const char* titleId);
```

**Paramètres**

1. `titleId` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetInstallProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 36)
- Édition de liens: `-lSceAppInstUtil`
- NID: `NPnv7qm0Bv8`

```c
int32_t sceAppInstUtilGetInstallProgress(const char* contentId, uint32_t* progress);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `progress` (`uint32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetInstallProgressInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/AppInstUtil.h` (line 37)
- Édition de liens: `-lSceAppInstUtil`
- NID: `lfmhZbzP4AY`

```c
int32_t sceAppInstUtilGetInstallProgressInfo(const char* contentId, uint32_t* state, uint32_t* progress, uint32_t* progressSize, uint32_t* totalSize, uint32_t* restSec);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `state` (`uint32_t*`)
3. `progress` (`uint32_t*`)
4. `progressSize` (`uint32_t*`)
5. `totalSize` (`uint32_t*`)
6. `restSec` (`uint32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, aba9ee9, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (AppInstUtil.h)

```text
sceAppInstUtilAppCancelableUnInstall  946ueKyw75w  -lSceAppInstUtil
sceAppInstUtilAppCancelableUnInstallByUser  bq6if4HJaow  -lSceAppInstUtil
sceAppInstUtilAppCancelUnInstall  lr4DyEbLGBA  -lSceAppInstUtil
sceAppInstUtilAppConvertAppDiscToDownload  aX1RlxvYl4A  -lSceAppInstUtil
sceAppInstUtilAppConvertAppDownloadToDisc  x81--PzmGug  -lSceAppInstUtil
sceAppInstUtilAppDestroyMetadata  B60nJD7SUE0  -lSceAppInstUtil
sceAppInstUtilAppDestroyPkg  ssSRZ-3Dh5w  -lSceAppInstUtil
sceAppInstUtilAppGetAddcontInfo  2KNEDy+8OLg  -lSceAppInstUtil
sceAppInstUtilAppGetAddcontInfoByContentId  I7DtdmOU3rw  -lSceAppInstUtil
sceAppInstUtilAppGetAddcontListTotalSize  rrH0wWxGdLQ  -lSceAppInstUtil
sceAppInstUtilAppGetAddcontNum  zek4fVO9RPw  -lSceAppInstUtil
sceAppInstUtilAppGetCustomThemeInfo  M7qwhVoqyko  -lSceAppInstUtil
sceAppInstUtilAppInstallAll  +scQA5stvjs  -lSceAppInstUtil
sceAppInstUtilAppInstallCloudGame  bb-zDo8J0Fo  -lSceAppInstUtil
sceAppInstUtilAppInstallGetLinkState  7xvsKSy+09o  -lSceAppInstUtil
sceAppInstUtilAppInstallMediaPlayer  shEE8O17TMI  -lSceAppInstUtil
sceAppInstUtilAppInstallRequestAddcontFromDisc  wHNEWUkYzso  -lSceAppInstUtil
sceAppInstUtilAppInstallTitleDir  Wudg3Xe3heE  -lSceAppInstUtil
sceAppInstUtilAppSetSavedataUploadStatus  -rJY6WDua3s  -lSceAppInstUtil
sceAppInstUtilAppUnInstallForMultiInstall  Tp13AgaoLcw  -lSceAppInstUtil
sceAppInstUtilAppUpdateStartTime  -7o1DYzaSuU  -lSceAppInstUtil
sceAppInstUtilCancelDataDiscCopy  i0TT5qPqCYo  -lSceAppInstUtil
sceAppInstUtilCheckAppSystemVer  bwdom8N0GSM  -lSceAppInstUtil
sceAppInstUtilGetAddcontInstalledStatus  WZ3eQ1DV7l0  -lSceAppInstUtil
sceAppInstUtilGetAppEmptySlot  Mj-2b4AI7FA  -lSceAppInstUtil
sceAppInstUtilGetAppSlotInfoList  vHUJgCmE8is  -lSceAppInstUtil
sceAppInstUtilGetDataDiscCopyProgress  yYmiiGW0jfk  -lSceAppInstUtil
sceAppInstUtilGetInsertedDiscRoleType  +s7Q-UbHJWI  -lSceAppInstUtil
sceAppInstUtilJson  Sh8SrJn6PkU  -lSceAppInstUtil
sceAppInstUtilRequestDataDiscCopy  +e96RoSI62w  -lSceAppInstUtil
sceAppInstUtilRequestInstallDiscGame  +XPO-y2Kmt8  -lSceAppInstUtil
sceAppInstUtilSetPrimaryAppSlot  ETa2mo9ojss  -lSceAppInstUtil
```

