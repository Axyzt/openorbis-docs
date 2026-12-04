# orbis/VideoOut.h

```c
#include <orbis/VideoOut.h>
```

## Fonctions avec prototype (VideoOut.h)

### sceVideoOutOpen

Ouvre la sortie vidéo.

- Header: `orbis/VideoOut.h` (line 14)
- Édition de liens: `-lSceVideoOut`
- NID: `Up36PTk687E`

```c
int32_t sceVideoOutOpen(OrbisUserServiceUserId, int32_t, int32_t, const void *);
```

**Paramètres**

1. `userId` (`OrbisUserServiceUserId`): ORBIS_VIDEO_USER_MAIN (0xFF).
2. `busType` (`int32_t`): ORBIS_VIDEO_OUT_BUS_MAIN (0).
3. `index` (`int32_t`): 0.
4. `param` (`const void *`): NULL / 0.

**Retour**: `int32_t` : Handle, négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:24`

```cpp
{
	int rc;
	
	this->video = sceVideoOutOpen(ORBIS_VIDEO_USER_MAIN, ORBIS_VIDEO_OUT_BUS_MAIN, 0, 0);
	this->videoMem = NULL;

	if (this->video < 0)
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout, video-2d

### sceVideoOutClose

Ferme la sortie vidéo.

- Header: `orbis/VideoOut.h` (line 15)
- Édition de liens: `-lSceVideoOut`
- NID: `uquVH4-Du78`

```c
int32_t sceVideoOutClose(int32_t);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout

### sceVideoOutRegisterBuffers

Enregistre les framebuffers auprès de la sortie vidéo.

- Header: `orbis/VideoOut.h` (line 17)
- Édition de liens: `-lSceVideoOut`
- NID: `w3BY+tAEiQY`

```c
int32_t sceVideoOutRegisterBuffers(int32_t, int32_t, void * const *, int32_t, const OrbisVideoOutBufferAttribute *);
```

Commentaire du header: need to port sceVideoOutBufferAttribute (last arg)

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `startIndex` (`int32_t`): Premier index.
3. `addresses` (`void * const *`): Tableau d'adresses.
4. `count` (`int32_t`): Nombre.
5. `attribute` (`const OrbisVideoOutBufferAttribute *`): Description.

**Retour**: `int32_t` : 0 en cas de succès dans l'exemple.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:99`

```cpp
	sceVideoOutSetBufferAttribute(&this->attr, 0x80000000, 1, 0, this->width, this->height, this->width);
	
	// Register the buffers to the video handle
	return (sceVideoOutRegisterBuffers(this->video, 0, (void **)this->frameBuffers, num, &this->attr) == 0);
}

char *Scene2D::allocateDisplayMem(size_t size)
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout, video-2d

### sceVideoOutUnregisterBuffers

Retire des framebuffers.

- Header: `orbis/VideoOut.h` (line 18)
- Édition de liens: `-lSceVideoOut`
- NID: `N5KDtkIjjJ4`

```c
int32_t sceVideoOutUnregisterBuffers(int32_t, int);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `index` (`int`): Index.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout

### sceVideoOutSubmitFlip

Demande l'affichage d'un framebuffer.

- Header: `orbis/VideoOut.h` (line 19)
- Édition de liens: `-lSceVideoOut`
- NID: `U46NwOiJpys`

```c
int32_t sceVideoOutSubmitFlip(int32_t, int32_t, uint32_t, int64_t);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `bufferIndex` (`int32_t`): Tampon à afficher.
3. `flipMode` (`uint32_t`): ORBIS_VIDEO_OUT_FLIP_VSYNC.
4. `flipArg` (`int64_t`): Valeur relue dans l'état du flip (numéro d'image).

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:168`

```cpp

void Scene2D::SubmitFlip(int frameID)
{
	sceVideoOutSubmitFlip(this->video, this->activeFrameBufferIdx, ORBIS_VIDEO_OUT_FLIP_VSYNC, frameID);
}

void Scene2D::FrameWait(int frameID)
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout, video-2d

### sceVideoOutSetBufferAttribute

Remplit la structure décrivant les framebuffers.

- Header: `orbis/VideoOut.h` (line 20)
- Édition de liens: `-lSceVideoOut`
- NID: `i6-sR91Wt-4`

```c
void sceVideoOutSetBufferAttribute(void *, uint32_t, uint32_t, uint32_t, uint32_t, uint32_t, uint32_t);
```

**Paramètres**

1. `attribute` (`void *`): Sortie.
2. `pixelFormat` (`uint32_t`): Format de pixel.
3. `tilingMode` (`uint32_t`): 1 dans Scene2D (linéaire).
4. `aspectRatio` (`uint32_t`): 0.
5. `width` (`uint32_t`): Largeur.
6. `height` (`uint32_t`): Hauteur.
7. `pitch` (`uint32_t`): Pixels par ligne.

**Retour**: `void`

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:96`

```cpp
		this->frameBuffers[i] = this->allocateDisplayMem(frameBufferSize);

	// Set SRGB pixel format
	sceVideoOutSetBufferAttribute(&this->attr, 0x80000000, 1, 0, this->width, this->height, this->width);
	
	// Register the buffers to the video handle
	return (sceVideoOutRegisterBuffers(this->video, 0, (void **)this->frameBuffers, num, &this->attr) == 0);
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout, video-2d

### sceVideoOutSetFlipRate

Règle la cadence des flips (0 : chaque rafraîchissement).

- Header: `orbis/VideoOut.h` (line 21)
- Édition de liens: `-lSceVideoOut`
- NID: `CBiu4mCE1DA`

```c
int32_t sceVideoOutSetFlipRate(int32_t handle, int32_t fliprate);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `fliprate` (`int32_t`): Cadence.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:71`

```cpp
		return false;
	}
	
	sceVideoOutSetFlipRate(this->video, 0);
	return true;
}
```


**Commits ayant modifié la déclaration**: b48ec8d, 40497d0, 4250bf6

**Guides**: lib-videoout

### sceVideoOutAddFlipEvent

Fait signaler les flips dans une file d'événements.

- Header: `orbis/VideoOut.h` (line 22)
- Édition de liens: `-lSceVideoOut`
- NID: `HXzjK9yI30k`

```c
int32_t sceVideoOutAddFlipEvent(OrbisKernelEqueue, int32_t, void *);
```

**Paramètres**

1. `eq` (`OrbisKernelEqueue`): File.
2. `handle` (`int32_t`): Handle vidéo.
3. `userData` (`void *`): Donnée utilisateur.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:82`

```cpp
	if(rc < 0)
		return false;
		
	sceVideoOutAddFlipEvent(flipQueue, this->video, 0);
	return true;
}
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout, video-2d

### sceVideoOutGetFlipStatus

Lit l'état des flips, dont flipArg du dernier affiché.

- Header: `orbis/VideoOut.h` (line 23)
- Édition de liens: `-lSceVideoOut`
- NID: `SbU3dwp80lQ`

```c
int32_t sceVideoOutGetFlipStatus(int32_t, OrbisVideoOutFlipStatus *);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `status` (`OrbisVideoOutFlipStatus *`): Sortie.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:185`

```cpp
		OrbisVideoOutFlipStatus flipStatus;
		
		// Get the flip status and check the arg for the given frame ID
		sceVideoOutGetFlipStatus(video, &flipStatus);
		
		if(flipStatus.flipArg == frameID)
			break;
```


**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

**Guides**: lib-videoout

### sceVideoOutIsFlipPending

Indique si des flips sont en attente.

- Header: `orbis/VideoOut.h` (line 24)
- Édition de liens: `-lSceVideoOut`
- NID: `zgXifHT9ErY`

```c
int32_t sceVideoOutIsFlipPending(int32_t);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 44bb474, 4250bf6

**Guides**: lib-videoout

### sceVideoOutGetResolutionStatus

Lit la résolution et la fréquence actives.

- Header: `orbis/VideoOut.h` (line 25)
- Édition de liens: `-lSceVideoOut`
- NID: `6kPnj51T62Y`

```c
int32_t sceVideoOutGetResolutionStatus(int32_t, OrbisVideoOutResolutionStatus *status);
```

**Paramètres**

1. `handle` (`int32_t`): Handle.
2. `status` (`OrbisVideoOutResolutionStatus *`): Sortie.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 44bb474, 4250bf6

**Guides**: lib-videoout

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (VideoOut.h)

```text
sceVideoOutAddBuffer  4iy9hG9Du1s  -lSceVideoOut
sceVideoOutAddBuffer4k2kPrivilege  twrSaoZ9cJs  -lSceVideoOut
sceVideoOutAddBufferYccPrivilege  D3s8DoEnuR4  -lSceVideoOut
sceVideoOutAddDisplayPositionEvent  Cxb2w82t7lw  -lSceVideoOut
sceVideoOutAddDriver  HtwSd4H2Tws  -lSceVideoOut
sceVideoOutAddPreVblankStartEvent  keipklF0pMY  -lSceVideoOut
sceVideoOutAddS3dHmdPrivilege  iT+aFczA7ak  -lSceVideoOut
sceVideoOutAddSetModeEvent  AjtlFa2HRws  -lSceVideoOut
sceVideoOutAddStereoBuffer  Ax1Qs3Cm95Q  -lSceVideoOut
sceVideoOutAddVblankEvent  Xru92wHJRmg  -lSceVideoOut
sceVideoOutAdjustColor_  pv9CI5VC+R0  -lSceVideoOut
sceVideoOutColorSettingsSetGamma_  DYhhWbJSeRg  -lSceVideoOut
sceVideoOutConfigureOptionsInitialize_  ktP9j1fN-zE  -lSceVideoOut
sceVideoOutConfigureOutputMode_  N1bEoJ4SRw4  -lSceVideoOut
sceVideoOutConfigureOutputModeEx_  lQh55Q8DUAg  -lSceVideoOut
sceVideoOutConfigureOutputModeExSubmitDoneUnsafe_  -gYpMonpw2M  -lSceVideoOut
sceVideoOutControlHdcpEncryption  M-JkRj7X+No  -lSceVideoOut
sceVideoOutCursorDisable  fEPEwROdCwM  -lSceVideoOut
sceVideoOutCursorEnable  UPZWCH8qTM4  -lSceVideoOut
sceVideoOutCursorIsUpdatePending  HibOtezzT6M  -lSceVideoOut
sceVideoOutCursorSet2xMagnify  Se-Zs6koGzk  -lSceVideoOut
sceVideoOutCursorSetHotSpot  jr52f45OlWg  -lSceVideoOut
sceVideoOutCursorSetImageAddress  u-9bhWQApq8  -lSceVideoOut
sceVideoOutCursorSetPosition  N17AK88NdD0  -lSceVideoOut
sceVideoOutCursorSetPositionStereo  735GfVO9v2s  -lSceVideoOut
sceVideoOutCurveSamplePointsCalc_  kazBRXPqR7c  -lSceVideoOut
sceVideoOutDeleteDisplayPositionEvent  gbJ8QxXOR6g  -lSceVideoOut
sceVideoOutDeleteDriver  KA515kD5rAY  -lSceVideoOut
sceVideoOutDeleteFlipEvent  -Ozn0F1AFRg  -lSceVideoOut
sceVideoOutDeletePreVblankStartEvent  elWQ9vERF-Q  -lSceVideoOut
sceVideoOutDeleteSetModeEvent  fXCSkDTpJFg  -lSceVideoOut
sceVideoOutDeleteVblankEvent  oNOQn3knW6s  -lSceVideoOut
sceVideoOutDriverAddEvent  oeNtdmvV4II  -lSceVideoOut
sceVideoOutDriverDecrementBufferLabel  0jGJbNTpSV4  -lSceVideoOut
sceVideoOutDriverDeleteEvent  lOR+Nos+Je8  -lSceVideoOut
sceVideoOutDriverGetBufferLabelAddress  NGyEl5aT4fc  -lSceVideoOut
sceVideoOutDriverGetEopHandle  P1bIHoga4jE  -lSceVideoOut
sceVideoOutDriverGetFinishedEopHandle  G6peSSDP4iA  -lSceVideoOut
sceVideoOutDriverGetLatestEopHandle  GL8+3RHW5vk  -lSceVideoOut
sceVideoOutDriverIncrementBufferLabel  Ztx4b2LhRDk  -lSceVideoOut
sceVideoOutDriverResetBufferLabel  soAIjspgdt8  -lSceVideoOut
sceVideoOutDriverTriggerEvent  OHnnkrUcShM  -lSceVideoOut
sceVideoOutGetBufferInformation  5V8YGx9g0UA  -lSceVideoOut
sceVideoOutGetBufferLabelAddress  OcQybQejHEY  -lSceVideoOut
sceVideoOutGetCoredumpOutputMode  IZw2TINic+0  -lSceVideoOut
sceVideoOutGetCurrentOutputMode_  W0iQAbGaTBg  -lSceVideoOut
sceVideoOutGetDeviceCapabilityInfo_  kGVLc3htQE8  -lSceVideoOut
sceVideoOutGetDeviceInfoEx_  k6JLQGuPEYA  -lSceVideoOut
sceVideoOutGetDeviceInfoExOts_  p7FV-mU6EM0  -lSceVideoOut
sceVideoOutGetEventCount  Mt4QHHkxkOc  -lSceVideoOut
sceVideoOutGetEventData  rWUTcKdkUzQ  -lSceVideoOut
sceVideoOutGetEventId  U2JJtSqNKZI  -lSceVideoOut
sceVideoOutGetHdmiKsvList_  hZvzQy2VLKY  -lSceVideoOut
sceVideoOutGetHdmiMonitorInfo_  +XlDnumvLVA  -lSceVideoOut
sceVideoOutGetHdmiMonitorInfoNoMask_  421cr+-5Mus  -lSceVideoOut
sceVideoOutGetPortStatusInfo_  SDoPm73tOyI  -lSceVideoOut
sceVideoOutGetPortStatusInfoByBusSpecifier_  4TPW3H2f-lM  -lSceVideoOut
sceVideoOutGetStatusForWebcore  +tB28CUr9W0  -lSceVideoOut
sceVideoOutGetVblankStatus  1FZBKy8HeNU  -lSceVideoOut
sceVideoOutGetVideoOutModeByBusSpecifier_  UazrNFzZPRU  -lSceVideoOut
sceVideoOutHdmiMonitorInfoIsSupportedHdcpVersion_  KCijjig3lGo  -lSceVideoOut
sceVideoOutHdmiMonitorInfoIsSupportedVideoOutMode_  WBZrUaQY+EU  -lSceVideoOut
sceVideoOutLockBuffer  7ifZFxWJ9Q4  -lSceVideoOut
sceVideoOutModeSetAny_  pjkDsgxli6c  -lSceVideoOut
sceVideoOutRazorAddCallback  ZX7C79uOujU  -lSceVideoOut
sceVideoOutRazorRecallCallbacks  hGcTks-qqIU  -lSceVideoOut
sceVideoOutRazorRemoveCallback  zUDW7kIFclI  -lSceVideoOut
sceVideoOutRegisterBufferAttribute  EJQifjOp8s4  -lSceVideoOut
sceVideoOutRegisterStereoBuffers  lCTCOogRbk0  -lSceVideoOut
sceVideoOutRemoveBuffer  H8teLntGkWs  -lSceVideoOut
sceVideoOutSetBlankAfterResume  zILy8t+5bPo  -lSceVideoOut
sceVideoOutSetDisplayEventPosition  18NPivA-byc  -lSceVideoOut
sceVideoOutSetGamutMetadata_  emayD9LHYsc  -lSceVideoOut
sceVideoOutSetToneMap_  CxUz3nU06NE  -lSceVideoOut
sceVideoOutSetWindowModeMargins  MTxxrOCeSig  -lSceVideoOut
sceVideoOutSubmitChangeBufferAttribute  IOdgHlCGU-k  -lSceVideoOut
sceVideoOutSubmitEopFlip  j8xl+92A0q4  -lSceVideoOut
sceVideoOutSysAddSetModeEvent  X8FN-5Nk-yE  -lSceVideoOut
sceVideoOutSysAddVblankEvent  Ek+VR4lcJQI  -lSceVideoOut
sceVideoOutSysClose  dIb9LsrpkQM  -lSceVideoOut
sceVideoOutSysConfigureOutputMode_  rBDEhJgMruY  -lSceVideoOut
sceVideoOutSysCursorDisable  6L0-A5piudQ  -lSceVideoOut
sceVideoOutSysCursorEnable  xwhyGPZkW6w  -lSceVideoOut
sceVideoOutSysCursorIsUpdatePending  ekwMB-Ftq18  -lSceVideoOut
sceVideoOutSysCursorObtain  +epU+rgObyw  -lSceVideoOut
sceVideoOutSysCursorRelease  QSmT3attiVg  -lSceVideoOut
sceVideoOutSysCursorSetPosition  fZgBeiGqE+c  -lSceVideoOut
sceVideoOutSysDeleteVblankEvent  iwsJdAZCg34  -lSceVideoOut
sceVideoOutSysGetColorConversionStatus  IpMhRnVgJUU  -lSceVideoOut
sceVideoOutSysGetCurrentOutputMode_  lXHMAc9Xjzo  -lSceVideoOut
sceVideoOutSysGetDeviceCapabilityInfoByBusSpecifier_  PYcZNLAIBnU  -lSceVideoOut
sceVideoOutSysGetFlipStatus  21sS8EU45cw  -lSceVideoOut
sceVideoOutSysGetMonitorInfo_  vMLWuJckGv0  -lSceVideoOut
sceVideoOutSysGetPortStatusInfo_  1OUW163iM+4  -lSceVideoOut
sceVideoOutSysGetPortStatusInfoByBusSpecifier_  hmBBh-IJSzk  -lSceVideoOut
sceVideoOutSysGetResolutionStatus  8XGijEoThE0  -lSceVideoOut
sceVideoOutSysGetVblankStatus  d1AjT2uZJn0  -lSceVideoOut
sceVideoOutSysIsSupportedByMonitorInfo_  mfxElr79O7Q  -lSceVideoOut
sceVideoOutSysReadCrc  E8C608-pFng  -lSceVideoOut
sceVideoOutSysReadCrc64  eBvoaLwfBBQ  -lSceVideoOut
sceVideoOutSysResetAtGpuReset  djc8fOzOXxk  -lSceVideoOut
sceVideoOutSysResetZoomBuffers  H9FTtSJuK3Y  -lSceVideoOut
sceVideoOutSysSetBlackLevel  2KW9VnPMWDQ  -lSceVideoOut
sceVideoOutSysSetDcePipeMode  jvPer4hz+UU  -lSceVideoOut
sceVideoOutSysSetDimmer  OOF0YO73GTA  -lSceVideoOut
sceVideoOutSysSetDisplayParameters  FZoCQTL8R04  -lSceVideoOut
sceVideoOutSysSetInvertedColors  w4inP0fKuDI  -lSceVideoOut
sceVideoOutSysSetOutputCsc  +lbk8RnyvmE  -lSceVideoOut
sceVideoOutSysSetOverscanRatio  nMbAqI1ty8w  -lSceVideoOut
sceVideoOutSysSetZoomBuffers  fX9k++TzuQk  -lSceVideoOut
sceVideoOutSysUpdateDisplayParameter_  dtmPxxVErK0  -lSceVideoOut
sceVideoOutSysUpdatePrivilege  Jl91AhxKc0w  -lSceVideoOut
sceVideoOutSysUpdateRenderingMode  4G37EIMMD+Q  -lSceVideoOut
sceVideoOutSysUpdateScalerParameters  XjqmNLGyLOg  -lSceVideoOut
sceVideoOutUnlockBuffer  amghnA-Ev5s  -lSceVideoOut
sceVideoOutUnregisterBufferAttribute  SRQSpP4QK5U  -lSceVideoOut
sceVideoOutWaitVblank  j6RaAUlaLv0  -lSceVideoOut
```

