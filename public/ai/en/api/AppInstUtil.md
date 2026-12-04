# orbis/AppInstUtil.h

```c
#include <orbis/AppInstUtil.h>
```

## Functions with a prototype (AppInstUtil.h)

### sceAppInstUtilInitialize

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 12)
- Link flag: `-lSceAppInstUtil`
- NID: `540lotO7oHE`

```c
int32_t sceAppInstUtilInitialize(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilTerminate

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 13)
- Link flag: `-lSceAppInstUtil`
- NID: `kLLazhNh6d4`

```c
int32_t sceAppInstUtilTerminate(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetTitleIdFromPkg

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 15)
- Link flag: `-lSceAppInstUtil`
- NID: `fAG-kjDm-io`

```c
int32_t sceAppInstUtilGetTitleIdFromPkg(const char* pkgPath, char* titleId, int32_t* isApp);
```

**Parameters**

1. `pkgPath` (`const char*`)
2. `titleId` (`char*`)
3. `isApp` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetPrimaryAppSlot

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 16)
- Link flag: `-lSceAppInstUtil`
- NID: `PFfR4JFlCAM`

```c
int32_t sceAppInstUtilGetPrimaryAppSlot(const char* titleId, int32_t* slot);
```

**Parameters**

1. `titleId` (`const char*`)
2. `slot` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppPrepareOverwritePkg

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 18)
- Link flag: `-lSceAppInstUtil`
- NID: `joyu2ZxJvZY`

```c
int32_t sceAppInstUtilAppPrepareOverwritePkg(const char* pkgPath);
```

**Parameters**

1. `pkgPath` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppInstallPkg

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 20)
- Link flag: `-lSceAppInstUtil`
- NID: `bpLyMf0oVwQ`

```c
int32_t sceAppInstUtilAppInstallPkg(const char* pkgPath, void* reserved);
```

**Parameters**

1. `pkgPath` (`const char*`)
2. `reserved` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstall

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 22)
- Link flag: `-lSceAppInstUtil`
- NID: `Sx4TTyrQccE`

```c
int32_t sceAppInstUtilAppUnInstall(const char* titleId);
```

**Parameters**

1. `titleId` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallByUser

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 23)
- Link flag: `-lSceAppInstUtil`
- NID: `WCzf02AY1FY`

```c
int32_t sceAppInstUtilAppUnInstallByUser(const char* titleId, int32_t userId);
```

**Parameters**

1. `titleId` (`const char*`)
2. `userId` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallPat

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 24)
- Link flag: `-lSceAppInstUtil`
- NID: `kUayHU5rWDo`

```c
int32_t sceAppInstUtilAppUnInstallPat(const char* titleId);
```

**Parameters**

1. `titleId` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallTypes

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 25)
- Link flag: `-lSceAppInstUtil`
- NID: `8SXJpzhlCJg`

```c
int32_t sceAppInstUtilAppUnInstallTypes(const char* titleId, uint32_t deleteTypes);
```

**Parameters**

1. `titleId` (`const char*`)
2. `deleteTypes` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallAddcont

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 26)
- Link flag: `-lSceAppInstUtil`
- NID: `UNREoPNQFas`

```c
int32_t sceAppInstUtilAppUnInstallAddcont(const char* titleId, const char* addcontName);
```

**Parameters**

1. `titleId` (`const char*`)
2. `addcontName` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppUnInstallTheme

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 27)
- Link flag: `-lSceAppInstUtil`
- NID: `WUXkX70ly+8`

```c
int32_t sceAppInstUtilAppUnInstallTheme(const char* contentId);
```

**Parameters**

1. `contentId` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppIsInInstalling

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 29)
- Link flag: `-lSceAppInstUtil`
- NID: `zUgEW9fMnxs`

```c
bool sceAppInstUtilAppIsInInstalling(const char* contentId);
```

**Parameters**

1. `contentId` (`const char*`)

**Return value**: `bool`

**Commits that changed the declaration**: aba9ee9, 4250bf6

### sceAppInstUtilAppIsInUpdating

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 30)
- Link flag: `-lSceAppInstUtil`
- NID: `CjM2EuBIMV0`

```c
int32_t sceAppInstUtilAppIsInUpdating(const char* titleId, int32_t* updating);
```

**Parameters**

1. `titleId` (`const char*`)
2. `updating` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppExists

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 31)
- Link flag: `-lSceAppInstUtil`
- NID: `kUT4RpxclMQ`

```c
int32_t sceAppInstUtilAppExists(const char* titleId, int32_t* exists);
```

**Parameters**

1. `titleId` (`const char*`)
2. `exists` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppGetSize

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 32)
- Link flag: `-lSceAppInstUtil`
- NID: `X41cYKFlQv8`

```c
int32_t sceAppInstUtilAppGetSize(const char* titleId, uint32_t* size);
```

**Parameters**

1. `titleId` (`const char*`)
2. `size` (`uint32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilAppRecoverApp

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 34)
- Link flag: `-lSceAppInstUtil`
- NID: `fD1RuR3+DdE`

```c
int32_t sceAppInstUtilAppRecoverApp(const char* titleId);
```

**Parameters**

1. `titleId` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetInstallProgress

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 36)
- Link flag: `-lSceAppInstUtil`
- NID: `NPnv7qm0Bv8`

```c
int32_t sceAppInstUtilGetInstallProgress(const char* contentId, uint32_t* progress);
```

**Parameters**

1. `contentId` (`const char*`)
2. `progress` (`uint32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

### sceAppInstUtilGetInstallProgressInfo

No written description: only the header declaration is known.

- Header: `orbis/AppInstUtil.h` (line 37)
- Link flag: `-lSceAppInstUtil`
- NID: `lfmhZbzP4AY`

```c
int32_t sceAppInstUtilGetInstallProgressInfo(const char* contentId, uint32_t* state, uint32_t* progress, uint32_t* progressSize, uint32_t* totalSize, uint32_t* restSec);
```

**Parameters**

1. `contentId` (`const char*`)
2. `state` (`uint32_t*`)
3. `progress` (`uint32_t*`)
4. `progressSize` (`uint32_t*`)
5. `totalSize` (`uint32_t*`)
6. `restSec` (`uint32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, aba9ee9, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (AppInstUtil.h)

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

