# orbis/RegMgr.h

```c
#include <orbis/RegMgr.h>
```

## Fonctions avec prototype (RegMgr.h)

### sceRegMgrGetBin

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/RegMgr.h` (line 33)
- Édition de liens: `-lSceRegMgr`
- NID: `NqxMleeTiLs`

```c
int32_t sceRegMgrGetBin(int32_t optionId, void* outData, size_t dataLength);
```

**Paramètres**

1. `optionId` (`int32_t`)
2. `outData` (`void*`)
3. `dataLength` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 9e9f148, 4250bf6

### sceRegMgrGetInt

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/RegMgr.h` (line 37)
- Édition de liens: `-lSceRegMgr`
- NID: `mPYKD12UDQI`

```c
int32_t sceRegMgrGetInt(int32_t optionId, int32_t* outInt);
```

**Paramètres**

1. `optionId` (`int32_t`)
2. `outInt` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 9e9f148, 4250bf6

### sceRegMgrGetStr

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/RegMgr.h` (line 41)
- Édition de liens: `-lSceRegMgr`
- NID: `CTplLrrndUg`

```c
int32_t sceRegMgrGetStr(int32_t optionId, char* outString, size_t stringLength);
```

**Paramètres**

1. `optionId` (`int32_t`)
2. `outString` (`char*`)
3. `stringLength` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 9e9f148, 4250bf6

### sceRegMgrSetBin

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/RegMgr.h` (line 71)
- Édition de liens: `-lSceRegMgr`
- NID: `eXxrXkrLXa4`

```c
int32_t sceRegMgrSetBin(int32_t optionId, const void* inData, size_t dataLength);
```

**Paramètres**

1. `optionId` (`int32_t`)
2. `inData` (`const void*`)
3. `dataLength` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 9e9f148, 4250bf6

### sceRegMgrSetInt

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/RegMgr.h` (line 75)
- Édition de liens: `-lSceRegMgr`
- NID: `khaYelw1Ytc`

```c
int32_t sceRegMgrSetInt(int32_t optionId, int32_t inInt);
```

**Paramètres**

1. `optionId` (`int32_t`)
2. `inInt` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 9e9f148, 4250bf6

### sceRegMgrSetStr

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/RegMgr.h` (line 77)
- Édition de liens: `-lSceRegMgr`
- NID: `ffInidSqRss`

```c
int32_t sceRegMgrSetStr(int32_t optionId, const char* inStirng, size_t stringLength);
```

**Paramètres**

1. `optionId` (`int32_t`)
2. `inStirng` (`const char*`)
3. `stringLength` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 9e9f148, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (RegMgr.h)

```text
sceRegMgrBackupNeedMem  9BhoVC0q85k  -lSceRegMgr
sceRegMgrBackupPullData  f-qy0soAkfA  -lSceRegMgr
sceRegMgrBackupPushData  gqPjTzsu9vU  -lSceRegMgr
sceRegMgrCheckError  LZBANaFbPqM  -lSceRegMgr
sceRegMgrDrvDataCheckGet  Ds-BHoPDTHY  -lSceRegMgr
sceRegMgrDrvDataClose  HCUhvdmryuQ  -lSceRegMgr
sceRegMgrDrvDataOpen  okzABktskwU  -lSceRegMgr
sceRegMgrDrvGetEntCnt  lwQpbDXKpbg  -lSceRegMgr
sceRegMgrDrvGetUpdateCnt  NwwkHSVFYBA  -lSceRegMgr
sceRegMgrEvtGetCnt  grCFSFvMxgU  -lSceRegMgr
sceRegMgrEvtGetRegId  djHSzoTfixE  -lSceRegMgr
sceRegMgrGetBinInitVal  dhuH8HjNhUY  -lSceRegMgr
sceRegMgrGetIntInitVal  i64ig3BF6f8  -lSceRegMgr
sceRegMgrGetStrInitVal  jqyhb1oMgHw  -lSceRegMgr
sceRegMgrGetVersion  q+lPgqZniW4  -lSceRegMgr
sceRegMgrIsChange  xhrI4zhlBuA  -lSceRegMgr
sceRegMgrIsInitOK  rebo0q4yREE  -lSceRegMgr
sceRegMgrLogPull  yfNwXqOshk0  -lSceRegMgr
sceRegMgrLogStart  HGxgXwGSAzQ  -lSceRegMgr
sceRegMgrNonSysCheckError  Eq+fDFaK3i0  -lSceRegMgr
sceRegMgrNonSysGetBin  k9LC1z8kh-E  -lSceRegMgr
sceRegMgrNonSysGetInt  dKeshzt29G4  -lSceRegMgr
sceRegMgrNonSysGetStr  DKWSr89zMsI  -lSceRegMgr
sceRegMgrNonSysSetBin  6yU1KEvOl14  -lSceRegMgr
sceRegMgrNonSysSetInt  PPRCIaNpJJY  -lSceRegMgr
sceRegMgrNonSysSetStr  AxUlf9UUxCg  -lSceRegMgr
sceRegMgrResetVal  eL7sMZaIdac  -lSceRegMgr
sceRegMgrSetInitLevel  YRPHqS8TcnI  -lSceRegMgr
sceRegMgrSrvCnvRegionInt  CUSk0qEDj7s  -lSceRegMgr
sceRegMgrSrvCnvRegionStr  PwmjM-dGut4  -lSceRegMgr
sceRegMgrSrvGetMachineType  04zv+0zNJkg  -lSceRegMgr
sceRegMgrSrvGetQAFforReg  wQlp94zzrWg  -lSceRegMgr
sceRegMgrSrvGetRealMachineType  x0oTVOySvTU  -lSceRegMgr
sceRegMgrSrvGetRegion  sywg-RnhZMA  -lSceRegMgr
sceRegMgrSrvGetRegionStr  xCxMQ7Efh4k  -lSceRegMgr
sceRegMgrToolDataCheckGet  VmQkpRjBp3s  -lSceRegMgr
sceRegMgrToolGetEntryCnt  voOYmhF1vsQ  -lSceRegMgr
sceRegMgrToolGetUpdateCnt  jQ0656do1V4  -lSceRegMgr
```

