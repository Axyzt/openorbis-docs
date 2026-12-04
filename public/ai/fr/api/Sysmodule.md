# orbis/Sysmodule.h

```c
#include <orbis/Sysmodule.h>
```

## Fonctions avec prototype (Sysmodule.h)

### sceSysmoduleIsLoaded

Indique si un module est chargé.

- Header: `orbis/Sysmodule.h` (line 17)
- Édition de liens: `-lSceSysmodule`
- NID: `fMP5NHUOaMk`

```c
int32_t sceSysmoduleIsLoaded(enum OrbisSysModule moduleId);
```

**Paramètres**

1. `moduleId` (`enum OrbisSysModule`): Module.

**Retour**: `int32_t` : 0 s'il est chargé.

**Commits ayant modifié la déclaration**: 80fc9b5, b48ec8d, 07bd286, 4250bf6

**Guides**: modules

### sceSysmoduleLoadModule

Charge un module système public.

- Header: `orbis/Sysmodule.h` (line 24)
- Édition de liens: `-lSceSysmodule`
- NID: `g8cM39EUZ6o`

```c
int32_t sceSysmoduleLoadModule(enum OrbisSysModule moduleId);
```

**Paramètres**

1. `moduleId` (`enum OrbisSysModule`): Valeur ORBIS_SYSMODULE_*.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/SDL2/SDL2/main.cpp:88`

```cpp
    // We have to force load the freetype module or we'll get unresolved NID crashes
    DEBUGLOG << "Initializing TTF";

    rc = sceSysmoduleLoadModule(ORBIS_SYSMODULE_FREETYPE_OL);

    if (rc < 0)
    {
```

`samples/_common/graphics.cpp:35`

```cpp
	
#ifdef GRAPHICS_USES_FONT
	// Load freetype
	rc = sceSysmoduleLoadModule(ORBIS_SYSMODULE_FREETYPE_OL);

	if (rc < 0)
	{
```

+ `samples/dialogs/dialogs/main.c:73`, `samples/keyboard/keyboard/keyboard.cpp:19`, `samples/trophies/trophies/main.cpp:40`

**Commits ayant modifié la déclaration**: 80fc9b5, b48ec8d, 07bd286, 4250bf6

**Guides**: keyboard, modules, sdl2, text-images, trophies, users-dialogs

### sceSysmoduleUnloadModule

Décharge un module.

- Header: `orbis/Sysmodule.h` (line 31)
- Édition de liens: `-lSceSysmodule`
- NID: `eR2bZFAAU0Q`

```c
int32_t sceSysmoduleUnloadModule(enum OrbisSysModule moduleId);
```

**Paramètres**

1. `moduleId` (`enum OrbisSysModule`): Module.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 80fc9b5, b48ec8d, 07bd286, 4250bf6

**Guides**: modules

### sceSysmoduleLoadModuleInternal

Charge un module système interne (réseau, HTTP, SSL…).

- Header: `orbis/Sysmodule.h` (line 40)
- Édition de liens: `-lSceSysmodule`
- NID: `39iV5E1HoCk`

```c
uint32_t sceSysmoduleLoadModuleInternal(enum OrbisSysModuleInternal moduleId);
```

Commentaire du header: Undocumented Function... Need to reverse

**Paramètres**

1. `moduleId` (`enum OrbisSysModuleInternal`): Valeur ORBIS_SYSMODULE_INTERNAL_*.

**Retour**: `uint32_t` : Négatif (lu en entier signé) en cas d'erreur.

**Utilisation dans les exemples**

`samples/net_http/net_http/main.c:30`

```cpp
{
	int ret;

	if(sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_NET) < 0)
		return HTTP_FAILED;

	if(sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_HTTP) < 0)
```

`samples/net_http/net_http/main.c:33`

```cpp
	if(sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_NET) < 0)
		return HTTP_FAILED;

	if(sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_HTTP) < 0)
		return HTTP_FAILED;

	if(sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_SSL) < 0)
```

+ `samples/net_http/net_http/main.c:36`, `samples/piglet/piglet/PigletApplication.cpp:551`

**Commits ayant modifié la déclaration**: 80fc9b5, 07bd286, 4250bf6

**Guides**: modules, network

### sceSysmoduleUnloadModuleInternal

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Sysmodule.h` (line 48)
- Édition de liens: `-lSceSysmodule`
- NID: `vXZhrtJxkGc`

```c
int32_t sceSysmoduleUnloadModuleInternal(enum OrbisSysModuleInternal moduleId);
```

Commentaire du header: Undocumented Function... Need to reverse

**Paramètres**

1. `moduleId` (`enum OrbisSysModuleInternal`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 80fc9b5, b48ec8d, 3684552, 07bd286, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Sysmodule.h)

```text
sceSysmoduleGetModuleHandleInternal  D8cuU4d72xM  -lSceSysmodule
sceSysmoduleIsLoadedInternal  ynFKQ5bfGks  -lSceSysmodule
sceSysmoduleLoadModuleByNameInternal  CU8m+Qs+HN4  -lSceSysmodule
sceSysmoduleLoadModuleInternalWithArg  hHrGoGoNf+s  -lSceSysmodule
sceSysmodulePreloadModuleForLibkernel  DOO+zuW1lrE  -lSceSysmodule
sceSysmoduleUnloadModuleByNameInternal  vpTHmA6Knvg  -lSceSysmodule
sceSysmoduleUnloadModuleInternalWithArg  aKa6YfBKZs4  -lSceSysmodule
```

