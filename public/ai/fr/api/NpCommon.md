# orbis/NpCommon.h

```c
#include <orbis/NpCommon.h>
```

## Fonctions avec prototype (NpCommon.h)

### sceNpBase64Decoder

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpCommon.h` (line 217)
- Édition de liens: `-lSceNpCommon`
- NID: `l67qBmMmKP4`

```c
int32_t sceNpBase64Decoder(const void* inbuf, size_t inlen, void* outbuf, size_t* outlen);
```

Commentaire du header: reversed by idc

**Paramètres**

1. `inbuf` (`const void*`)
2. `inlen` (`size_t`)
3. `outbuf` (`void*`)
4. `outlen` (`size_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 3d10d2c, 4250bf6

### sceNpUtilJsonEscape

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpCommon.h` (line 364)
- Édition de liens: `-lSceNpCommon`
- NID: `EftEB4kmkSg`

```c
int32_t sceNpUtilJsonEscape(char* out, size_t max_out_size, const char* in, size_t in_size);
```

Commentaire du header: reversed by flatz

**Paramètres**

1. `out` (`char*`)
2. `max_out_size` (`size_t`)
3. `in` (`const char*`)
4. `in_size` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 3d10d2c

### sceNpUtilJsonUnescape

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpCommon.h` (line 365)
- Édition de liens: `-lSceNpCommon`
- NID: `4YJ5gYtRAAE`

```c
int32_t sceNpUtilJsonUnescape(char* out, size_t max_out_size, const char* in, size_t in_size, uint32_t flags);
```

**Paramètres**

1. `out` (`char*`)
2. `max_out_size` (`size_t`)
3. `in` (`const char*`)
4. `in_size` (`size_t`)
5. `flags` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 3d10d2c

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (NpCommon.h)

```text
_ZN3sce2np12WorkerThread10ThreadMainEv  gimH2zdBANg  -lSceNpCommon
_ZN3sce2np12WorkerThreadC1EPNS0_9WorkQueueE  YKz2oBW3ZkM  -lSceNpCommon
_ZN3sce2np12WorkerThreadC2EPNS0_9WorkQueueE  L9Ty-fG1IM4  -lSceNpCommon
_ZN3sce2np12WorkerThreadD0Ev  f5L6ax7EWHk  -lSceNpCommon
_ZN3sce2np12WorkerThreadD1Ev  PvGTq9AGFfk  -lSceNpCommon
_ZN3sce2np12WorkerThreadD2Ev  +qB+WcQlMio  -lSceNpCommon
_ZN3sce2np4Cond4ctorEv  n9pzAHeCCVU  -lSceNpCommon
_ZN3sce2np4Cond4dtorEv  BtXPJQEg41Y  -lSceNpCommon
_ZN3sce2np4Cond4InitEPKcPNS0_5MutexE  wWTqVcTnep8  -lSceNpCommon
_ZN3sce2np4Cond4WaitEj  SLPuaDLbeD4  -lSceNpCommon
_ZN3sce2np4Cond6SignalEv  OQiPXR6gfj0  -lSceNpCommon
_ZN3sce2np4Cond7DestroyEv  I5uzTXxbziU  -lSceNpCommon
_ZN3sce2np4Cond9SignalAllEv  -hchsElmzXY  -lSceNpCommon
_ZN3sce2np4CondC1Ev  3z5EPY-ph14  -lSceNpCommon
_ZN3sce2np4CondC2Ev  6nW8WXQYRgM  -lSceNpCommon
_ZN3sce2np4CondD0Ev  AKiHGWhC2KU  -lSceNpCommon
_ZN3sce2np4CondD1Ev  yX9ISVXv+0M  -lSceNpCommon
_ZN3sce2np4CondD2Ev  6RQRpTn+-cc  -lSceNpCommon
_ZN3sce2np5Mutex4ctorEv  I1kBZV6keO4  -lSceNpCommon
_ZN3sce2np5Mutex4dtorEv  mo+gaebiE+M  -lSceNpCommon
_ZN3sce2np5Mutex4InitEPKcj  aTNOl9EB4V4  -lSceNpCommon
_ZN3sce2np5Mutex4LockEv  VM+CXTW4F-s  -lSceNpCommon
_ZN3sce2np5Mutex6UnlockEv  eYgHIWx0Hco  -lSceNpCommon
_ZN3sce2np5Mutex7DestroyEv  RgGW4f0ox1g  -lSceNpCommon
_ZN3sce2np5MutexC1Ev  O1AvlQU33pI  -lSceNpCommon
_ZN3sce2np5MutexC2Ev  2beu2bHw6qo  -lSceNpCommon
_ZN3sce2np5MutexD0Ev  omf1GoUEJCA  -lSceNpCommon
_ZN3sce2np5MutexD1Ev  9zi9FTPol74  -lSceNpCommon
_ZN3sce2np5MutexD2Ev  CI7ciM21NXs  -lSceNpCommon
_ZN3sce2np6ObjectdaEPv  1x0jThSUr4w  -lSceNpCommon
_ZN3sce2np6ObjectdaEPvR14SceNpAllocator  4il4PZAZOnQ  -lSceNpCommon
_ZN3sce2np6ObjectdlEPv  CnDHI7sU+l0  -lSceNpCommon
_ZN3sce2np6ObjectdlEPvR14SceNpAllocator  05KEwpDf4Ls  -lSceNpCommon
_ZN3sce2np6Thread12DoThreadMainEv  Ehkz-BkTPwI  -lSceNpCommon
_ZN3sce2np6Thread4ctorEv  3CJl5ewd7-0  -lSceNpCommon
_ZN3sce2np6Thread4dtorEv  -3gV5N2u-sc  -lSceNpCommon
_ZN3sce2np6Thread4InitEPKNS1_5ParamE  OoK0Ah0l1ko  -lSceNpCommon
_ZN3sce2np6Thread4JoinEPi  ne77q1GOlF8  -lSceNpCommon
_ZN3sce2np6Thread5StartEv  VNKdE2Dgp0Y  -lSceNpCommon
_ZN3sce2np6Thread7DestroyEv  sPti0OkVM8c  -lSceNpCommon
_ZN3sce2np6Thread9EntryFuncEPv  uphWwLZAuXA  -lSceNpCommon
_ZN3sce2np6Thread9GetResultEv  gnwCmkY-V70  -lSceNpCommon
_ZN3sce2np6Thread9IsRunningEv  qy4V8O+snLU  -lSceNpCommon
_ZN3sce2np6ThreadC2Ev  0f3ylOQJwqE  -lSceNpCommon
_ZN3sce2np6ThreadD0Ev  MEYMyfJxWXg  -lSceNpCommon
_ZN3sce2np6ThreadD1Ev  0Q5aKjYErBA  -lSceNpCommon
_ZN3sce2np6ThreadD2Ev  6750DaF5Pas  -lSceNpCommon
_ZN3sce2np8WorkItem10SetPendingEv  2YbS+GhInZQ  -lSceNpCommon
_ZN3sce2np8WorkItem10SetRunningEv  XUCjhejJvPc  -lSceNpCommon
_ZN3sce2np8WorkItem11SetFinishedEi  -91vFSqiuKw  -lSceNpCommon
_ZN3sce2np8WorkItem14FinishCallbackEv  zepqHjfGe0M  -lSceNpCommon
_ZN3sce2np8WorkItem15RemoveFromQueueEv  3rGzxcMK-Mg  -lSceNpCommon
_ZN3sce2np8WorkItem6CancelEi  Oq5aepLkEWg  -lSceNpCommon
_ZN3sce2np8WorkItem9BindQueueEPNS0_9WorkQueueEi  gnh2cpEgSS8  -lSceNpCommon
_ZN3sce2np8WorkItemC2EPKc  HldN461O2Dw  -lSceNpCommon
_ZN3sce2np8WorkItemD0Ev  Y-I66cSNp+A  -lSceNpCommon
_ZN3sce2np8WorkItemD1Ev  dnwItoXLoy4  -lSceNpCommon
_ZN3sce2np8WorkItemD2Ev  ga4OW9MGahU  -lSceNpCommon
_ZN3sce2np9EventFlag3SetEm  8i-vOVRVt5w  -lSceNpCommon
_ZN3sce2np9EventFlag4OpenEPKc  5Wy+JxpCBxg  -lSceNpCommon
_ZN3sce2np9EventFlag4PollEmjPm  37Rd2JS+FCM  -lSceNpCommon
_ZN3sce2np9EventFlag5ClearEm  03UlDLFsTfw  -lSceNpCommon
_ZN3sce2np9EventFlag6CancelEm  wJ-k9+UShJg  -lSceNpCommon
_ZN3sce2np9EventFlag7DestroyEv  QlaBcxSFPZI  -lSceNpCommon
_ZN3sce2np9EventFlagC1Ev  cMOgkE2M2e8  -lSceNpCommon
_ZN3sce2np9EventFlagC2Ev  Uv1IQpTWecw  -lSceNpCommon
_ZN3sce2np9EventFlagD0Ev  uHOOEbuzjEQ  -lSceNpCommon
_ZN3sce2np9EventFlagD1Ev  WWW4bvT-rSw  -lSceNpCommon
_ZN3sce2np9EventFlagD2Ev  RpWWfCEs9xA  -lSceNpCommon
_ZN3sce2np9Semaphore7DestroyEv  Es-CwSVnalY  -lSceNpCommon
_ZN3sce2np9SemaphoreC1Ev  Tuth2BRl4x0  -lSceNpCommon
_ZN3sce2np9SemaphoreC2Ev  8k1rNqvczTc  -lSceNpCommon
_ZN3sce2np9SemaphoreD1Ev  nW9XeX3eokI  -lSceNpCommon
_ZN3sce2np9SemaphoreD2Ev  OukNoRur97E  -lSceNpCommon
_ZN3sce2np9WorkQueue11GetItemByIdEi  F2umEBpQFHc  -lSceNpCommon
_ZN3sce2np9WorkQueue15GetFinishedItemENS0_14WorkItemStatusE  wM4q1JMisvA  -lSceNpCommon
_ZN3sce2np9WorkQueue16WorkItemFinishedEPNS0_8WorkItemEi  UYAD7sUQcYU  -lSceNpCommon
_ZN3sce2np9WorkQueue17ProcFinishedItemsENS0_14WorkItemStatusE  -9cU3y6rXVM  -lSceNpCommon
_ZN3sce2np9WorkQueue18RemoveFinishedItemEPNS0_8WorkItemE  ovc4ZvD0YjY  -lSceNpCommon
_ZN3sce2np9WorkQueue18WaitForPendingItemEPPNS0_8WorkItemEPb  vPju3W13byw  -lSceNpCommon
_ZN3sce2np9WorkQueue4ctorEv  XMIv42L5bEA  -lSceNpCommon
_ZN3sce2np9WorkQueue4dtorEv  wESN-qrVhOU  -lSceNpCommon
_ZN3sce2np9WorkQueue4InitEPKNS0_6Thread5ParamE  U0YoWwgg8aI  -lSceNpCommon
_ZN3sce2np9WorkQueue4StopEv  4DE+nnCVRPA  -lSceNpCommon
_ZN3sce2np9WorkQueue5StartEv  VnQolo6vTr4  -lSceNpCommon
_ZN3sce2np9WorkQueue6CancelEii  laqZEULcfgw  -lSceNpCommon
_ZN3sce2np9WorkQueue6IsInitEv  CznMfhTIvVY  -lSceNpCommon
_ZN3sce2np9WorkQueue7DestroyEv  NeopmYshD0U  -lSceNpCommon
_ZN3sce2np9WorkQueue7EnqueueEiPNS0_8WorkItemE  KQSxXJBepQ4  -lSceNpCommon
_ZN3sce2np9WorkQueue9CancelAllEi  zmOmSLnqlBQ  -lSceNpCommon
_ZN3sce2np9WorkQueue9IsRunningEv  eTy3L1azX4E  -lSceNpCommon
_ZN3sce2np9WorkQueueC1Ev  X6NVkdpRnog  -lSceNpCommon
_ZN3sce2np9WorkQueueC2Ev  p+bd65J177I  -lSceNpCommon
_ZN3sce2np9WorkQueueD0Ev  uyNO0GnFhPw  -lSceNpCommon
_ZN3sce2np9WorkQueueD1Ev  1QFKnDJxk3A  -lSceNpCommon
_ZN3sce2np9WorkQueueD2Ev  AIDhc3KCK7w  -lSceNpCommon
_ZNK3sce2np4Cond6IsInitEv  1YezZ6DJXgY  -lSceNpCommon
_ZNK3sce2np5Mutex6IsInitEv  Yc+qj4TIEY0  -lSceNpCommon
_ZNK3sce2np6Thread6IsInitEv  fK5e+K6kSBg  -lSceNpCommon
sceNpAllocateKernelMemoryNoAlignment  MWPOkqzYss0  -lSceNpCommon
sceNpAllocateKernelMemoryWithAlignment  gMlY6eewr-c  -lSceNpCommon
sceNpArchInit  jGF+MaB4b-M  -lSceNpCommon
sceNpArchTerm  UskWpVWxSvg  -lSceNpCommon
sceNpBase64Encoder  pu39pU8UgCo  -lSceNpCommon
sceNpBase64GetDecodeSize  a5IfPlpchXI  -lSceNpCommon
sceNpBase64UrlDecoder  moGcgMNTHvQ  -lSceNpCommon
sceNpBase64UrlEncoder  IeNj+OcWgU8  -lSceNpCommon
sceNpBase64UrlGetDecodeSize  7BjZKcN+oZ4  -lSceNpCommon
sceNpCalloutInitCtx  9+m5nRdJ-wQ  -lSceNpCommon
sceNpCalloutStartOnCtx  fClnlkZmA6k  -lSceNpCommon
sceNpCalloutStopOnCtx  in19gH7G040  -lSceNpCommon
sceNpCalloutTermCtx  AqJ4xkWsV+I  -lSceNpCommon
sceNpCmpNpId  i8UmXTSq7N4  -lSceNpCommon
sceNpCmpNpIdInOrder  TcwEFnakiSc  -lSceNpCommon
sceNpCmpOnlineId  dj+O5aD2a0Q  -lSceNpCommon
sceNpCondDestroy  1a+iY5YUJcI  -lSceNpCommon
sceNpCondInit  q2tsVO3lM4A  -lSceNpCommon
sceNpCondSignal  uMJFOA62mVU  -lSceNpCommon
sceNpCondSignalAll  bsjWg59A7aE  -lSceNpCommon
sceNpCondTimedwait  ss2xO9IJxKQ  -lSceNpCommon
sceNpCondWait  fZShld2PQ7w  -lSceNpCommon
sceNpCreateThread  fhJ5uKzcn0w  -lSceNpCommon
sceNpFreeKernelMemory  vjwlDmsGtME  -lSceNpCommon
sceNpGetNavSdkVersion  QmDEFikd3VA  -lSceNpCommon
sceNpGetPlatformType  sXVQUIGmk2U  -lSceNpCommon
sceNpGetSdkVersion  Pglk7zFj0DI  -lSceNpCommon
sceNpGetSystemClockUsec  PVVsRmMkO1g  -lSceNpCommon
sceNpGlobalHeapGetAllocator  -gN6uE+zWng  -lSceNpCommon
sceNpGlobalHeapGetAllocatorEx  VUHUasztbUY  -lSceNpCommon
sceNpHeapDestroy  wVdn78HKc30  -lSceNpCommon
sceNpHeapGetAllocator  lvek8w7yqyE  -lSceNpCommon
sceNpHeapGetStat  2jdHoPpS+W0  -lSceNpCommon
sceNpHeapInit  B+yGIX1+BTI  -lSceNpCommon
sceNpHexToInt  Hvpr+otU4bo  -lSceNpCommon
sceNpIntIsOnlineIdString  fY4XQoA20i8  -lSceNpCommon
sceNpIntIsValidOnlineId  hkeX9iuCwlI  -lSceNpCommon
sceNpIntToHex  TWPY1x1Atys  -lSceNpCommon
sceNpJoinThread  EjMsfO3GCIA  -lSceNpCommon
sceNpJsonParse  vJGDnNh4I0g  -lSceNpCommon
sceNpJsonParse2  T61vWaA+d9Q  -lSceNpCommon
sceNpJsonParseEx  p5ZkSMRR7AU  -lSceNpCommon
sceNpJsonParseInit  teVnFAL6GNY  -lSceNpCommon
sceNpLwMutexDestroy  4zxevggtYrQ  -lSceNpCommon
sceNpLwMutexInit  1CiXI-MyEKs  -lSceNpCommon
sceNpLwMutexLock  18j+qk6dRwk  -lSceNpCommon
sceNpLwMutexTryLock  hp0kVgu5Fxw  -lSceNpCommon
sceNpLwMutexUnlock  CQG2oyx1-nM  -lSceNpCommon
sceNpMemoryHeapDestroy  dfXSH2Tsjkw  -lSceNpCommon
sceNpMemoryHeapGetAllocator  FaMNvjMA6to  -lSceNpCommon
sceNpMemoryHeapGetAllocatorEx  xHAiSVEEjSI  -lSceNpCommon
sceNpMemoryHeapInit  kZizwrFvWZY  -lSceNpCommon
sceNpMutexDestroy  lQ11BpMM4LU  -lSceNpCommon
sceNpMutexInit  uEwag-0YZPc  -lSceNpCommon
sceNpMutexLock  r9Bet+s6fKc  -lSceNpCommon
sceNpMutexTryLock  DuslmoqQ+nk  -lSceNpCommon
sceNpMutexUnlock  oZyb9ktuCpA  -lSceNpCommon
sceNpPanic  ZoXUrTiwKNw  -lSceNpCommon
sceNpSetPlatformType  m9JzZSoDVFY  -lSceNpCommon
sceNpStrBuildHex  i5TP5NLmkoQ  -lSceNpCommon
sceNpStrnParseHex  h1SWCcBdImo  -lSceNpCommon
sceNpStrParseHex  DUHzVPNlugg  -lSceNpCommon
sceNpThreadGetId  yvaNTRiKXmo  -lSceNpCommon
sceNpUtilBuildTitleId  N3tAHlBnowE  -lSceNpCommon
sceNpUtilCanonicalizeNpIdForPs4  4mEAk-UKVNw  -lSceNpCommon
sceNpUtilCanonicalizeNpIdForPsp2  N3FB4r8JoRE  -lSceNpCommon
sceNpUtilCmpAccountId  xPRHNaD3kTc  -lSceNpCommon
sceNpUtilGetDateSetAuto  owm52JoZ8uc  -lSceNpCommon
sceNpUtilGetDbgCommerce  1Gfhi+tZ9IE  -lSceNpCommon
sceNpUtilGetEnv  kBON3bAtfGs  -lSceNpCommon
sceNpUtilGetNpDebug  GRvK1ZE+FEQ  -lSceNpCommon
sceNpUtilGetNpTestPatch  OA8f3KF9JsM  -lSceNpCommon
sceNpUtilGetNthChar  KCk4OGu8+sc  -lSceNpCommon
sceNpUtilGetSystemLanguage  SXUNKr9Zkv0  -lSceNpCommon
sceNpUtilHttpUrlEncode  ajoqGz0D9Dw  -lSceNpCommon
sceNpUtilJidToNpId  458yjI+OECI  -lSceNpCommon
sceNpUtilNpIdToJid  KyB1IAY2BiU  -lSceNpCommon
sceNpUtilNumChars  c+ssxRf1Si0  -lSceNpCommon
sceNpUtilParseJid  oz2SlXNAnuI  -lSceNpCommon
sceNpUtilParseTitleId  EfnfZtjjyR0  -lSceNpCommon
sceNpUtilSerializeJid  okX7IjW0QsI  -lSceNpCommon
sceNpUtilXmlEscape  5bBPLZV49kY  -lSceNpCommon
sceNpUtilXmlGetOneChar  Ls4eWDrbNmg  -lSceNpCommon
sceNpUtilXmlUnescape  +0rj9KhmYb0  -lSceNpCommon
sceNpXmlParse  fEcrs9UPPyo  -lSceNpCommon
sceNpXmlParseInit  MCLGkfBmw4c  -lSceNpCommon
```

