# orbis/SaveData.h

```c
#include <orbis/SaveData.h>
```

## Fonctions avec prototype (SaveData.h)

### sceSaveDataInitialize3

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 11)
- Édition de liens: `-lSceSaveData`
- NID: `TywrFKCoLGY`

```c
int32_t sceSaveDataInitialize3(int32_t initParams);
```

**Paramètres**

1. `initParams` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 1917dbb, 4250bf6

### sceSaveDataMount

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 12)
- Édition de liens: `-lSceSaveData`
- NID: `32HQAQdwM2o`

```c
int32_t sceSaveDataMount(OrbisSaveDataMount*, OrbisSaveDataMountResult*);
```

**Paramètres**

1. `non nommé` (`OrbisSaveDataMount*`)
2. `non nommé` (`OrbisSaveDataMountResult*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 1917dbb, 4250bf6

### sceSaveDataUmount

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 13)
- Édition de liens: `-lSceSaveData`
- NID: `BMR4F-Uek3E`

```c
int32_t sceSaveDataUmount(OrbisSaveDataMountPoint*);
```

**Paramètres**

1. `non nommé` (`OrbisSaveDataMountPoint*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 1917dbb, 4250bf6

### sceSaveDataDelete

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 14)
- Édition de liens: `-lSceSaveData`
- NID: `S1GkePI17zQ`

```c
int32_t sceSaveDataDelete(OrbisSaveDataDelete *del);
```

**Paramètres**

1. `del` (`OrbisSaveDataDelete *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 1917dbb, 4250bf6

### sceSaveDataSetParam

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 15)
- Édition de liens: `-lSceSaveData`
- NID: `85zul--eGXs`

```c
int32_t sceSaveDataSetParam(const OrbisSaveDataMountPoint * mountPoint, uint32_t type, void * buffer, size_t bufferSize);
```

**Paramètres**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `type` (`uint32_t`)
3. `buffer` (`void *`)
4. `bufferSize` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 1917dbb, 4250bf6

### sceSaveDataDirNameSearch

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 28)
- Édition de liens: `-lSceSaveData`
- NID: `dyIhnXq-0SM`

```c
int32_t sceSaveDataDirNameSearch(const OrbisSaveDataDirNameSearchCond *cond,OrbisSaveDataDirNameSearchResult *result);
```

Commentaire du header: Searches save data for a spesific Dir Name

**Paramètres**

1. `cond` (`const OrbisSaveDataDirNameSearchCond *`)
2. `result` (`OrbisSaveDataDirNameSearchResult *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0394b10, 4250bf6

### sceSaveDataGetMountInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 34)
- Édition de liens: `-lSceSaveData`
- NID: `65VH0Qaaz6s`

```c
void sceSaveDataGetMountInfo(const OrbisSaveDataMountPoint *mountPoint, OrbisSaveDataMountInfo *info);
```

**Paramètres**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `info` (`OrbisSaveDataMountInfo *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: a107f0d, 4250bf6

### sceSaveDataGetParam

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 36)
- Édition de liens: `-lSceSaveData`
- NID: `XgvSuIdnMlw`

```c
int32_t sceSaveDataGetParam(const OrbisSaveDataMountPoint *mountPoint, uint32_t paramType, void *paramBuf, size_t paramBufSize, size_t *gotSize);
```

**Paramètres**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `paramType` (`uint32_t`)
3. `paramBuf` (`void *`)
4. `paramBufSize` (`size_t`)
5. `gotSize` (`size_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 4250bf6

### sceSaveDataGetProgress

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 38)
- Édition de liens: `-lSceSaveData`
- NID: `ANmSWUiyyGQ`

```c
int32_t sceSaveDataGetProgress(float *progress);
```

**Paramètres**

1. `progress` (`float *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 4250bf6

### sceSaveDataLoadIcon

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 48)
- Édition de liens: `-lSceSaveData`
- NID: `cGjO3wM3V28`

```c
int32_t sceSaveDataLoadIcon(const OrbisSaveDataMountPoint *mountPoint, OrbisSaveDataIcon *icon);
```

**Paramètres**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `icon` (`OrbisSaveDataIcon *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 4250bf6

### sceSaveDataMount2

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 50)
- Édition de liens: `-lSceSaveData`
- NID: `0z45PIH+SNI`

```c
int32_t sceSaveDataMount2(const OrbisSaveDataMount2 *mount, OrbisSaveDataMountResult *mountResult);
```

**Paramètres**

1. `mount` (`const OrbisSaveDataMount2 *`)
2. `mountResult` (`OrbisSaveDataMountResult *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 4250bf6

### sceSaveDataSaveIcon

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 58)
- Édition de liens: `-lSceSaveData`
- NID: `c88Yy54Mx0w`

```c
int32_t sceSaveDataSaveIcon(const OrbisSaveDataMountPoint *mountPoint, const OrbisSaveDataIcon *icon);
```

**Paramètres**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `icon` (`const OrbisSaveDataIcon *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: a107f0d, 4250bf6

### sceSaveDataDeleteAllUser

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/SaveData.h` (line 76)
- Édition de liens: `-lSceSaveData`
- NID: `pJrlpCgR8h4`

```c
int32_t sceSaveDataDeleteAllUser();
```

Commentaire du header: This will delete all save data for a spesific user

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0394b10

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (SaveData.h)

```text
sceSaveDataBackup  z1JA8-iJt3k  -lSceSaveData
sceSaveDataCheckBackupData  RQOqDbk3bSU  -lSceSaveData
sceSaveDataCheckBackupDataInternal  v1TrX+3ZB10  -lSceSaveData
sceSaveDataClearProgress  Wz-4JZfeO9g  -lSceSaveData
sceSaveDataDelete5  SQWusLoK8Pw  -lSceSaveData
sceSaveDataDirNameSearchInternal  xJ5NFWC3m+k  -lSceSaveData
sceSaveDataGetEventResult  j8xKtiFj0SY  -lSceSaveData
sceSaveDataGetSaveDataMemory  7Bt5pBC-Aco  -lSceSaveData
sceSaveDataGetSaveDataMemory2  QwOO7vegnV8  -lSceSaveData
sceSaveDataInitialize  ZkZhskCPXFw  -lSceSaveData
sceSaveDataInitialize2  l1NmDeDpNGU  -lSceSaveData
sceSaveDataMount5  xz0YMi6BfNk  -lSceSaveData
sceSaveDataMountInternal  msCER7Iibm8  -lSceSaveData
sceSaveDataRestoreBackupData  lU9YRFsgwSU  -lSceSaveData
sceSaveDataSetSaveDataMemory  h3YURzXGSVQ  -lSceSaveData
sceSaveDataSetSaveDataMemory2  cduy9v4YmT4  -lSceSaveData
sceSaveDataSetupSaveDataMemory  v7AAAMo0Lz4  -lSceSaveData
sceSaveDataSetupSaveDataMemory2  oQySEUfgXRA  -lSceSaveData
sceSaveDataSyncSaveDataMemory  wiT9jeC7xPw  -lSceSaveData
sceSaveDataTerminate  yKDy8S5yLA0  -lSceSaveData
sceSaveDataTransferringMount  WAzWTZm1H+I  -lSceSaveData
sceSaveDataUmountWithBackup  VwadwBBBJ80  -lSceSaveData
```

