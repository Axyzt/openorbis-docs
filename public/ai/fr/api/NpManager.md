# orbis/NpManager.h

```c
#include <orbis/NpManager.h>
```

## Fonctions avec prototype (NpManager.h)

### sceNpCheckNpAvailabilityA

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpManager.h` (line 55)
- Édition de liens: `-lSceNpManager`
- NID: `8Z2Jc5GvGDI`

```c
int32_t sceNpCheckNpAvailabilityA(int32_t, int32_t UserID);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `UserID` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 17261b7, 4250bf6

### sceNpGetOnlineId

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpManager.h` (line 92)
- Édition de liens: `-lSceNpManager`
- NID: `XDncXQIJUSk`

```c
int32_t sceNpGetOnlineId(int32_t UserID, OrbisNpOnlineId* onlineID);
```

**Paramètres**

1. `UserID` (`int32_t`)
2. `onlineID` (`OrbisNpOnlineId*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 17261b7, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (NpManager.h)

```text
_sceNpIpcCreateMemoryFromKernel  pHLjntY0psg  -lSceNpManager
_sceNpIpcCreateMemoryFromPool  UdhQmx64-uM  -lSceNpManager
_sceNpIpcDestroyMemory  hyuye+88uPo  -lSceNpManager
_sceNpIpcFreeImpl  VY8Xji9cAFA  -lSceNpManager
_sceNpIpcGetNpMemAllocator  V38nfJwXYhg  -lSceNpManager
_sceNpIpcMallocImpl  VBZtcFn7+aY  -lSceNpManager
_sceNpIpcReallocImpl  TyACAxDH3Uw  -lSceNpManager
_sceNpManagerCreateMemoryFromKernel  fHGhS3uP52k  -lSceNpManager
_sceNpManagerCreateMemoryFromPool  v8+25H9WIX4  -lSceNpManager
_sceNpManagerDestroyMemory  4uhgVNAqiag  -lSceNpManager
_sceNpManagerFreeImpl  8JX-S2ADen4  -lSceNpManager
_sceNpManagerGetNpMemAllocator  ukEeOizCkIU  -lSceNpManager
_sceNpManagerMallocImpl  p0TfCdPEcsk  -lSceNpManager
_sceNpManagerReallocImpl  PIYEFT1iG0Y  -lSceNpManager
sceNpAbortRequest  OzKvTvg3ZYU  -lSceNpManager
sceNpAsmClientGetNpComInfo2  cOLn5A3ZoqU  -lSceNpManager
sceNpAsmClientGetNpTitleToken  HtpGVrVLOlA  -lSceNpManager
sceNpAsmClientGetServiceIdInfo  TiC81-OKjpg  -lSceNpManager
sceNpAsmClientInitialize  wZy5M6lzip0  -lSceNpManager
sceNpCheckCallback  3Zl8BePTh9Y  -lSceNpManager
sceNpCheckCallbackForLib  JELHf4xPufo  -lSceNpManager
sceNpCheckNpAvailability  2rsFmlGWleQ  -lSceNpManager
sceNpCheckNpReachability  KfGZg2y73oM  -lSceNpManager
sceNpCheckPlus  r6MyYJkryz8  -lSceNpManager
sceNpCreateAsyncRequest  eiqMCt9UshI  -lSceNpManager
sceNpCreateRequest  GpLQDNKICac  -lSceNpManager
sceNpDeleteRequest  S7QTn72PrDw  -lSceNpManager
sceNpGetAccountCountry  Ghz9iWDUtC4  -lSceNpManager
sceNpGetAccountCountryA  JT+t00a3TxA  -lSceNpManager
sceNpGetAccountDateOfBirth  8VBTeRf1ZwI  -lSceNpManager
sceNpGetAccountDateOfBirthA  q3M7XzBKC3s  -lSceNpManager
sceNpGetAccountId  a8R9-75u4iM  -lSceNpManager
sceNpGetAccountIdA  rbknaUjpqWo  -lSceNpManager
sceNpGetAccountLanguage  KZ1Mj9yEGYc  -lSceNpManager
sceNpGetAccountLanguageA  TPMbgIxvog0  -lSceNpManager
sceNpGetGamePresenceStatus  IPb1hd1wAGc  -lSceNpManager
sceNpGetGamePresenceStatusA  oPO9U42YpgI  -lSceNpManager
sceNpGetNpId  p-o74CnoNzY  -lSceNpManager
sceNpGetNpReachabilityState  e-ZuhGEoeC4  -lSceNpManager
sceNpGetParentalControlInfo  ilwLM4zOmu4  -lSceNpManager
sceNpGetParentalControlInfoA  m9L3O6yst-U  -lSceNpManager
sceNpGetState  eQH7nWPcAgc  -lSceNpManager
sceNpGetUserIdByAccountId  VgYczPGB5ss  -lSceNpManager
sceNpGetUserIdByOnlineId  F6E4ycq9Dbg  -lSceNpManager
sceNpHasSignedUp  Oad3rvY-NJQ  -lSceNpManager
sceNpIdMapperAbortRequest  fJuQuipzW10  -lSceNpManager
sceNpIdMapperAccountIdToNpId  alNLle2vACg  -lSceNpManager
sceNpIdMapperAccountIdToOnlineId  TV3KKXZLUj4  -lSceNpManager
sceNpIdMapperCreateRequest  lCAYAK4kfkc  -lSceNpManager
sceNpIdMapperDeleteRequest  Z8nyVQCGCVo  -lSceNpManager
sceNpIdMapperNpIdToAccountId  21FMz6O4B2E  -lSceNpManager
sceNpIdMapperOnlineIdToAccountId  zEZvGyjEhuk  -lSceNpManager
sceNpInGameMessageAbortHandle  BdykpTwq2bs  -lSceNpManager
sceNpInGameMessageCreateHandle  s4UEa5iBJdc  -lSceNpManager
sceNpInGameMessageDeleteHandle  +anuSx2avHQ  -lSceNpManager
sceNpInGameMessageInitialize  GFhVUpRmbHE  -lSceNpManager
sceNpInGameMessagePrepare  Vh1bhUG6mSs  -lSceNpManager
sceNpInGameMessagePrepareA  IkL62FMpIpo  -lSceNpManager
sceNpInGameMessageSendData  ON7Sf5XEMmI  -lSceNpManager
sceNpInGameMessageSendDataA  PQDFxcnqxtw  -lSceNpManager
sceNpInGameMessageTerminate  bMG3cVmUmuk  -lSceNpManager
sceNpIntCheckPlus  GsWjzRU7AWA  -lSceNpManager
sceNpManagerIntAbortRequest  AUuzKQIwhXY  -lSceNpManager
sceNpManagerIntAddPlusMemberTypeCallback  E6rzFwsDFwE  -lSceNpManager
sceNpManagerIntCheckGameNpAvailability  Xg7dJekKeHM  -lSceNpManager
sceNpManagerIntClearParentalControlInfoSubAccount  yX8qSFmkiyc  -lSceNpManager
sceNpManagerIntClearUsedFlag  QZpXoz9wjbE  -lSceNpManager
sceNpManagerIntCreateLoginRequest  CdQg39qlfgY  -lSceNpManager
sceNpManagerIntCreateRequest  xZk+QcivrFE  -lSceNpManager
sceNpManagerIntDeleteRequest  HneC+SpeLwc  -lSceNpManager
sceNpManagerIntGetAccountCountry  7+uKCMe4SLk  -lSceNpManager
sceNpManagerIntGetAccountCountryA  fjJ4xXM+3Tw  -lSceNpManager
sceNpManagerIntGetAccountDateOfBirth  dnyvPTam4Gc  -lSceNpManager
sceNpManagerIntGetAccountDateOfBirthA  CConkVwc7Dc  -lSceNpManager
sceNpManagerIntGetAccountId  XS-eY7KRqjQ  -lSceNpManager
sceNpManagerIntGetAccountLanguage  C6xstRBFOio  -lSceNpManager
sceNpManagerIntGetAccountLanguageA  e6rTjFmcQjY  -lSceNpManager
sceNpManagerIntGetAccountNpEnv  HvNrMhlWBSk  -lSceNpManager
sceNpManagerIntGetActiveSigninState  UAA2-ZTmgJc  -lSceNpManager
sceNpManagerIntGetAuthorizationCode  BoD6du5+wxo  -lSceNpManager
sceNpManagerIntGetAuthorizationCodeA  1DMXuE0CbGQ  -lSceNpManager
sceNpManagerIntGetAuthorizationCodeWithRedirectUri  2VmnxS1aZG0  -lSceNpManager
sceNpManagerIntGetAuthServerErrorFlag  HkUgFhrpAD4  -lSceNpManager
sceNpManagerIntGetGameTitleBanInfo  OcnSddPkQns  -lSceNpManager
sceNpManagerIntGetGameTitleToken  btKQfNe1jBY  -lSceNpManager
sceNpManagerIntGetGameVshToken  vfHBP2-WXcM  -lSceNpManager
sceNpManagerIntGetLastAccountLanguage  jCJEWuExbZg  -lSceNpManager
sceNpManagerIntGetMAccountId  Oad+nopFTTA  -lSceNpManager
sceNpManagerIntGetNpEnv  BTRVfOx7K1c  -lSceNpManager
sceNpManagerIntGetNpId  azEmYv5NqWo  -lSceNpManager
sceNpManagerIntGetNpIdSdk  41CVMRinjWU  -lSceNpManager
sceNpManagerIntGetOnlineIdInternal  jkQKWQTOu8g  -lSceNpManager
sceNpManagerIntGetOnlineIdSdk  sTtvF4QVhjg  -lSceNpManager
sceNpManagerIntGetParentalControlFlag  FqtDOHUuDNw  -lSceNpManager
sceNpManagerIntGetParentalControlInfo  NS1sEhoj-B0  -lSceNpManager
sceNpManagerIntGetParentalControlInfoA  ggj9Qm4XDrU  -lSceNpManager
sceNpManagerIntGetParentalControlInfoNB  X52vXnVvtpE  -lSceNpManager
sceNpManagerIntGetPlusMemberType  vrre3KW6OPg  -lSceNpManager
sceNpManagerIntGetPlusMemberTypeNB  XRFchqddEVU  -lSceNpManager
sceNpManagerIntGetServerError  iDlso2ZrQfA  -lSceNpManager
sceNpManagerIntGetSigninState  6miba-pcQt8  -lSceNpManager
sceNpManagerIntGetTicket  uVAfWmv+cc8  -lSceNpManager
sceNpManagerIntGetTicketNB  vfmUxlocdUY  -
sceNpManagerIntGetUserIdByAccountId  OZTedKNUeFU  -lSceNpManager
sceNpManagerIntGetUserIdByOnlineId  uSLgWz8ohak  -lSceNpManager
sceNpManagerIntGetUserList  PL10NiZ0XNA  -lSceNpManager
sceNpManagerIntGetUserNum  etZ84Rf3Urw  -lSceNpManager
sceNpManagerIntGetUserState  dCvPEYm3gHk  -
sceNpManagerIntGetVshToken  mKGqVK1SwFk  -lSceNpManager
sceNpManagerIntGetVshTokenNB  yrME3knbt8U  -
sceNpManagerIntIsServerMaintenanceError  koU-Duc1F-0  -lSceNpManager
sceNpManagerIntIsSubAccount  ossvuXednsc  -lSceNpManager
sceNpManagerIntIsTemporarySignout  atgHp5dQi5k  -lSceNpManager
sceNpManagerIntIsUnregisteredClientError  jwOjEhWD6E4  -lSceNpManager
sceNpManagerIntLoginAddJsonInfo  aU5QaUCW-Ik  -lSceNpManager
sceNpManagerIntLoginBind  bzf8a7LxtCQ  -lSceNpManager
sceNpManagerIntLoginCheckSignin  XRpM9tQecCU  -lSceNpManager
sceNpManagerIntLoginGet2svInfo  xAdGRA3ucDg  -lSceNpManager
sceNpManagerIntLoginGetAccessToken  -P0LG2EUFBE  -lSceNpManager
sceNpManagerIntLoginGetAccountId  dvkqP9KUMfk  -lSceNpManager
sceNpManagerIntLoginGetAuthorizationCode  Y+hLqeLseRk  -lSceNpManager
sceNpManagerIntLoginGetDeviceCodeInfo  EXeJ80p01gs  -lSceNpManager
sceNpManagerIntLoginGetEmail  yqsFy9yg2rU  -lSceNpManager
sceNpManagerIntLoginGetOnlineId  wXfHhmzUjK4  -lSceNpManager
sceNpManagerIntLoginGetUserId  yWMBHiRdEbk  -lSceNpManager
sceNpManagerIntLoginParseJsonUserInfo  uaCfG0TAPmg  -lSceNpManager
sceNpManagerIntLoginResetSsoToken  yHl0pPA3rPQ  -lSceNpManager
sceNpManagerIntLoginSetAccountInfo  hmVLIi3pQDE  -lSceNpManager
sceNpManagerIntLoginSetSsoToken  X-WHexCbxcI  -lSceNpManager
sceNpManagerIntLoginValidateCredential  qmZHHehEDog  -lSceNpManager
sceNpManagerIntLoginValidateKratosAuthCode  zXukItkUuko  -lSceNpManager
sceNpManagerIntLoginVerifyDeviceCode  ujtFwWJnv+E  -lSceNpManager
sceNpManagerIntPfAuth  d0IkWV+u25g  -lSceNpManager
sceNpManagerIntRemovePlusMemberTypeCallback  PafRf+sxnwA  -lSceNpManager
sceNpManagerIntRevalidatePassword  k4M1w5Xstck  -lSceNpManager
sceNpManagerIntSetTimeout  PZhz+vjp2CM  -lSceNpManager
sceNpManagerIntSignout  64D6V-ADQe0  -lSceNpManager
sceNpManagerIntTemporarySignout  wUT4cOK0bj0  -lSceNpManager
sceNpManagerIntUpdateVshToken  3FtD6y5Rk5Q  -lSceNpManager
sceNpManagerIntWebLoginRequired  6AcoqeEhs6E  -lSceNpManager
sceNpManagerPrxStartVsh  LGEIdgILQek  -lSceNpManager
sceNpManagerUtilConvertJidToNpId  iUjiTIiYnZk  -lSceNpManager
sceNpManagerUtilConvertNpIdToJid  hIGX-h1cgvA  -lSceNpManager
sceNpNotifyPlusFeature  Gaxrp3EWY-M  -lSceNpManager
sceNpPollAsync  uqcPJLWL08M  -lSceNpManager
sceNpPushInit  DkN+WBclFps  -lSceNpManager
sceNpPushIntBeginInactive  1S2urF24zNQ  -lSceNpManager
sceNpPushIntEndInactive  XyvQv2qjUng  -lSceNpManager
sceNpPushIntGetConnectionState  O-2TTjhWw10  -lSceNpManager
sceNpRegisterGamePresenceCallback  uFJpaKNBAj4  -lSceNpManager
sceNpRegisterGamePresenceCallbackA  KswxLxk4c1Y  -lSceNpManager
sceNpRegisterNpReachabilityStateCallback  hw5KNqAAels  -lSceNpManager
sceNpRegisterPlusEventCallback  GImICnh+boA  -lSceNpManager
sceNpRegisterStateCallback  VfRSmPmj8Q8  -lSceNpManager
sceNpRegisterStateCallbackA  qQJfO8HAiaY  -lSceNpManager
sceNpServiceClientInit  JHOtNtQ-jmw  -lSceNpManager
sceNpServiceClientTerm  Hhmu86aYI1E  -lSceNpManager
sceNpSetContentRestriction  A2CQ3kgSopQ  -lSceNpManager
sceNpSetGamePresenceOnlineA  C0gNCiRIi4U  -lSceNpManager
sceNpSetNpTitleId  Ec63y59l9tw  -lSceNpManager
sceNpSetTimeout  -QglDeRr8D8  -lSceNpManager
sceNpUnregisterNpReachabilityStateCallback  cRILAEvn+9M  -lSceNpManager
sceNpUnregisterPlusEventCallback  xViqJdDgKl0  -lSceNpManager
sceNpUnregisterStateCallback  mjjTXh+NHWY  -lSceNpManager
sceNpUnregisterStateCallbackA  M3wFXbYQtAA  -lSceNpManager
sceNpWaitAsync  jyi5p9XWUSs  -lSceNpManager
```

