# orbis/SaveData.h

```c
#include <orbis/SaveData.h>
```

## Functions with a prototype (SaveData.h)

### sceSaveDataInitialize3

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 11)
- Link flag: `-lSceSaveData`
- NID: `TywrFKCoLGY`

```c
int32_t sceSaveDataInitialize3(int32_t initParams);
```

**Parameters**

1. `initParams` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 1917dbb, 4250bf6

### sceSaveDataMount

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 12)
- Link flag: `-lSceSaveData`
- NID: `32HQAQdwM2o`

```c
int32_t sceSaveDataMount(OrbisSaveDataMount*, OrbisSaveDataMountResult*);
```

**Parameters**

1. `unnamed` (`OrbisSaveDataMount*`)
2. `unnamed` (`OrbisSaveDataMountResult*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 1917dbb, 4250bf6

### sceSaveDataUmount

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 13)
- Link flag: `-lSceSaveData`
- NID: `BMR4F-Uek3E`

```c
int32_t sceSaveDataUmount(OrbisSaveDataMountPoint*);
```

**Parameters**

1. `unnamed` (`OrbisSaveDataMountPoint*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 1917dbb, 4250bf6

### sceSaveDataDelete

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 14)
- Link flag: `-lSceSaveData`
- NID: `S1GkePI17zQ`

```c
int32_t sceSaveDataDelete(OrbisSaveDataDelete *del);
```

**Parameters**

1. `del` (`OrbisSaveDataDelete *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 1917dbb, 4250bf6

### sceSaveDataSetParam

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 15)
- Link flag: `-lSceSaveData`
- NID: `85zul--eGXs`

```c
int32_t sceSaveDataSetParam(const OrbisSaveDataMountPoint * mountPoint, uint32_t type, void * buffer, size_t bufferSize);
```

**Parameters**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `type` (`uint32_t`)
3. `buffer` (`void *`)
4. `bufferSize` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 1917dbb, 4250bf6

### sceSaveDataDirNameSearch

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 28)
- Link flag: `-lSceSaveData`
- NID: `dyIhnXq-0SM`

```c
int32_t sceSaveDataDirNameSearch(const OrbisSaveDataDirNameSearchCond *cond,OrbisSaveDataDirNameSearchResult *result);
```

Header comment: Searches save data for a spesific Dir Name

**Parameters**

1. `cond` (`const OrbisSaveDataDirNameSearchCond *`)
2. `result` (`OrbisSaveDataDirNameSearchResult *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 0394b10, 4250bf6

### sceSaveDataGetMountInfo

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 34)
- Link flag: `-lSceSaveData`
- NID: `65VH0Qaaz6s`

```c
void sceSaveDataGetMountInfo(const OrbisSaveDataMountPoint *mountPoint, OrbisSaveDataMountInfo *info);
```

**Parameters**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `info` (`OrbisSaveDataMountInfo *`)

**Return value**: `void`

**Commits that changed the declaration**: a107f0d, 4250bf6

### sceSaveDataGetParam

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 36)
- Link flag: `-lSceSaveData`
- NID: `XgvSuIdnMlw`

```c
int32_t sceSaveDataGetParam(const OrbisSaveDataMountPoint *mountPoint, uint32_t paramType, void *paramBuf, size_t paramBufSize, size_t *gotSize);
```

**Parameters**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `paramType` (`uint32_t`)
3. `paramBuf` (`void *`)
4. `paramBufSize` (`size_t`)
5. `gotSize` (`size_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 4250bf6

### sceSaveDataGetProgress

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 38)
- Link flag: `-lSceSaveData`
- NID: `ANmSWUiyyGQ`

```c
int32_t sceSaveDataGetProgress(float *progress);
```

**Parameters**

1. `progress` (`float *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 4250bf6

### sceSaveDataLoadIcon

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 48)
- Link flag: `-lSceSaveData`
- NID: `cGjO3wM3V28`

```c
int32_t sceSaveDataLoadIcon(const OrbisSaveDataMountPoint *mountPoint, OrbisSaveDataIcon *icon);
```

**Parameters**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `icon` (`OrbisSaveDataIcon *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 4250bf6

### sceSaveDataMount2

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 50)
- Link flag: `-lSceSaveData`
- NID: `0z45PIH+SNI`

```c
int32_t sceSaveDataMount2(const OrbisSaveDataMount2 *mount, OrbisSaveDataMountResult *mountResult);
```

**Parameters**

1. `mount` (`const OrbisSaveDataMount2 *`)
2. `mountResult` (`OrbisSaveDataMountResult *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 4250bf6

### sceSaveDataSaveIcon

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 58)
- Link flag: `-lSceSaveData`
- NID: `c88Yy54Mx0w`

```c
int32_t sceSaveDataSaveIcon(const OrbisSaveDataMountPoint *mountPoint, const OrbisSaveDataIcon *icon);
```

**Parameters**

1. `mountPoint` (`const OrbisSaveDataMountPoint *`)
2. `icon` (`const OrbisSaveDataIcon *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: a107f0d, 4250bf6

### sceSaveDataDeleteAllUser

No written description: only the header declaration is known.

- Header: `orbis/SaveData.h` (line 76)
- Link flag: `-lSceSaveData`
- NID: `pJrlpCgR8h4`

```c
int32_t sceSaveDataDeleteAllUser();
```

Header comment: This will delete all save data for a spesific user

**Return value**: `int32_t`

**Commits that changed the declaration**: 0394b10

## Symbols without a prototype (declared void name(); parameters and return type unknown) (SaveData.h)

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

