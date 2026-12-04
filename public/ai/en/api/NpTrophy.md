# orbis/NpTrophy.h

```c
#include <orbis/NpTrophy.h>
```

## Functions with a prototype (NpTrophy.h)

### sceNpTrophyCreateContext

Creates a user's trophy context.

- Header: `orbis/NpTrophy.h` (line 16)
- Link flag: `-lSceNpTrophy`
- NID: `XbkjbobZlCY`

```c
int32_t sceNpTrophyCreateContext(int32_t *context, int32_t user, uint32_t unk, uint64_t unk2);
```

**Parameters**

1. `context` (`int32_t *`): Output.
2. `user` (`int32_t`): User.
3. `unk` (`uint32_t`): 0.
4. `unk2` (`uint64_t`): 0.

**Return value**: `int32_t` : Negative on error.

**Usage in the samples**

`samples/trophies/trophies/main.cpp:46`

```cpp
		goto end;
	}

	if ((ret = sceNpTrophyCreateContext(&NPContext, UserID, 0, 0)) < 0)
	{
		Notify("Failed to create Trophy context for 0x%lx", ret);
		goto end;
```


**Commits that changed the declaration**: b48ec8d, d9b6d8c, 4250bf6

**Guides**: trophies

### sceNpTrophyCreateHandle

Creates a trophy request handle.

- Header: `orbis/NpTrophy.h` (line 18)
- Link flag: `-lSceNpTrophy`
- NID: `q7U6tEAQf7c`

```c
int32_t sceNpTrophyCreateHandle(int32_t *handle);
```

**Parameters**

1. `handle` (`int32_t *`): Output.

**Return value**: `int32_t`

**Usage in the samples**

`samples/trophies/trophies/main.cpp:52`

```cpp
		goto end;
	}

	if (((ret = sceNpTrophyCreateHandle(&NPHandle)) < 0))
	{
		Notify("Failed to create handle for 0x%lx", ret);
		goto end;
```


**Commits that changed the declaration**: b48ec8d, d9b6d8c, 4250bf6

**Guides**: trophies

### sceNpTrophyDestroyContext

No written description: only the header declaration is known.

- Header: `orbis/NpTrophy.h` (line 20)
- Link flag: `-lSceNpTrophy`
- NID: `E1Wrwd07Lr8`

```c
int32_t sceNpTrophyDestroyContext(int32_t context);
```

**Parameters**

1. `context` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d9b6d8c, 4250bf6

### sceNpTrophyDestroyHandle

No written description: only the header declaration is known.

- Header: `orbis/NpTrophy.h` (line 22)
- Link flag: `-lSceNpTrophy`
- NID: `GNcF4oidY0Y`

```c
int32_t sceNpTrophyDestroyHandle(int32_t handle);
```

**Parameters**

1. `handle` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d9b6d8c, 4250bf6

### sceNpTrophyGetTrophyInfo

No written description: only the header declaration is known.

- Header: `orbis/NpTrophy.h` (line 34)
- Link flag: `-lSceNpTrophy`
- NID: `qqUVGDgQBm0`

```c
int32_t sceNpTrophyGetTrophyInfo(int32_t context, int32_t handle, int32_t TRPID, OrbisNpTrophyDetails* details, OrbisNpTrophyData* data);
```

**Parameters**

1. `context` (`int32_t`)
2. `handle` (`int32_t`)
3. `TRPID` (`int32_t`)
4. `details` (`OrbisNpTrophyDetails*`)
5. `data` (`OrbisNpTrophyData*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: e36de0a, 4250bf6

### sceNpTrophyRegisterContext

Registers the context. Per the sample, failure logs the user out.

- Header: `orbis/NpTrophy.h` (line 58)
- Link flag: `-lSceNpTrophy`
- NID: `TJCAxto9SEU`

```c
int32_t sceNpTrophyRegisterContext(int32_t context, int32_t handle, uint64_t unk);
```

**Parameters**

1. `context` (`int32_t`): Context.
2. `handle` (`int32_t`): Handle.
3. `unk` (`uint64_t`): 0.

**Return value**: `int32_t`

**Usage in the samples**

`samples/trophies/trophies/main.cpp:59`

```cpp
	}

	// if this fails, it will forcefully log-out the user
	if ((ret = sceNpTrophyRegisterContext(NPContext, NPHandle, 0)) < 0)
	{
		Notify("Failed to register context for 0x%lx", ret);
		goto end;
```


**Commits that changed the declaration**: b48ec8d, b619b4a, d9b6d8c, 4250bf6

**Guides**: trophies

### sceNpTrophyShowTrophyList

No written description: only the header declaration is known.

- Header: `orbis/NpTrophy.h` (line 60)
- Link flag: `-lSceNpTrophy`
- NID: `d9jpdPz5f-8`

```c
int32_t sceNpTrophyShowTrophyList(int32_t Context, int32_t hadle);
```

**Parameters**

1. `Context` (`int32_t`)
2. `hadle` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d9b6d8c, 4250bf6

### sceNpTrophyUnlockTrophy

Unlocks a trophy.

- Header: `orbis/NpTrophy.h` (line 64)
- Link flag: `-lSceNpTrophy`
- NID: `28xmRUFao68`

```c
int32_t sceNpTrophyUnlockTrophy(int32_t context, int32_t handle, int32_t TrophyID, int32_t *PLATID);
```

**Parameters**

1. `context` (`int32_t`): Context.
2. `handle` (`int32_t`): Handle.
3. `TrophyID` (`int32_t`): Trophy number.
4. `PLATID` (`int32_t *`): Output: platinum id.

**Return value**: `int32_t`

**Usage in the samples**

`samples/trophies/trophies/main.cpp:65`

```cpp
		goto end;

	}
	if ((ret = sceNpTrophyUnlockTrophy(NPContext, NPHandle, 1, &NPplat)) < 0)
	{
		Notify("Failed to unlock trophy for 0x%lx", ret);
		goto end;
```


**Commits that changed the declaration**: b48ec8d, d9b6d8c, 4250bf6

**Guides**: trophies

## Symbols without a prototype (declared void name(); parameters and return type unknown) (NpTrophy.h)

```text
sceNpTrophyAbortHandle  aTnHs7W-9Uk  -lSceNpTrophy
sceNpTrophyCaptureScreenshot  cqGkYAN-gRw  -lSceNpTrophy
sceNpTrophyGetGameIcon  HLwz1fRIycA  -lSceNpTrophy
sceNpTrophyGetGameInfo  YYP3f2W09og  -lSceNpTrophy
sceNpTrophyGetGroupIcon  w4uMPmErD4I  -lSceNpTrophy
sceNpTrophyGetGroupInfo  wTUwGfspKic  -lSceNpTrophy
sceNpTrophyGetTrophyIcon  eBL+l6HG9xk  -lSceNpTrophy
sceNpTrophyGetTrophyUnlockState  LHuSmO3SLd8  -lSceNpTrophy
sceNpTrophyIntAbortHandle  u9plkqa2e0k  -lSceNpTrophy
sceNpTrophyIntCheckNetSyncTitles  pE5yhroy9m0  -lSceNpTrophy
sceNpTrophyIntCreateHandle  edPIOFpEAvU  -lSceNpTrophy
sceNpTrophyIntDestroyHandle  DSh3EXpqAQ4  -lSceNpTrophy
sceNpTrophyIntGetLocalTrophySummary  sng98qULzPA  -lSceNpTrophy
sceNpTrophyIntGetProgress  t3CQzag7-zs  -lSceNpTrophy
sceNpTrophyIntGetRunningTitle  jF-mCgGuvbQ  -lSceNpTrophy
sceNpTrophyIntGetRunningTitles  PeAyBjC5kp8  -lSceNpTrophy
sceNpTrophyIntGetTrpIconByUri  PEo09Dkqv0o  -lSceNpTrophy
sceNpTrophyIntNetSyncTitles  UXiyfabxFNQ  -lSceNpTrophy
sceNpTrophySystemIsServerAvailable  -qjm2fFE64M  -lSceNpTrophy
```

