# orbis/UserService.h

```c
#include <orbis/UserService.h>
```

## Fonctions avec prototype (UserService.h)

### sceUserServiceGetInitialUser

Donne l'identifiant de l'utilisateur principal.

- Header: `orbis/UserService.h` (line 13)
- Édition de liens: `-lSceUserService`
- NID: `CdWp0oHWGr0`

```c
int32_t sceUserServiceGetInitialUser(int32_t *);
```

**Paramètres**

1. `userId` (`int32_t *`): Sortie.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/_common/ootk/ootk_InputManager.cpp:31`

```cpp
        OrbisUserServiceInitializeParams param;
    	param.priority = ORBIS_KERNEL_PRIO_FIFO_LOWEST;
    	sceUserServiceInitialize(&param);
    	err = sceUserServiceGetInitialUser(&userId);

        if (err < ORBIS_OK) {
            throw Exception("Failed to get initial user, %d.", userId);
```

`samples/input/input/controller.cpp:27`

```cpp
    	OrbisUserServiceInitializeParams param;
    	param.priority = ORBIS_KERNEL_PRIO_FIFO_LOWEST;
    	sceUserServiceInitialize(&param);
    	sceUserServiceGetInitialUser(&this->userID);
    }
    else
    {
```

+ `samples/keyboard/keyboard/keyboard.cpp:40`, `samples/system/system/main.cpp:71`, `samples/trophies/trophies/main.cpp:33`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, 07bd286, 44bb474, 4250bf6

**Guides**: controller, lib-userservice, trophies, users-dialogs

### sceUserServiceGetUserName

Donne le nom d'un utilisateur.

- Header: `orbis/UserService.h` (line 14)
- Édition de liens: `-lSceUserService`
- NID: `1xxcMiGu2fo`

```c
int32_t sceUserServiceGetUserName(int32_t, char *, const size_t);
```

**Paramètres**

1. `userId` (`int32_t`): Utilisateur.
2. `name` (`char *`): Tampon de sortie.
3. `size` (`const size_t`): Taille du tampon.

**Retour**: `int32_t` : Négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/system/system/main.cpp:75`

```cpp

    (void)memset(username, 0, sizeof(username));

    if (sceUserServiceGetUserName(userID, username, sizeof(username) - 1) < 0)
    {
        DEBUGLOG << "Failed to get username!";
        return -1;
```


**Commits ayant modifié la déclaration**: b48ec8d, 07bd286, 4250bf6

**Guides**: lib-userservice, users-dialogs

### sceUserServiceInitialize

Initialise le service utilisateur.

- Header: `orbis/UserService.h` (line 15)
- Édition de liens: `-lSceUserService`
- NID: `j3YMu1MVNNo`

```c
int32_t sceUserServiceInitialize(void *);
```

**Paramètres**

1. `params` (`void *`): OrbisUserServiceInitializeParams (priorité) ou NULL.

**Retour**: `int32_t` : 0 en cas de succès ; l'exemple trophies tolère 0x80960003.

**Utilisation dans les exemples**

`samples/_common/ootk/ootk_InputManager.cpp:30`

```cpp
    if (userId < 0) {
        OrbisUserServiceInitializeParams param;
    	param.priority = ORBIS_KERNEL_PRIO_FIFO_LOWEST;
    	sceUserServiceInitialize(&param);
    	err = sceUserServiceGetInitialUser(&userId);

        if (err < ORBIS_OK) {
```

`samples/audio-wav/audio-wav/main.cpp:26`

```cpp
    int rc;
    OrbisUserServiceUserId userId = ORBIS_USER_SERVICE_USER_ID_SYSTEM;

    sceUserServiceInitialize(NULL);

    // Initialize audio output library
    rc = sceAudioOutInit();
```

+ `samples/input/input/controller.cpp:26`, `samples/keyboard/keyboard/keyboard.cpp:39`, `samples/system/system/main.cpp:70`, `samples/trophies/trophies/main.cpp:25`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, 07bd286, 44bb474, 4250bf6

**Guides**: audio, controller, lib-userservice, trophies, users-dialogs

### sceUserServiceGetLoginUserIdList

Liste les utilisateurs connectés (jusqu'à 4).

- Header: `orbis/UserService.h` (line 16)
- Édition de liens: `-lSceUserService`
- NID: `fPhymKNvK-A`

```c
int32_t sceUserServiceGetLoginUserIdList(OrbisUserServiceLoginUserIdList *);
```

**Paramètres**

1. `list` (`OrbisUserServiceLoginUserIdList *`): Sortie.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, 07bd286, 44bb474, 4250bf6

**Guides**: lib-userservice

### sceUserServiceGetForegroundUser

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/UserService.h` (line 17)
- Édition de liens: `-lSceUserService`
- NID: `eNb53LQJmIM`

```c
int32_t sceUserServiceGetForegroundUser(int32_t* user_id);
```

**Paramètres**

1. `user_id` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, 07bd286, 4250bf6

### sceUserServiceGetNpAccountId

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/UserService.h` (line 18)
- Édition de liens: `-lSceUserService`
- NID: `6dfDreosXGY`

```c
int32_t sceUserServiceGetNpAccountId(const OrbisUserServiceUserId, uint64_t *account_id);
```

**Paramètres**

1. `OrbisUserServiceUserId` (`const`)
2. `account_id` (`uint64_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, 4b58032, 1722288, 07bd286, 4250bf6

### sceUserServiceGetUserColor

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/UserService.h` (line 19)
- Édition de liens: `-lSceUserService`
- NID: `lUoqwTQu4Go`

```c
int32_t sceUserServiceGetUserColor(const OrbisUserServiceUserId, OrbisUserServiceUserColor *);
```

**Paramètres**

1. `OrbisUserServiceUserId` (`const`)
2. `non nommé` (`OrbisUserServiceUserColor *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, b158409, 07bd286, 4250bf6

### sceUserServiceGetRegisteredUserIdList

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/UserService.h` (line 20)
- Édition de liens: `-lSceUserService`
- NID: `5EiQCnL2G1Y`

```c
int32_t sceUserServiceGetRegisteredUserIdList(OrbisUserServiceRegisteredUserIdList *);
```

**Paramètres**

1. `non nommé` (`OrbisUserServiceRegisteredUserIdList *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, ea758f6, 07bd286, 4250bf6

### sceUserServiceGetEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/UserService.h` (line 21)
- Édition de liens: `-lSceUserService`
- NID: `yH17Q6NWtVg`

```c
int32_t sceUserServiceGetEvent(OrbisUserServiceEvent *event);
```

**Paramètres**

1. `event` (`OrbisUserServiceEvent *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, ea758f6, 07bd286, 4250bf6

### sceUserServiceTerminate

Libère le service utilisateur.

- Header: `orbis/UserService.h` (line 352)
- Édition de liens: `-lSceUserService`
- NID: `bwFjS+bX9mA`

```c
int32_t sceUserServiceTerminate();
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 96c2b5a, 07bd286, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (UserService.h)

```text
sceUserServiceDestroyUser  GC18r56Bp7Y  -lSceUserService
sceUserServiceGetAccessibilityKeyremapData  g6ojqW3c8Z4  -lSceUserService
sceUserServiceGetAccessibilityKeyremapEnable  xrtki9sUopg  -lSceUserService
sceUserServiceGetAccessibilityZoom  1zDEFUmBdoo  -lSceUserService
sceUserServiceGetAccountRemarks  7zu3F7ykVeo  -lSceUserService
sceUserServiceGetAgeVerified  oJzfZxZchX4  -lSceUserService
sceUserServiceGetAppearOfflineSetting  6r4hDyrRUGg  -lSceUserService
sceUserServiceGetAppSortOrder  PhXZbj4wVhE  -lSceUserService
sceUserServiceGetAutoLoginEnabled  nqDEnj7M0QE  -lSceUserService
sceUserServiceGetCreatedVersion  WGXOvoUwrOs  -lSceUserService
sceUserServiceGetCurrentUserGroupIndex  5G-MA1x5utw  -lSceUserService
sceUserServiceGetDefaultNewUserGroupName  1U5cFdTdso0  -lSceUserService
sceUserServiceGetDeletedUserInfo  NiTGNLkBc-Q  -lSceUserService
sceUserServiceGetDiscPlayerFlag  RdpmnHZ3Q9M  -lSceUserService
sceUserServiceGetEventCalendarType  zs60MvClEkc  -lSceUserService
sceUserServiceGetEventFilterTeamEvent  TwELPoqW8tA  -lSceUserService
sceUserServiceGetEventSortEvent  ygVuZ1Hb-nc  -lSceUserService
sceUserServiceGetEventSortTitle  aaC3005VtY4  -lSceUserService
sceUserServiceGetEventUiFlag  kUaJUV1b+PM  -lSceUserService
sceUserServiceGetEventVsh  3wTtZ3c2+0A  -lSceUserService
sceUserServiceGetFaceRecognitionDeleteCount  uRU0lQe+9xY  -lSceUserService
sceUserServiceGetFaceRecognitionRegisterCount  fbCC0yo2pVQ  -lSceUserService
sceUserServiceGetFileBrowserFilter  k-7kxXGr+r0  -lSceUserService
sceUserServiceGetFileBrowserSortContent  fCBpPJbELDk  -lSceUserService
sceUserServiceGetFileBrowserSortTitle  UYR9fcPXDUE  -lSceUserService
sceUserServiceGetFileSelectorFilter  FsOBy3JfbrM  -lSceUserService
sceUserServiceGetFileSelectorSortContent  IAB7wscPwio  -lSceUserService
sceUserServiceGetFileSelectorSortTitle  6Et3d4p1u8c  -lSceUserService
sceUserServiceGetFriendCustomListLastFocus  eMGF77hKF6U  -lSceUserService
sceUserServiceGetFriendFlag  wBGmrRTUC14  -lSceUserService
sceUserServiceGetGlsAccessTokenNiconicoLive  64PEUYPuK98  -lSceUserService
sceUserServiceGetGlsAccessTokenTwitch  8Y+aDvVGLiw  -lSceUserService
sceUserServiceGetGlsAccessTokenUstream  V7ZG7V+dd08  -lSceUserService
sceUserServiceGetGlsAnonymousUserId  QqZ1A3vukFM  -lSceUserService
sceUserServiceGetGlsBcTags  FP4TKrdRXXM  -lSceUserService
sceUserServiceGetGlsBcTitle  yX-TpbFAYxo  -lSceUserService
sceUserServiceGetGlsBroadcastChannel  Mm4+PSflHbM  -lSceUserService
sceUserServiceGetGlsBroadcastersComment  NpEYVDOyjRk  -lSceUserService
sceUserServiceGetGlsBroadcastersCommentColor  WvM21J1SI0U  -lSceUserService
sceUserServiceGetGlsBroadcastService  HxNRiCWfVFw  -lSceUserService
sceUserServiceGetGlsBroadcastUiLayout  6ZQ4kfhM37c  -lSceUserService
sceUserServiceGetGlsCamCrop  YmmFiEoegko  -lSceUserService
sceUserServiceGetGlsCameraBgFilter  Y5U66nk0bUc  -lSceUserService
sceUserServiceGetGlsCameraBrightness  LbQ-jU9jOsk  -lSceUserService
sceUserServiceGetGlsCameraChromaKeyLevel  91kOKRnkrhE  -lSceUserService
sceUserServiceGetGlsCameraContrast  1ppzHkQhiNs  -lSceUserService
sceUserServiceGetGlsCameraDepthLevel  jIe8ZED06XI  -lSceUserService
sceUserServiceGetGlsCameraEdgeLevel  0H51EFxR3mc  -lSceUserService
sceUserServiceGetGlsCameraEffect  rLEw4n5yI40  -lSceUserService
sceUserServiceGetGlsCameraEliminationLevel  +Prbx5iagl0  -lSceUserService
sceUserServiceGetGlsCameraPosition  F0wuEvioQd4  -lSceUserService
sceUserServiceGetGlsCameraReflection  GkcHilidQHk  -lSceUserService
sceUserServiceGetGlsCameraSize  zBLxX8JRMoo  -lSceUserService
sceUserServiceGetGlsCameraTransparency  O1nURsxyYmk  -lSceUserService
sceUserServiceGetGlsCommunityId  4TOEFdmFVcI  -lSceUserService
sceUserServiceGetGlsFloatingMessage  +29DSndZ9Oc  -lSceUserService
sceUserServiceGetGlsHintFlag  ki81gh1yZDM  -lSceUserService
sceUserServiceGetGlsInitSpectating  zR+J2PPJgSU  -lSceUserService
sceUserServiceGetGlsIsCameraHidden  8IqdtMmc5Uc  -lSceUserService
sceUserServiceGetGlsIsFacebookEnabled  f5lAVp0sFNo  -lSceUserService
sceUserServiceGetGlsIsMuteEnabled  W3neFYAvZss  -lSceUserService
sceUserServiceGetGlsIsRecDisabled  4IXuUaBxzEg  -lSceUserService
sceUserServiceGetGlsIsRecievedMessageHidden  hyW5w855fk4  -lSceUserService
sceUserServiceGetGlsIsTwitterEnabled  Xp9Px0V0tas  -lSceUserService
sceUserServiceGetGlsLanguageFilter  uMkqgm70thg  -lSceUserService
sceUserServiceGetGlsLfpsSortOrder  LyXzCtzleAQ  -lSceUserService
sceUserServiceGetGlsLiveQuality  CvwCMJtzp1I  -lSceUserService
sceUserServiceGetGlsLiveQuality2  Z+dzNaClq7w  -lSceUserService
sceUserServiceGetGlsLiveQuality3  X5On-7hVCs0  -lSceUserService
sceUserServiceGetGlsLiveQuality4  +qAE4tRMrXk  -lSceUserService
sceUserServiceGetGlsLiveQuality5  4ys00CRU6V8  -lSceUserService
sceUserServiceGetGlsMessageFilterLevel  75cwn1y2ffk  -lSceUserService
sceUserServiceGetGlsTtsFlags  +NVJMeISrM4  -lSceUserService
sceUserServiceGetGlsTtsPitch  eQrBbMmZ1Ss  -lSceUserService
sceUserServiceGetGlsTtsSpeed  BCDA6jn4HVY  -lSceUserService
sceUserServiceGetGlsTtsVolume  SBurFYk7M74  -lSceUserService
sceUserServiceGetHmuBrightness  YVzw4T1fnS4  -lSceUserService
sceUserServiceGetHmuZoom  O8ONJV3b8jg  -lSceUserService
sceUserServiceGetHoldAudioOutDevice  VjLkKY0CQew  -lSceUserService
sceUserServiceGetHomeDirectory  J-KEr4gUEvQ  -lSceUserService
sceUserServiceGetImeAutoCapitalEnabled  yLNm3n7fgpw  -lSceUserService
sceUserServiceGetImeInitFlag  gnViUj0ab8U  -lSceUserService
sceUserServiceGetImeInputType  zru8Zhuy1UY  -lSceUserService
sceUserServiceGetImeLastUnit  2-b8QbU+HNc  -lSceUserService
sceUserServiceGetImePointerMode  NNblpSGxrY8  -lSceUserService
sceUserServiceGetImePredictiveTextEnabled  YUhBM-ASEcA  -lSceUserService
sceUserServiceGetImeRunCount  IWEla-izyTs  -lSceUserService
sceUserServiceGetIPDLeft  PQlF4cjUz9U  -lSceUserService
sceUserServiceGetIPDRight  UDx67PTzB20  -lSceUserService
sceUserServiceGetIsFakePlus  IKk3EGj+xRI  -lSceUserService
sceUserServiceGetIsQuickSignup  MzVmbq2IVCo  -lSceUserService
sceUserServiceGetIsRemotePlayAllowed  Lgi5A4fQwHc  -lSceUserService
sceUserServiceGetJapaneseInputType  u-dCVE6fQAU  -lSceUserService
sceUserServiceGetKeyboardType  Ta52bXx5Tek  -lSceUserService
sceUserServiceGetKeyRepeatSpeed  XUT7ad-BUMc  -lSceUserService
sceUserServiceGetKeyRepeatStartingTime  iWpzXixD0UE  -lSceUserService
sceUserServiceGetKratosPrimaryUser  uAPBw-7641s  -lSceUserService
sceUserServiceGetLastLoginOrder  4nUbGGBcGco  -lSceUserService
sceUserServiceGetLightBarBaseBrightness  q+7UTGELzj4  -lSceUserService
sceUserServiceGetLoginFlag  QNk7qD4dlD4  -lSceUserService
sceUserServiceGetMicLevel  YfDgKz5SolU  -lSceUserService
sceUserServiceGetMouseHandType  sukPd-xBDjM  -lSceUserService
sceUserServiceGetMousePointerSpeed  Y5zgw69ndoE  -lSceUserService
sceUserServiceGetNotificationBehavior  3oqgIFPVkV8  -lSceUserService
sceUserServiceGetNotificationSettings  5iqtUryI-hI  -lSceUserService
sceUserServiceGetNpAccountUpgradeFlag  Veo1PbQZzG4  -lSceUserService
sceUserServiceGetNpAuthErrorFlag  nlOWAiRyxkA  -lSceUserService
sceUserServiceGetNpEnv  -YcNkLzNGmY  -lSceUserService
sceUserServiceGetNpLoginId  W5RgPUuv35Y  -lSceUserService
sceUserServiceGetNpOfflineAccountAdult  auc64RJAcus  -lSceUserService
sceUserServiceGetNpOfflineAccountId  fEy0EW0AR18  -lSceUserService
sceUserServiceGetNpSubAccount  wCGnkXhpRL4  -lSceUserService
sceUserServiceGetPadSpeakerVolume  zNvCnHpkPmM  -lSceUserService
sceUserServiceGetParentalBdAge  lXKtAHMrwig  -lSceUserService
sceUserServiceGetParentalBrowser  t04S4aC0LCM  -lSceUserService
sceUserServiceGetParentalDvd  5vtFYXFJ7OU  -lSceUserService
sceUserServiceGetParentalDvdRegion  d9DOmIk9-y4  -lSceUserService
sceUserServiceGetParentalGame  OdiXSuoIK7c  -lSceUserService
sceUserServiceGetParentalMorpheus  yXvfR+AcgaY  -lSceUserService
sceUserServiceGetPartyMuteList  UeIv6aNXlOw  -lSceUserService
sceUserServiceGetPartyMuteListA  aq1jwlgyOV4  -lSceUserService
sceUserServiceGetPartySettingFlags  yARnQeWzhdM  -lSceUserService
sceUserServiceGetPasscode  X5rJZNDZ2Ss  -lSceUserService
sceUserServiceGetPlayTogetherFlags  yAWUqugjPvE  -lSceUserService
sceUserServiceGetPsnPasswordForDebug  VSQR9qYpaCM  -lSceUserService
sceUserServiceGetRegisteredHomeUserIdList  OVdVBcejvmQ  -lSceUserService
sceUserServiceGetSaveDataAutoUpload  UxrSdH6jA3E  -lSceUserService
sceUserServiceGetSaveDataSort  pVsEKLk5bIA  -lSceUserService
sceUserServiceGetSaveDataTutorialFlag  88+nqBN-SQM  -lSceUserService
sceUserServiceGetSecureHomeDirectory  xzQVBcKYoI8  -lSceUserService
sceUserServiceGetShareButtonAssign  zsJcWtE81Rk  -lSceUserService
sceUserServiceGetShareDailymotionAccessToken  NjhK36GfEGQ  -lSceUserService
sceUserServiceGetShareDailymotionRefreshToken  t-I2Lbj8a+0  -lSceUserService
sceUserServiceGetSharePlayFlags  lrPF-kNBPro  -lSceUserService
sceUserServiceGetSharePlayFramerateHost  eC88db1i-f8  -lSceUserService
sceUserServiceGetSharePlayResolutionHost  ttiSviAPLXI  -lSceUserService
sceUserServiceGetShareStatus  YnXM2saZkl4  -lSceUserService
sceUserServiceGetShareStatus2  wMtSHLNAVj0  -lSceUserService
sceUserServiceGetSystemLoggerHashedAccountId  8no2rlDjl7o  -lSceUserService
sceUserServiceGetSystemLoggerHashedAccountIdClockType  vW2qWKYmlvw  -lSceUserService
sceUserServiceGetSystemLoggerHashedAccountIdParam  Zr4h+Bbx0do  -lSceUserService
sceUserServiceGetSystemLoggerHashedAccountIdTtl  cf9BIMy4muY  -lSceUserService
sceUserServiceGetTeamShowAboutTeam  AGDKupLjTZM  -lSceUserService
sceUserServiceGetThemeBgImageDimmer  EZJecX+WvJc  -lSceUserService
sceUserServiceGetThemeBgImageWaveColor  POVfvCDcVUw  -lSceUserService
sceUserServiceGetThemeBgImageZoom  qI2HG1pV+OA  -lSceUserService
sceUserServiceGetThemeEntitlementId  x6m8P9DBPSc  -lSceUserService
sceUserServiceGetThemeHomeShareOwner  K8Nh6fhmYkc  -lSceUserService
sceUserServiceGetThemeTextShadow  EgEPXDie5XQ  -lSceUserService
sceUserServiceGetThemeWaveColor  WaHZGp0Vn2k  -lSceUserService
sceUserServiceGetTopMenuLimitItem  IxCpDYsiTX0  -lSceUserService
sceUserServiceGetTopMenuNotificationFlag  SykFcJEGvz4  -lSceUserService
sceUserServiceGetTopMenuTutorialFlag  MG+ObGDYePw  -lSceUserService
sceUserServiceGetTraditionalChineseInputType  oXVAQutr3Ns  -lSceUserService
sceUserServiceGetUserGroupName  1+nxJ4awLH8  -lSceUserService
sceUserServiceGetUserGroupNameList  ga2z3AAn8XI  -lSceUserService
sceUserServiceGetUserGroupNum  xzdhJrL3Hns  -lSceUserService
sceUserServiceGetUserStatus  RJX7T4sjNgI  -lSceUserService
sceUserServiceGetVibrationEnabled  O0mtfoE5Cek  -lSceUserService
sceUserServiceGetVoiceRecognitionTutorialState  -jRGLt2Dbe4  -lSceUserService
sceUserServiceGetVolumeForController  ld396XJQPgM  -lSceUserService
sceUserServiceGetVolumeForGenericUSB  TEsQ0HWJ8R4  -lSceUserService
sceUserServiceGetVolumeForMorpheusSidetone  r2QuHIT8u9I  -lSceUserService
sceUserServiceGetVolumeForSidetone  3UZADLBXpiA  -lSceUserService
sceUserServiceInitialize2  az-0R6eviZ0  -lSceUserService
sceUserServiceIsGuestUser  FnWkLNOmJXw  -lSceUserService
sceUserServiceIsKratosPrimaryUser  mNnB2PWMSgw  -lSceUserService
sceUserServiceIsKratosUser  pZL154KvMjU  -lSceUserService
sceUserServiceIsLoggedIn  MZxH8029+Wg  -lSceUserService
sceUserServiceIsLoggedInWithoutLock  hTdcWcUUcrk  -lSceUserService
sceUserServiceIsSharePlayClientUser  -7XgCmEwKrs  -lSceUserService
sceUserServiceIsUserStorageAccountBound  TLrDgrPYTDo  -lSceUserService
sceUserServiceLogin  uvVR70ZxFrQ  -lSceUserService
sceUserServiceLogout  3T9y5xDcfOk  -lSceUserService
sceUserServiceRegisterEventCallback  wuI7c7UNk0A  -lSceUserService
sceUserServiceSetAccessibilityKeyremapData  SfGVfyEN8iw  -lSceUserService
sceUserServiceSetAccessibilityKeyremapEnable  ZP0ti1CRxNA  -lSceUserService
sceUserServiceSetAccessibilityZoom  HKu68cVzctg  -lSceUserService
sceUserServiceSetAccountRemarks  vC-uSETCFUY  -lSceUserService
sceUserServiceSetAgeVerified  gBLMGhB6B9E  -lSceUserService
sceUserServiceSetAppearOfflineSetting  7IiUdURpH0k  -lSceUserService
sceUserServiceSetAppSortOrder  b5-tnLcyUQE  -lSceUserService
sceUserServiceSetAutoLoginEnabled  u-E+6d9PiP8  -lSceUserService
sceUserServiceSetCreatedVersion  feqktbQD1eo  -lSceUserService
sceUserServiceSetDiscPlayerFlag  m8VtSd5I5og  -lSceUserService
sceUserServiceSetEventCalendarType  wV3jlvsT5jA  -lSceUserService
sceUserServiceSetEventFilterTeamEvent  rez819wV7AU  -lSceUserService
sceUserServiceSetEventSortEvent  uhwssTtt3yo  -lSceUserService
sceUserServiceSetEventSortTitle  XEgdhGfqRpI  -lSceUserService
sceUserServiceSetEventUiFlag  Ty9wanVDC9k  -lSceUserService
sceUserServiceSetFaceRecognitionDeleteCount  snOzH0NQyO0  -lSceUserService
sceUserServiceSetFaceRecognitionRegisterCount  jiMNYgxzT-4  -lSceUserService
sceUserServiceSetFileBrowserFilter  M9noOXMhlGo  -lSceUserService
sceUserServiceSetFileBrowserSortContent  Xy4rq8gpYHU  -lSceUserService
sceUserServiceSetFileBrowserSortTitle  wN5zRLw4J6A  -lSceUserService
sceUserServiceSetFileSelectorFilter  hP2q9Eb5hf0  -lSceUserService
sceUserServiceSetFileSelectorSortContent  Fl52JeSLPyw  -lSceUserService
sceUserServiceSetFileSelectorSortTitle  Llv693Nx+nU  -lSceUserService
sceUserServiceSetForegroundUser  MgBIXUkGtpE  -lSceUserService
sceUserServiceSetFriendCustomListLastFocus  fK4AIM0knFQ  -lSceUserService
sceUserServiceSetFriendFlag  5cK+UC54Oz4  -lSceUserService
sceUserServiceSetGlsAccessTokenNiconicoLive  VEUKQumI5B8  -lSceUserService
sceUserServiceSetGlsAccessTokenTwitch  0D2xtHQYxII  -lSceUserService
sceUserServiceSetGlsAccessTokenUstream  vdBd3PMBFp4  -lSceUserService
sceUserServiceSetGlsAnonymousUserId  TerdSx+FXrc  -lSceUserService
sceUserServiceSetGlsBcTags  UdZhN1nVYfw  -lSceUserService
sceUserServiceSetGlsBcTitle  hJ5gj+Pv3-M  -lSceUserService
sceUserServiceSetGlsBroadcastChannel  OALd6SmF220  -lSceUserService
sceUserServiceSetGlsBroadcastersComment  ZopdvNlYFHc  -lSceUserService
sceUserServiceSetGlsBroadcastersCommentColor  f5DDIXCTxww  -lSceUserService
sceUserServiceSetGlsBroadcastService  LIBEeNNfeQo  -lSceUserService
sceUserServiceSetGlsBroadcastUiLayout  RdAvEmks-ZE  -lSceUserService
sceUserServiceSetGlsCamCrop  HYMgE5B62QY  -lSceUserService
sceUserServiceSetGlsCameraBgFilter  N-xzO5-livc  -lSceUserService
sceUserServiceSetGlsCameraBrightness  GxqMYA60BII  -lSceUserService
sceUserServiceSetGlsCameraChromaKeyLevel  Di05lHWmCLU  -lSceUserService
sceUserServiceSetGlsCameraContrast  gGbu3TZiXeU  -lSceUserService
sceUserServiceSetGlsCameraDepthLevel  8PXQIdRsZIE  -lSceUserService
sceUserServiceSetGlsCameraEdgeLevel  56bliV+tc0Y  -lSceUserService
sceUserServiceSetGlsCameraEffect  ghjrbwjC0VE  -lSceUserService
sceUserServiceSetGlsCameraEliminationLevel  YnBnZpr3UJg  -lSceUserService
sceUserServiceSetGlsCameraPosition  wWZzH-BwWuA  -lSceUserService
sceUserServiceSetGlsCameraReflection  pnHR-aj9edo  -lSceUserService
sceUserServiceSetGlsCameraSize  rriXMS0a7BM  -lSceUserService
sceUserServiceSetGlsCameraTransparency  0e0wzFADy0I  -lSceUserService
sceUserServiceSetGlsCommunityId  wQDizdO49CA  -lSceUserService
sceUserServiceSetGlsFloatingMessage  t1oU0+93b+s  -lSceUserService
sceUserServiceSetGlsHintFlag  bdJdX2bKo2E  -lSceUserService
sceUserServiceSetGlsInitSpectating  vRgpAhKJJ+M  -lSceUserService
sceUserServiceSetGlsIsCameraHidden  EjxE+-VvuJ4  -lSceUserService
sceUserServiceSetGlsIsFacebookEnabled  HfQTiMSCHJk  -lSceUserService
sceUserServiceSetGlsIsMuteEnabled  63t6w0MgG8I  -lSceUserService
sceUserServiceSetGlsIsRecDisabled  6oZ3DZGzjIE  -lSceUserService
sceUserServiceSetGlsIsRecievedMessageHidden  AmJ3FJxT7r8  -lSceUserService
sceUserServiceSetGlsIsTwitterEnabled  lsdxBeRnEes  -lSceUserService
sceUserServiceSetGlsLanguageFilter  wgVAwa31l0E  -lSceUserService
sceUserServiceSetGlsLfpsSortOrder  rDkflpHzrRE  -lSceUserService
sceUserServiceSetGlsLiveQuality  qT8-eJKe+rI  -lSceUserService
sceUserServiceSetGlsLiveQuality2  hQ72M-YRb8g  -lSceUserService
sceUserServiceSetGlsLiveQuality3  ZWAUCzgSQ2Q  -lSceUserService
sceUserServiceSetGlsLiveQuality4  HwFpasG4+kM  -lSceUserService
sceUserServiceSetGlsLiveQuality5  Ov8hs+c1GNY  -lSceUserService
sceUserServiceSetGlsMessageFilterLevel  fm7XpsO++lk  -lSceUserService
sceUserServiceSetGlsTtsFlags  Lge4s3h8BFA  -lSceUserService
sceUserServiceSetGlsTtsPitch  NB9-D-o3hN0  -lSceUserService
sceUserServiceSetGlsTtsSpeed  2EWfAroUQE4  -lSceUserService
sceUserServiceSetGlsTtsVolume  QzeIQXyavtU  -lSceUserService
sceUserServiceSetHmuBrightness  WU5s+cPzO8Y  -lSceUserService
sceUserServiceSetHmuZoom  gQh8NaCbRqo  -lSceUserService
sceUserServiceSetHoldAudioOutDevice  7pif5RySi+s  -lSceUserService
sceUserServiceSetImeAutoCapitalEnabled  8TGeI5PAabg  -lSceUserService
sceUserServiceSetImeInitFlag  3fcBoTACkWY  -lSceUserService
sceUserServiceSetImeInputType  Ghu0khDguq8  -lSceUserService
sceUserServiceSetImeLastUnit  hjlUn9UCgXg  -lSceUserService
sceUserServiceSetImePointerMode  19uCF96mfos  -lSceUserService
sceUserServiceSetImePredictiveTextEnabled  NiwMhCbg764  -lSceUserService
sceUserServiceSetImeRunCount  AZFXXpZJEPI  -lSceUserService
sceUserServiceSetIPDLeft  Izy+4XmTBB8  -lSceUserService
sceUserServiceSetIPDRight  z-lbCrpteB4  -lSceUserService
sceUserServiceSetIsFakePlus  7SE4sjhlOCI  -lSceUserService
sceUserServiceSetIsQuickSignup  nNn8Gnn+E6Y  -lSceUserService
sceUserServiceSetIsRemotePlayAllowed  AQ680L4Sr74  -lSceUserService
sceUserServiceSetJapaneseInputType  lAR1nkEoMBo  -lSceUserService
sceUserServiceSetKeyboardType  dCdhOJIOtR4  -lSceUserService
sceUserServiceSetKeyRepeatSpeed  zs4i9SEHy0g  -lSceUserService
sceUserServiceSetKeyRepeatStartingTime  FfXgMSmZLfk  -lSceUserService
sceUserServiceSetLightBarBaseBrightness  dlBQfiDOklQ  -lSceUserService
sceUserServiceSetLoginFlag  Zdd5gybtsi0  -lSceUserService
sceUserServiceSetMicLevel  c9U2pk4Ao9w  -lSceUserService
sceUserServiceSetMouseHandType  lg2I8bETiZo  -lSceUserService
sceUserServiceSetMousePointerSpeed  omf6BE2-FPo  -lSceUserService
sceUserServiceSetNotificationBehavior  uisYUWMn-+U  -lSceUserService
sceUserServiceSetNotificationSettings  X9Jgur0QtLE  -lSceUserService
sceUserServiceSetNpAccountUpgradeFlag  SkE5SnCFjQk  -lSceUserService
sceUserServiceSetNpAuthErrorFlag  om4jx+pJlQo  -lSceUserService
sceUserServiceSetNpEnv  JifncjTlXV8  -lSceUserService
sceUserServiceSetNpLoginId  Zgq19lM+u2U  -lSceUserService
sceUserServiceSetNpOfflineAccountAdult  j6FgkXhxp1Y  -lSceUserService
sceUserServiceSetNpSubAccount  ng4XlNFMiCo  -lSceUserService
sceUserServiceSetPadSpeakerVolume  41kc2YhzZoU  -lSceUserService
sceUserServiceSetParentalBdAge  KJw6rahYNdQ  -lSceUserService
sceUserServiceSetParentalBrowser  6jPYBCGQgiQ  -lSceUserService
sceUserServiceSetParentalDvd  UT8+lb5fypc  -lSceUserService
sceUserServiceSetParentalDvdRegion  NJpUvo+rezg  -lSceUserService
sceUserServiceSetParentalGame  gRI+BnPA6UI  -lSceUserService
sceUserServiceSetParentalMorpheus  mmFgyjXMQBs  -lSceUserService
sceUserServiceSetPartyMuteList  ZsyQjvVFHnk  -lSceUserService
sceUserServiceSetPartyMuteListA  97ZkWubtMk0  -lSceUserService
sceUserServiceSetPartySettingFlags  IiwhRynrDnQ  -lSceUserService
sceUserServiceSetPasscode  7LCq4lSlmw4  -lSceUserService
sceUserServiceSetPlayTogetherFlags  pmW5v9hORos  -lSceUserService
sceUserServiceSetPsnPasswordForDebug  nCfhbtuZbk8  -lSceUserService
sceUserServiceSetSaveDataAutoUpload  ksUJCL0Hq20  -lSceUserService
sceUserServiceSetSaveDataSort  pfz4rzKJc6g  -lSceUserService
sceUserServiceSetSaveDataTutorialFlag  zq45SROKj9Q  -lSceUserService
sceUserServiceSetShareButtonAssign  bFzA3t6muvU  -lSceUserService
sceUserServiceSetShareDailymotionAccessToken  B-WW6mNtp2s  -lSceUserService
sceUserServiceSetShareDailymotionRefreshToken  OANH5P9lV4I  -lSceUserService
sceUserServiceSetSharePlayFlags  CMl8mUJvSf8  -lSceUserService
sceUserServiceSetSharePlayFramerateHost  rB70KuquYxs  -lSceUserService
sceUserServiceSetSharePlayResolutionHost  BhRxR+R0NFA  -lSceUserService
sceUserServiceSetShareStatus  EYvRF1VUpUU  -lSceUserService
sceUserServiceSetShareStatus2  II+V6wXKS-E  -lSceUserService
sceUserServiceSetSystemLoggerHashedAccountId  5jL7UM+AdbQ  -lSceUserService
sceUserServiceSetSystemLoggerHashedAccountIdClockType  tNZY3tIIo0M  -lSceUserService
sceUserServiceSetSystemLoggerHashedAccountIdParam  U07X36vgbA0  -lSceUserService
sceUserServiceSetSystemLoggerHashedAccountIdTtl  qSgs-wwrlLU  -lSceUserService
sceUserServiceSetTeamShowAboutTeam  b6+TytWccPE  -lSceUserService
sceUserServiceSetThemeBgImageDimmer  JZ5NzN-TGIQ  -lSceUserService
sceUserServiceSetThemeBgImageWaveColor  N4qrFLcXLpY  -lSceUserService
sceUserServiceSetThemeBgImageZoom  a41mGTpWvY4  -lSceUserService
sceUserServiceSetThemeEntitlementId  ALyjUuyowuI  -lSceUserService
sceUserServiceSetThemeHomeShareOwner  jhy6fa5a4k4  -lSceUserService
sceUserServiceSetThemeTextShadow  HkuBuYhYaPg  -lSceUserService
sceUserServiceSetThemeWaveColor  PKHZK960qZE  -lSceUserService
sceUserServiceSetTopMenuLimitItem  f7VSHQHB6Ys  -lSceUserService
sceUserServiceSetTopMenuNotificationFlag  Tib8zgDd+V0  -lSceUserService
sceUserServiceSetTopMenuTutorialFlag  8Q71i3u9lN0  -lSceUserService
sceUserServiceSetTraditionalChineseInputType  ZfUouUx2h8w  -lSceUserService
sceUserServiceSetUserGroupIndex  IcM2f5EoRRA  -lSceUserService
sceUserServiceSetUserGroupName  QfYasZZPvoQ  -lSceUserService
sceUserServiceSetUserName  Jqu2XFr5UvA  -lSceUserService
sceUserServiceSetUserStatus  cBgv9pnmunI  -lSceUserService
sceUserServiceSetVibrationEnabled  CokWh8qGANk  -lSceUserService
sceUserServiceSetVoiceRecognitionTutorialState  1JNYgwRcANI  -lSceUserService
sceUserServiceSetVolumeForController  4nEjiZH1LKM  -lSceUserService
sceUserServiceSetVolumeForGenericUSB  bkQ7aNx62Qg  -lSceUserService
sceUserServiceSetVolumeForMorpheusSidetone  7EnjUtnAN+o  -lSceUserService
sceUserServiceSetVolumeForSidetone  WQ-l-i2gJko  -lSceUserService
sceUserServiceUnregisterEventCallback  spW--yoLQ9o  -lSceUserService
```

