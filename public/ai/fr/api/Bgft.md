# orbis/Bgft.h

```c
#include <orbis/Bgft.h>
```

## Types (Bgft.h)

```c
typedef int32_t OrbisBgftTaskId;
```

## Fonctions avec prototype (Bgft.h)

### sceBgftServiceIntInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 14)
- Édition de liens: `-lSceBgft`
- NID: `BZ0olR8Da0g`

```c
int32_t sceBgftServiceIntInit(OrbisBgftInitParams* params);
```

**Paramètres**

1. `params` (`OrbisBgftInitParams*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntTerm

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 15)
- Édition de liens: `-lSceBgft`
- NID: `ODC4-mOiwl0`

```c
int32_t sceBgftServiceIntTerm();
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadFindTaskByContentId

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 17)
- Édition de liens: `-lSceBgft`
- NID: `Nv5oO486pSE`

```c
int32_t sceBgftServiceDownloadFindTaskByContentId(const char* contentId, OrbisBgftTaskSubType subType, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `subType` (`OrbisBgftTaskSubType`)
3. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadFindActivePatchTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 18)
- Édition de liens: `-lSceBgft`
- NID: `cDPbXydvmc8`

```c
int32_t sceBgftServiceDownloadFindActivePatchTask(const char* unk, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `unk` (`const char*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadFindActivePupTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 19)
- Édition de liens: `-lSceBgft`
- NID: `GXm6bV3ivGM`

```c
int32_t sceBgftServiceDownloadFindActivePupTask(OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadStartTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 21)
- Édition de liens: `-lSceBgft`
- NID: `9pyartiGi-o`

```c
int32_t sceBgftServiceDownloadStartTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadStartTaskAll

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 22)
- Édition de liens: `-lSceBgft`
- NID: `Q7qj97IDGtU`

```c
int32_t sceBgftServiceDownloadStartTaskAll(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadPauseTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 23)
- Édition de liens: `-lSceBgft`
- NID: `32eFln4+jzc`

```c
int32_t sceBgftServiceDownloadPauseTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadPauseTaskAll

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 24)
- Édition de liens: `-lSceBgft`
- NID: `neETvp+lxow`

```c
int32_t sceBgftServiceDownloadPauseTaskAll(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadResumeTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 25)
- Édition de liens: `-lSceBgft`
- NID: `zaG6EZmCuxM`

```c
int32_t sceBgftServiceDownloadResumeTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadResumeTaskAll

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 26)
- Édition de liens: `-lSceBgft`
- NID: `jQoaqzHYacc`

```c
int32_t sceBgftServiceDownloadResumeTaskAll(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadStopTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 27)
- Édition de liens: `-lSceBgft`
- NID: `KY6RXUXi6ZQ`

```c
int32_t sceBgftServiceDownloadStopTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24, 07bd286, 4250bf6

### sceBgftServiceDownloadStopTaskAll

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 28)
- Édition de liens: `-lSceBgft`
- NID: `9pOesIjMaSk`

```c
int32_t sceBgftServiceDownloadStopTaskAll(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceDownloadGetProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 30)
- Édition de liens: `-lSceBgft`
- NID: `vSjGf4cBpmU`

```c
int32_t sceBgftServiceDownloadGetProgress(OrbisBgftTaskId taskId, OrbisBgftTaskProgress* progress);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadRegisterTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 32)
- Édition de liens: `-lSceBgft`
- NID: `VVFyO8944DI`

```c
int32_t sceBgftServiceIntDownloadRegisterTask(OrbisBgftDownloadParam* params, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `params` (`OrbisBgftDownloadParam*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadRegisterTaskByStorageEx

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 33)
- Édition de liens: `-lSceBgft`
- NID: `nd+0DEOC68A`

```c
int32_t sceBgftServiceIntDownloadRegisterTaskByStorageEx(OrbisBgftDownloadParamEx* params, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `params` (`OrbisBgftDownloadParamEx*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadRegisterTaskStore

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 34)
- Édition de liens: `-lSceBgft`
- NID: `aHDYXbIWey4`

```c
int32_t sceBgftServiceIntDownloadRegisterTaskStore(OrbisBgftDownloadParam* params, OrbisBgftTaskId* taskId, OrbisBgftDownloadRegisterErrorInfo* errorInfo);
```

**Paramètres**

1. `params` (`OrbisBgftDownloadParam*`)
2. `taskId` (`OrbisBgftTaskId*`)
3. `errorInfo` (`OrbisBgftDownloadRegisterErrorInfo*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadUnregisterTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 35)
- Édition de liens: `-lSceBgft`
- NID: `6irU4d1Gl3c`

```c
int32_t sceBgftServiceIntDownloadUnregisterTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadReregisterTaskPatch

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 36)
- Édition de liens: `-lSceBgft`
- NID: `AfDLbTnIsYc`

```c
int32_t sceBgftServiceIntDownloadReregisterTaskPatch(OrbisBgftTaskId oldTaskId, OrbisBgftTaskId* newTaskId);
```

**Paramètres**

1. `oldTaskId` (`OrbisBgftTaskId`)
2. `newTaskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadStartTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 38)
- Édition de liens: `-lSceBgft`
- NID: `HRDHLMA9Y7s`

```c
int32_t sceBgftServiceIntDownloadStartTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadStopTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 39)
- Édition de liens: `-lSceBgft`
- NID: `nosV+8v+A9o`

```c
int32_t sceBgftServiceIntDownloadStopTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadPauseTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 40)
- Édition de liens: `-lSceBgft`
- NID: `byUP0khjgLA`

```c
int32_t sceBgftServiceIntDownloadPauseTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadResumeTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 41)
- Édition de liens: `-lSceBgft`
- NID: `q+pTE+YnGkg`

```c
int32_t sceBgftServiceIntDownloadResumeTask(OrbisBgftTaskId taskId);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetTaskInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 43)
- Édition de liens: `-lSceBgft`
- NID: `uDwHwwoT6rg`

```c
int32_t sceBgftServiceIntDownloadGetTaskInfo(OrbisBgftTaskId taskId, OrbisBgftDownloadTaskInfo* taskInfo);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)
2. `taskInfo` (`OrbisBgftDownloadTaskInfo*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 45)
- Édition de liens: `-lSceBgft`
- NID: `5txx+w0HYOs`

```c
int32_t sceBgftServiceIntDownloadGetProgress(OrbisBgftTaskId taskId, OrbisBgftTaskProgress* progress);
```

**Paramètres**

1. `taskId` (`OrbisBgftTaskId`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetPatchProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 46)
- Édition de liens: `-lSceBgft`
- NID: `UZoHTWgeI9I`

```c
int32_t sceBgftServiceIntDownloadGetPatchProgress(const char* contentId, OrbisBgftTaskProgress* progress);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetPlayGoProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 47)
- Édition de liens: `-lSceBgft`
- NID: `bTXRAZZgkQk`

```c
int32_t sceBgftServiceIntDownloadGetPlayGoProgress(const char* contentId, OrbisBgftTaskProgress* progress);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadGetGameAndGameAcProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 48)
- Édition de liens: `-lSceBgft`
- NID: `610iwJKrGGo`

```c
int32_t sceBgftServiceIntDownloadGetGameAndGameAcProgress(const char* contentId, OrbisBgftTaskProgress* progress);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `progress` (`OrbisBgftTaskProgress*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadFindActiveGameAndGameAcTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 50)
- Édition de liens: `-lSceBgft`
- NID: `vnHLgood2LA`

```c
int32_t sceBgftServiceIntDownloadFindActiveGameAndGameAcTask(const char* contentId, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDownloadFindActiveTask

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 51)
- Édition de liens: `-lSceBgft`
- NID: `FwpK7+QxBlg`

```c
int32_t sceBgftServiceIntDownloadFindActiveTask(const char* contentId, OrbisBgftTaskSubType subType, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `contentId` (`const char*`)
2. `subType` (`OrbisBgftTaskSubType`)
3. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

### sceBgftServiceIntDebugDownloadRegisterPkg

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Bgft.h` (line 53)
- Édition de liens: `-lSceBgft`
- NID: `bSCbtBzQnEA`

```c
int32_t sceBgftServiceIntDebugDownloadRegisterPkg(OrbisBgftDownloadParam* params, OrbisBgftTaskId* taskId);
```

**Paramètres**

1. `params` (`OrbisBgftDownloadParam*`)
2. `taskId` (`OrbisBgftTaskId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 20dce24

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Bgft.h)

```text
sceBgftServiceDownloadQueryTask  ShnEkrw8E8Y  -lSceBgft
```

