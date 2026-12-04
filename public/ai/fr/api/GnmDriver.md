# orbis/GnmDriver.h

```c
#include <orbis/GnmDriver.h>
```

## Fonctions avec prototype (GnmDriver.h)

### sceGnmAreSubmitsAllowed

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 16)
- Édition de liens: `-lSceGnmDriver`
- NID: `b08AgtPlHPg`

```c
int32_t sceGnmAreSubmitsAllowed(void);
```

Commentaire du header: Checks if any draw or compute submission will stall sceGnmSubmitDone() Returns 1 if it won't stall, and 0 if it will

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmDrawIndex

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 43)
- Édition de liens: `-lSceGnmDriver`
- NID: `HlTPoZ-oY7Y`

```c
int32_t sceGnmDrawIndex( uint32_t* cmd, uint32_t numdwords, uint32_t indexcount, const void* indexaddr, OrbisGnmDrawFlags flags );
```

Commentaire du header: Queue a draw indexed instruction into the command buffer. numdwords must be 10, and 10 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `indexcount` (`uint32_t`)
4. `indexaddr` (`const void*`)
5. `flags` (`OrbisGnmDrawFlags`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0731191, 4250bf6

### sceGnmDrawIndexAuto

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 50)
- Édition de liens: `-lSceGnmDriver`
- NID: `GGsn7jMTxw4`

```c
int32_t sceGnmDrawIndexAuto( uint32_t* cmd, uint32_t numdwords, uint32_t indexcount, OrbisGnmDrawFlags flags );
```

Commentaire du header: Queue a draw instruction using auto generated indices into the command buffer. numdwords must be 7, and 7 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `indexcount` (`uint32_t`)
4. `flags` (`OrbisGnmDrawFlags`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmDrawIndirect

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 64)
- Édition de liens: `-lSceGnmDriver`
- NID: `4v+otIIdjqg`

```c
int32_t sceGnmDrawIndirect( uint32_t* cmd, uint32_t numdwords, uint32_t dataoffset, uint32_t stage, uint8_t vertexoffusersgpr, uint8_t instanceoffusersgpr, OrbisGnmDrawFlags flags );
```

Commentaire du header: Queue an indirect draw instruction into the command buffer. numdwords must be 9, and 9 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `dataoffset` (`uint32_t`)
4. `stage` (`uint32_t`)
5. `vertexoffusersgpr` (`uint8_t`)
6. `instanceoffusersgpr` (`uint8_t`)
7. `flags` (`OrbisGnmDrawFlags`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmDrawInitDefaultHardwareState350

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 79)
- Édition de liens: `-lSceGnmDriver`
- NID: `yb2cRhagD1I`

```c
int32_t sceGnmDrawInitDefaultHardwareState350( uint32_t* cmd, uint32_t numdwords );
```

Commentaire du header: Sets the hardware's graphics ring state to its default values. numdwords must be 256, and 256 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmFlushGarlic

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 97)
- Édition de liens: `-lSceGnmDriver`
- NID: `iBt3Oe00Kvc`

```c
void sceGnmFlushGarlic(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: 4250bf6

### sceGnmSetEmbeddedPsShader

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 183)
- Édition de liens: `-lSceGnmDriver`
- NID: `X9Omw9dwv5M`

```c
int32_t sceGnmSetEmbeddedPsShader( uint32_t* cmd, uint32_t numdwords, int32_t shaderid );
```

Commentaire du header: Sets a predefined pixel shader according to the shader ID to be used in the command buffer. Available shader IDs: - 0: Empty shader - 1: Empty shader exporting 32 bit R and G Any other ID will return an error. numdwords must be 40, and 40 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `shaderid` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmSetEmbeddedVsShader

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 192)
- Édition de liens: `-lSceGnmDriver`
- NID: `+AFvOEXrKJk`

```c
int32_t sceGnmSetEmbeddedVsShader( uint32_t* cmd, uint32_t numdwords, int32_t shaderid, uint32_t shadermodifier );
```

Commentaire du header: Sets a predefined vertex shader according to the shader ID to be used in the command buffer. Available shader IDs: - 0: Fullscreen quad shader Any other ID will return an error. numdwords must be 29, and 29 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `shaderid` (`int32_t`)
4. `shadermodifier` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmSetPsShader

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 207)
- Édition de liens: `-lSceGnmDriver`
- NID: `bQVd5YzCal0`

```c
int32_t sceGnmSetPsShader( uint32_t* cmd, uint32_t numdwords, const void* psregs );
```

Commentaire du header: Set the pixel shader to be used in the command buffer.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `psregs` (`const void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0731191, 4250bf6

### sceGnmSetPsShader350

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 212)
- Édition de liens: `-lSceGnmDriver`
- NID: `5uFKckiJYRM`

```c
int32_t sceGnmSetPsShader350( uint32_t* cmd, uint32_t numdwords, const void* psregs );
```

Commentaire du header: Set the pixel shader to be used in the command buffer. numdwords must be 40, and 40 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `psregs` (`const void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0731191, 4250bf6

### sceGnmSetVsShader

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 229)
- Édition de liens: `-lSceGnmDriver`
- NID: `gAhCn6UiU4Y`

```c
int32_t sceGnmSetVsShader( uint32_t* cmd, uint32_t numdwords, const void* vsregs, uint32_t shadermodifier );
```

Commentaire du header: Set the vertex shader to be used in the command buffer. numdwords must be 29, and 29 DWORDS must be available in cmd.

**Paramètres**

1. `cmd` (`uint32_t*`)
2. `numdwords` (`uint32_t`)
3. `vsregs` (`const void*`)
4. `shadermodifier` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0731191, 4250bf6

### sceGnmSubmitAndFlipCommandBuffers

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 237)
- Édition de liens: `-lSceGnmDriver`
- NID: `xbxNatawohc`

```c
int32_t sceGnmSubmitAndFlipCommandBuffers( uint32_t count, void* dcbaddrs[], uint32_t* dcbbytesizes, void* ccbaddrs[], uint32_t* ccbbytesizes, uint32_t videohandle, uint32_t displaybufidx, uint32_t flipmode, uint64_t fliparg );
```

Commentaire du header: Submit one or more draw command buffer, and optionally one or more compute command buffers, then flip a registered video buffer.

**Paramètres**

1. `count` (`uint32_t`)
2. `dcbaddrs` (`void*[]`)
3. `dcbbytesizes` (`uint32_t*`)
4. `ccbaddrs` (`void*[]`)
5. `ccbbytesizes` (`uint32_t*`)
6. `videohandle` (`uint32_t`)
7. `displaybufidx` (`uint32_t`)
8. `flipmode` (`uint32_t`)
9. `fliparg` (`uint64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 4250bf6

### sceGnmSubmitCommandBuffers

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 245)
- Édition de liens: `-lSceGnmDriver`
- NID: `zwY0YV91TTI`

```c
int32_t sceGnmSubmitCommandBuffers( uint32_t count, void* dcbaddrs[], uint32_t* dcbbytesizes, void* ccbaddrs[], uint32_t* ccbbytesizes );
```

Commentaire du header: Submit one or more draw command buffer, and optionally one or more compute command buffers.

**Paramètres**

1. `count` (`uint32_t`)
2. `dcbaddrs` (`void*[]`)
3. `dcbbytesizes` (`uint32_t*`)
4. `ccbaddrs` (`void*[]`)
5. `ccbbytesizes` (`uint32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 0731191, 4250bf6

### sceGnmSubmitDone

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/GnmDriver.h` (line 252)
- Édition de liens: `-lSceGnmDriver`
- NID: `yvZ73uQUqrk`

```c
int32_t sceGnmSubmitDone(void);
```

Commentaire du header: Tell the driver that all command buffers were submitted for this frame.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2adac6f, 0731191, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (GnmDriver.h)

```text
sceGnmAddEqEvent  b0xyllnVY-I  -lSceGnmDriver
sceGnmBeginWorkload  ihxrbsoSKWc  -lSceGnmDriver
sceGnmCreateWorkloadStream  5udAm+6boVg  -lSceGnmDriver
sceGnmDebugHardwareStatus  qpGITzPE+Zc  -lSceGnmDriver
sceGnmDeleteEqEvent  PVT+fuoS9gU  -lSceGnmDriver
sceGnmDestroyWorkloadStream  UtObDRQiGbs  -lSceGnmDriver
sceGnmDingDong  bX5IbRvECXk  -lSceGnmDriver
sceGnmDingDongForWorkload  byXlqupd8cE  -lSceGnmDriver
sceGnmDisableMipStatsReport  HHo1BAljZO8  -lSceGnmDriver
sceGnmDispatchDirect  0BzLGljcwBo  -lSceGnmDriver
sceGnmDispatchIndirect  Z43vKp5k7r0  -lSceGnmDriver
sceGnmDispatchIndirectOnMec  wED4ZXCFJT0  -lSceGnmDriver
sceGnmDispatchInitDefaultHardwareState  nF6bFRUBRAU  -lSceGnmDriver
sceGnmDrawIndexIndirect  ED9-Fjr8Ta4  -lSceGnmDriver
sceGnmDrawIndexIndirectMulti  5q95ravnueg  -lSceGnmDriver
sceGnmDrawIndexMultiInstanced  jHdPvIzlpKc  -lSceGnmDriver
sceGnmDrawIndexOffset  oYM+YzfCm2Y  -lSceGnmDriver
sceGnmDrawIndirectMulti  f5QQLp9rzGk  -lSceGnmDriver
sceGnmDrawInitDefaultHardwareState  Idffwf3yh8s  -lSceGnmDriver
sceGnmDrawInitDefaultHardwareState175  QhnyReteJ1M  -lSceGnmDriver
sceGnmDrawInitDefaultHardwareState200  0H2vBYbTLHI  -lSceGnmDriver
sceGnmDrawInitToDefaultContextState  8lH54sfjfmU  -lSceGnmDriver
sceGnmDrawOpaqueAuto  stDSYW2SBVM  -lSceGnmDriver
sceGnmDriverCaptureInProgress  TLV4mswiZ4A  -lSceGnmDriver
sceGnmDriverTraceInProgress  R6z1xM3pW-w  -lSceGnmDriver
sceGnmDriverTriggerCapture  d88anrgNoKY  -lSceGnmDriver
sceGnmEndWorkload  Fa3x75OOLRA  -lSceGnmDriver
sceGnmFindResourcesPublic  4Mv9OXypBG8  -lSceGnmDriver
sceGnmGetEqEventType  UoYY0DWMC0U  -lSceGnmDriver
sceGnmGetEqTimeStamp  H7-fgvEutM0  -lSceGnmDriver
sceGnmGetGpuBlockStatus  oL4hGI1PMpw  -lSceGnmDriver
sceGnmGetGpuInfoStatus  tZCSL5ulnB4  -lSceGnmDriver
sceGnmGetLastWaitedAddress  iFirFzgYsvw  -lSceGnmDriver
sceGnmGetNumTcaUnits  KnldROUkWJY  -lSceGnmDriver
sceGnmGetOwnerName  QJjPjlmPAL0  -lSceGnmDriver
sceGnmGetProtectionFaultTimeStamp  fzJdEihTFV4  -lSceGnmDriver
sceGnmGetResourceBaseAddressAndSizeInBytes  4PKnYXOhcx4  -lSceGnmDriver
sceGnmGetResourceName  O0S96YnD04U  -lSceGnmDriver
sceGnmGetResourceShaderGuid  UBv7FkVfzcQ  -lSceGnmDriver
sceGnmGetResourceType  bdqdvIkLPIU  -lSceGnmDriver
sceGnmGetResourceUserData  UoBuWAhKk7U  -lSceGnmDriver
sceGnmGetShaderProgramBaseAddress  nEyFbYUloIM  -lSceGnmDriver
sceGnmGetShaderStatus  k7iGTvDQPLQ  -lSceGnmDriver
sceGnmGetTheTessellationFactorRingBufferBaseAddress  ln33zjBrfjk  -lSceGnmDriver
sceGnmInsertPopMarker  7qZVNgEu+SY  -lSceGnmDriver
sceGnmInsertPushColorMarker  aPIZJTXC+cU  -lSceGnmDriver
sceGnmInsertPushMarker  W1Etj-jlW7Y  -lSceGnmDriver
sceGnmInsertSetColorMarker  aj3L-iaFmyk  -lSceGnmDriver
sceGnmInsertSetMarker  jiItzS6+22g  -lSceGnmDriver
sceGnmInsertThreadTraceMarker  URDgJcXhQOs  -lSceGnmDriver
sceGnmInsertWaitFlipDone  1qXLHIpROPE  -lSceGnmDriver
sceGnmIsUserPaEnabled  jg33rEKLfVs  -lSceGnmDriver
sceGnmLogicalCuIndexToPhysicalCuIndex  26PM5Mzl8zc  -lSceGnmDriver
sceGnmLogicalCuMaskToPhysicalCuMask  RU74kek-N0c  -lSceGnmDriver
sceGnmMapComputeQueue  29oKvKXzEZo  -lSceGnmDriver
sceGnmMapComputeQueueWithPriority  A+uGq+3KFtQ  -lSceGnmDriver
sceGnmQueryResourceRegistrationUserMemoryRequirements  6IMbpR7nTzA  -lSceGnmDriver
sceGnmRegisterGdsResource  9Mv61HaMhfA  -lSceGnmDriver
sceGnmRegisterGnmLiveCallbackConfig  t7-VbMosbR4  -lSceGnmDriver
sceGnmRegisterOwner  ZFqKFl23aMc  -lSceGnmDriver
sceGnmRegisterResource  nvEwfYAImTs  -lSceGnmDriver
sceGnmRequestFlipAndSubmitDone  gObODli-OH8  -lSceGnmDriver
sceGnmRequestFlipAndSubmitDoneForWorkload  6YRHhh5mHCs  -lSceGnmDriver
sceGnmRequestMipStatsReportAndReset  f85orjx7qts  -lSceGnmDriver
sceGnmResetVgtControl  MYRtYhojKdA  -lSceGnmDriver
sceGnmSetCsShader  KXltnCwEJHQ  -lSceGnmDriver
sceGnmSetCsShaderWithModifier  Kx-h-nWQJ8A  -lSceGnmDriver
sceGnmSetEsShader  FUHG8sQ3R58  -lSceGnmDriver
sceGnmSetGsRingSizes  jtkqXpAOY6w  -lSceGnmDriver
sceGnmSetGsShader  UJwNuMBcUAk  -lSceGnmDriver
sceGnmSetHsShader  VJNjFtqiF5w  -lSceGnmDriver
sceGnmSetLsShader  vckdzbQ46SI  -lSceGnmDriver
sceGnmSetResourceRegistrationUserMemory  q-qhDxP67Hg  -lSceGnmDriver
sceGnmSetResourceUserData  K3BKBBYKUSE  -lSceGnmDriver
sceGnmSetSpiEnableSqCounters  0O3xxFaiObw  -lSceGnmDriver
sceGnmSetSpiEnableSqCountersForUnitInstance  lN7Gk-p9u78  -lSceGnmDriver
sceGnmSetupMipStatsReport  +xuDhxlWRPg  -lSceGnmDriver
sceGnmSetVgtControl  cFCp0NX8wf0  -lSceGnmDriver
sceGnmSetWaveLimitMultipliers  XiyzNZ9J4nQ  -lSceGnmDriver
sceGnmSubmitAndFlipCommandBuffersForWorkload  Ga6r7H6Y0RI  -lSceGnmDriver
sceGnmSubmitCommandBuffersForWorkload  jRcI8VcgTz4  -lSceGnmDriver
sceGnmUnmapComputeQueue  ArSg-TGinhk  -lSceGnmDriver
sceGnmUnregisterAllResourcesForOwner  yhFCnaz5daw  -lSceGnmDriver
sceGnmUnregisterOwnerAndResources  fhKwCVVj9nk  -lSceGnmDriver
sceGnmUnregisterResource  k8EXkhIP+lM  -lSceGnmDriver
sceGnmUpdateGsShader  nLM2i2+65hA  -lSceGnmDriver
sceGnmUpdateHsShader  GNlx+y7xPdE  -lSceGnmDriver
sceGnmUpdatePsShader  4MgRw-bVNQU  -lSceGnmDriver
sceGnmUpdatePsShader350  mLVL7N7BVBg  -lSceGnmDriver
sceGnmUpdateVsShader  V31V01UiScY  -lSceGnmDriver
sceGnmValidateCommandBuffers  iCO804ZgzdA  -lSceGnmDriver
sceGnmValidateDisableDiagnostics  SXw4dZEkgpA  -lSceGnmDriver
sceGnmValidateDispatchCommandBuffers  qGP74T5OWJc  -lSceGnmDriver
sceGnmValidateDrawCommandBuffers  hsZPf1lON7E  -lSceGnmDriver
sceGnmValidateGetDiagnosticInfo  RX7XCNSaL6I  -lSceGnmDriver
sceGnmValidateGetDiagnostics  5SHGNwLXBV4  -lSceGnmDriver
sceGnmValidateGetVersion  HzMN7ANqYEc  -lSceGnmDriver
sceGnmValidateOnSubmitEnabled  rTIV11nMQuM  -lSceGnmDriver
sceGnmValidateResetState  MBMa6EFu4Ko  -lSceGnmDriver
sceGnmValidationRegisterMemoryCheckCallback  Q7t4VEYLafI  -lSceGnmDriver
sceRazorCaptureCommandBuffersOnlyImmediate  xeTLfxVIQO4  -lSceGnmDriver
sceRazorCaptureCommandBuffersOnlySinceLastFlip  9thMn+uB1is  -lSceGnmDriver
sceRazorCaptureImmediate  u9YKpRRHe-M  -lSceGnmDriver
sceRazorCaptureSinceLastFlip  4UFagYlfuAM  -lSceGnmDriver
sceRazorIsLoaded  f33OrruQYbM  -lSceGnmDriver
```

