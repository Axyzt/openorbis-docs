# orbis/NpTrophy.h

```c
#include <orbis/NpTrophy.h>
```

## Fonctions avec prototype (NpTrophy.h)

### sceNpTrophyCreateContext

Crée le contexte trophées d'un utilisateur.

- Header: `orbis/NpTrophy.h` (line 16)
- Édition de liens: `-lSceNpTrophy`
- NID: `XbkjbobZlCY`

```c
int32_t sceNpTrophyCreateContext(int32_t *context, int32_t user, uint32_t unk, uint64_t unk2);
```

**Paramètres**

1. `context` (`int32_t *`): Sortie.
2. `user` (`int32_t`): Utilisateur.
3. `unk` (`uint32_t`): 0.
4. `unk2` (`uint64_t`): 0.

**Retour**: `int32_t` : Négatif en cas d'erreur.

**Utilisation dans les exemples**

`samples/trophies/trophies/main.cpp:46`

```cpp
		goto end;
	}

	if ((ret = sceNpTrophyCreateContext(&NPContext, UserID, 0, 0)) < 0)
	{
		Notify("Failed to create Trophy context for 0x%lx", ret);
		goto end;
```


**Commits ayant modifié la déclaration**: b48ec8d, d9b6d8c, 4250bf6

**Guides**: trophies

### sceNpTrophyCreateHandle

Crée un handle de requête trophées.

- Header: `orbis/NpTrophy.h` (line 18)
- Édition de liens: `-lSceNpTrophy`
- NID: `q7U6tEAQf7c`

```c
int32_t sceNpTrophyCreateHandle(int32_t *handle);
```

**Paramètres**

1. `handle` (`int32_t *`): Sortie.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/trophies/trophies/main.cpp:52`

```cpp
		goto end;
	}

	if (((ret = sceNpTrophyCreateHandle(&NPHandle)) < 0))
	{
		Notify("Failed to create handle for 0x%lx", ret);
		goto end;
```


**Commits ayant modifié la déclaration**: b48ec8d, d9b6d8c, 4250bf6

**Guides**: trophies

### sceNpTrophyDestroyContext

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpTrophy.h` (line 20)
- Édition de liens: `-lSceNpTrophy`
- NID: `E1Wrwd07Lr8`

```c
int32_t sceNpTrophyDestroyContext(int32_t context);
```

**Paramètres**

1. `context` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d9b6d8c, 4250bf6

### sceNpTrophyDestroyHandle

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpTrophy.h` (line 22)
- Édition de liens: `-lSceNpTrophy`
- NID: `GNcF4oidY0Y`

```c
int32_t sceNpTrophyDestroyHandle(int32_t handle);
```

**Paramètres**

1. `handle` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d9b6d8c, 4250bf6

### sceNpTrophyGetTrophyInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpTrophy.h` (line 34)
- Édition de liens: `-lSceNpTrophy`
- NID: `qqUVGDgQBm0`

```c
int32_t sceNpTrophyGetTrophyInfo(int32_t context, int32_t handle, int32_t TRPID, OrbisNpTrophyDetails* details, OrbisNpTrophyData* data);
```

**Paramètres**

1. `context` (`int32_t`)
2. `handle` (`int32_t`)
3. `TRPID` (`int32_t`)
4. `details` (`OrbisNpTrophyDetails*`)
5. `data` (`OrbisNpTrophyData*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: e36de0a, 4250bf6

### sceNpTrophyRegisterContext

Enregistre le contexte. D'après l'exemple, un échec déconnecte l'utilisateur.

- Header: `orbis/NpTrophy.h` (line 58)
- Édition de liens: `-lSceNpTrophy`
- NID: `TJCAxto9SEU`

```c
int32_t sceNpTrophyRegisterContext(int32_t context, int32_t handle, uint64_t unk);
```

**Paramètres**

1. `context` (`int32_t`): Contexte.
2. `handle` (`int32_t`): Handle.
3. `unk` (`uint64_t`): 0.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/trophies/trophies/main.cpp:59`

```cpp
	}

	// if this fails, it will forcefully log-out the user
	if ((ret = sceNpTrophyRegisterContext(NPContext, NPHandle, 0)) < 0)
	{
		Notify("Failed to register context for 0x%lx", ret);
		goto end;
```


**Commits ayant modifié la déclaration**: b48ec8d, b619b4a, d9b6d8c, 4250bf6

**Guides**: trophies

### sceNpTrophyShowTrophyList

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/NpTrophy.h` (line 60)
- Édition de liens: `-lSceNpTrophy`
- NID: `d9jpdPz5f-8`

```c
int32_t sceNpTrophyShowTrophyList(int32_t Context, int32_t hadle);
```

**Paramètres**

1. `Context` (`int32_t`)
2. `hadle` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d9b6d8c, 4250bf6

### sceNpTrophyUnlockTrophy

Débloque un trophée.

- Header: `orbis/NpTrophy.h` (line 64)
- Édition de liens: `-lSceNpTrophy`
- NID: `28xmRUFao68`

```c
int32_t sceNpTrophyUnlockTrophy(int32_t context, int32_t handle, int32_t TrophyID, int32_t *PLATID);
```

**Paramètres**

1. `context` (`int32_t`): Contexte.
2. `handle` (`int32_t`): Handle.
3. `TrophyID` (`int32_t`): Numéro du trophée.
4. `PLATID` (`int32_t *`): Sortie : identifiant du platine.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/trophies/trophies/main.cpp:65`

```cpp
		goto end;

	}
	if ((ret = sceNpTrophyUnlockTrophy(NPContext, NPHandle, 1, &NPplat)) < 0)
	{
		Notify("Failed to unlock trophy for 0x%lx", ret);
		goto end;
```


**Commits ayant modifié la déclaration**: b48ec8d, d9b6d8c, 4250bf6

**Guides**: trophies

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (NpTrophy.h)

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

