# orbis/Bgft.h

```c
#include <orbis/Bgft.h>
```

## Types (Bgft.h)

```c
typedef int32_t OrbisBgftTaskId;
```

## Functions with a prototype (Bgft.h)

### sceBgftServiceIntInit

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 14)
- Link flag: `-lSceBgft`
- NID: `BZ0olR8Da0g`

```c
int32_t sceBgftServiceIntInit(OrbisBgftInitParams* params);
```

**Parameters**

1. `params` (`OrbisBgftInitParams*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntTerm

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 15)
- Link flag: `-lSceBgft`
- NID: `ODC4-mOiwl0`

```c
int32_t sceBgftServiceIntTerm();
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadFindTaskByContentId

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 17)
- Link flag: `-lSceBgft`
- NID: `Nv5oO486pSE`

```c
int32_t sceBgftServiceDownloadFindTaskByContentId(const char* contentId, OrbisBgftTaskSubType subType, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `contentId` (`const char*`)
2. `subType` (`OrbisBgftTaskSubType`)
3. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadFindActivePatchTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 18)
- Link flag: `-lSceBgft`
- NID: `cDPbXydvmc8`

```c
int32_t sceBgftServiceDownloadFindActivePatchTask(const char* unk, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `unk` (`const char*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadFindActivePupTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 19)
- Link flag: `-lSceBgft`
- NID: `GXm6bV3ivGM`

```c
int32_t sceBgftServiceDownloadFindActivePupTask(OrbisBgftTaskId* taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadStartTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 21)
- Link flag: `-lSceBgft`
- NID: `9pyartiGi-o`

```c
int32_t sceBgftServiceDownloadStartTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadStartTaskAll

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 22)
- Link flag: `-lSceBgft`
- NID: `Q7qj97IDGtU`

```c
int32_t sceBgftServiceDownloadStartTaskAll(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadPauseTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 23)
- Link flag: `-lSceBgft`
- NID: `32eFln4+jzc`

```c
int32_t sceBgftServiceDownloadPauseTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadPauseTaskAll

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 24)
- Link flag: `-lSceBgft`
- NID: `neETvp+lxow`

```c
int32_t sceBgftServiceDownloadPauseTaskAll(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadResumeTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 25)
- Link flag: `-lSceBgft`
- NID: `zaG6EZmCuxM`

```c
int32_t sceBgftServiceDownloadResumeTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadResumeTaskAll

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 26)
- Link flag: `-lSceBgft`
- NID: `jQoaqzHYacc`

```c
int32_t sceBgftServiceDownloadResumeTaskAll(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadStopTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 27)
- Link flag: `-lSceBgft`
- NID: `KY6RXUXi6ZQ`

```c
int32_t sceBgftServiceDownloadStopTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24, 07bd286, 4250bf6

### sceBgftServiceDownloadStopTaskAll

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 28)
- Link flag: `-lSceBgft`
- NID: `9pOesIjMaSk`

```c
int32_t sceBgftServiceDownloadStopTaskAll(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadGetProgress

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 30)
- Link flag: `-lSceBgft`
- NID: `vSjGf4cBpmU`

```c
int32_t sceBgftServiceDownloadGetProgress(OrbisBgftTaskId taskId, OrbisBgftTaskProgress* progress);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadRegisterTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 32)
- Link flag: `-lSceBgft`
- NID: `VVFyO8944DI`

```c
int32_t sceBgftServiceIntDownloadRegisterTask(OrbisBgftDownloadParam* params, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `params` (`OrbisBgftDownloadParam*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadRegisterTaskByStorageEx

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 33)
- Link flag: `-lSceBgft`
- NID: `nd+0DEOC68A`

```c
int32_t sceBgftServiceIntDownloadRegisterTaskByStorageEx(OrbisBgftDownloadParamEx* params, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `params` (`OrbisBgftDownloadParamEx*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadRegisterTaskStore

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 34)
- Link flag: `-lSceBgft`
- NID: `aHDYXbIWey4`

```c
int32_t sceBgftServiceIntDownloadRegisterTaskStore(OrbisBgftDownloadParam* params, OrbisBgftTaskId* taskId, OrbisBgftDownloadRegisterErrorInfo* errorInfo);
```

**Parameters**

1. `params` (`OrbisBgftDownloadParam*`)
2. `taskId` (`OrbisBgftTaskId*`)
3. `errorInfo` (`OrbisBgftDownloadRegisterErrorInfo*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadUnregisterTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 35)
- Link flag: `-lSceBgft`
- NID: `6irU4d1Gl3c`

```c
int32_t sceBgftServiceIntDownloadUnregisterTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadReregisterTaskPatch

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 36)
- Link flag: `-lSceBgft`
- NID: `AfDLbTnIsYc`

```c
int32_t sceBgftServiceIntDownloadReregisterTaskPatch(OrbisBgftTaskId oldTaskId, OrbisBgftTaskId* newTaskId);
```

**Parameters**

1. `oldTaskId` (`OrbisBgftTaskId`)
2. `newTaskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadStartTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 38)
- Link flag: `-lSceBgft`
- NID: `HRDHLMA9Y7s`

```c
int32_t sceBgftServiceIntDownloadStartTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadStopTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 39)
- Link flag: `-lSceBgft`
- NID: `nosV+8v+A9o`

```c
int32_t sceBgftServiceIntDownloadStopTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadPauseTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 40)
- Link flag: `-lSceBgft`
- NID: `byUP0khjgLA`

```c
int32_t sceBgftServiceIntDownloadPauseTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadResumeTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 41)
- Link flag: `-lSceBgft`
- NID: `q+pTE+YnGkg`

```c
int32_t sceBgftServiceIntDownloadResumeTask(OrbisBgftTaskId taskId);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetTaskInfo

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 43)
- Link flag: `-lSceBgft`
- NID: `uDwHwwoT6rg`

```c
int32_t sceBgftServiceIntDownloadGetTaskInfo(OrbisBgftTaskId taskId, OrbisBgftDownloadTaskInfo* taskInfo);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)
2. `taskInfo` (`OrbisBgftDownloadTaskInfo*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetProgress

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 45)
- Link flag: `-lSceBgft`
- NID: `5txx+w0HYOs`

```c
int32_t sceBgftServiceIntDownloadGetProgress(OrbisBgftTaskId taskId, OrbisBgftTaskProgress* progress);
```

**Parameters**

1. `taskId` (`OrbisBgftTaskId`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetPatchProgress

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 46)
- Link flag: `-lSceBgft`
- NID: `UZoHTWgeI9I`

```c
int32_t sceBgftServiceIntDownloadGetPatchProgress(const char* contentId, OrbisBgftTaskProgress* progress);
```

**Parameters**

1. `contentId` (`const char*`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetPlayGoProgress

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 47)
- Link flag: `-lSceBgft`
- NID: `bTXRAZZgkQk`

```c
int32_t sceBgftServiceIntDownloadGetPlayGoProgress(const char* contentId, OrbisBgftTaskProgress* progress);
```

**Parameters**

1. `contentId` (`const char*`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetGameAndGameAcProgress

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 48)
- Link flag: `-lSceBgft`
- NID: `610iwJKrGGo`

```c
int32_t sceBgftServiceIntDownloadGetGameAndGameAcProgress(const char* contentId, OrbisBgftTaskProgress* progress);
```

**Parameters**

1. `contentId` (`const char*`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadFindActiveGameAndGameAcTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 50)
- Link flag: `-lSceBgft`
- NID: `vnHLgood2LA`

```c
int32_t sceBgftServiceIntDownloadFindActiveGameAndGameAcTask(const char* contentId, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `contentId` (`const char*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadFindActiveTask

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 51)
- Link flag: `-lSceBgft`
- NID: `FwpK7+QxBlg`

```c
int32_t sceBgftServiceIntDownloadFindActiveTask(const char* contentId, OrbisBgftTaskSubType subType, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `contentId` (`const char*`)
2. `subType` (`OrbisBgftTaskSubType`)
3. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

### sceBgftServiceIntDebugDownloadRegisterPkg

No written description: only the header declaration is known.

- Header: `orbis/Bgft.h` (line 53)
- Link flag: `-lSceBgft`
- NID: `bSCbtBzQnEA`

```c
int32_t sceBgftServiceIntDebugDownloadRegisterPkg(OrbisBgftDownloadParam* params, OrbisBgftTaskId* taskId);
```

**Parameters**

1. `params` (`OrbisBgftDownloadParam*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 20dce24

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Bgft.h)

```text
sceBgftServiceDownloadQueryTask  ShnEkrw8E8Y  -lSceBgft
```

