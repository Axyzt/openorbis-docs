# orbis/Sysmodule.h

```c
#include <orbis/Sysmodule.h>
```

## Functions with a prototype (Sysmodule.h)

### sceSysmoduleIsLoaded

Tells whether a module is loaded.

- Header: `orbis/Sysmodule.h` (line 17)
- Link flag: `-lSceSysmodule`
- NID: `fMP5NHUOaMk`

```c
int32_t sceSysmoduleIsLoaded(enum OrbisSysModule moduleId);
```

**Parameters**

1. `moduleId` (`enum OrbisSysModule`): Module.

**Return value**: `int32_t` : 0 when loaded.

**Commits that changed the declaration**: 80fc9b5, b48ec8d, 07bd286, 4250bf6

**Guides**: modules

### sceSysmoduleLoadModule

Loads a public system module.

- Header: `orbis/Sysmodule.h` (line 24)
- Link flag: `-lSceSysmodule`
- NID: `g8cM39EUZ6o`

```c
int32_t sceSysmoduleLoadModule(enum OrbisSysModule moduleId);
```

**Parameters**

1. `moduleId` (`enum OrbisSysModule`): An ORBIS_SYSMODULE_* value.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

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

**Commits that changed the declaration**: 80fc9b5, b48ec8d, 07bd286, 4250bf6

**Guides**: keyboard, modules, sdl2, text-images, trophies, users-dialogs

### sceSysmoduleUnloadModule

Unloads a module.

- Header: `orbis/Sysmodule.h` (line 31)
- Link flag: `-lSceSysmodule`
- NID: `eR2bZFAAU0Q`

```c
int32_t sceSysmoduleUnloadModule(enum OrbisSysModule moduleId);
```

**Parameters**

1. `moduleId` (`enum OrbisSysModule`): Module.

**Return value**: `int32_t`

**Commits that changed the declaration**: 80fc9b5, b48ec8d, 07bd286, 4250bf6

**Guides**: modules

### sceSysmoduleLoadModuleInternal

Loads an internal system module (net, HTTP, SSL…).

- Header: `orbis/Sysmodule.h` (line 40)
- Link flag: `-lSceSysmodule`
- NID: `39iV5E1HoCk`

```c
uint32_t sceSysmoduleLoadModuleInternal(enum OrbisSysModuleInternal moduleId);
```

Header comment: Undocumented Function... Need to reverse

**Parameters**

1. `moduleId` (`enum OrbisSysModuleInternal`): An ORBIS_SYSMODULE_INTERNAL_* value.

**Return value**: `uint32_t` : Negative (read as signed) on error.

**Usage in the samples**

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

**Commits that changed the declaration**: 80fc9b5, 07bd286, 4250bf6

**Guides**: modules, network

### sceSysmoduleUnloadModuleInternal

No written description: only the header declaration is known.

- Header: `orbis/Sysmodule.h` (line 48)
- Link flag: `-lSceSysmodule`
- NID: `vXZhrtJxkGc`

```c
int32_t sceSysmoduleUnloadModuleInternal(enum OrbisSysModuleInternal moduleId);
```

Header comment: Undocumented Function... Need to reverse

**Parameters**

1. `moduleId` (`enum OrbisSysModuleInternal`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 80fc9b5, b48ec8d, 3684552, 07bd286, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Sysmodule.h)

```text
sceSysmoduleGetModuleHandleInternal  D8cuU4d72xM  -lSceSysmodule
sceSysmoduleIsLoadedInternal  ynFKQ5bfGks  -lSceSysmodule
sceSysmoduleLoadModuleByNameInternal  CU8m+Qs+HN4  -lSceSysmodule
sceSysmoduleLoadModuleInternalWithArg  hHrGoGoNf+s  -lSceSysmodule
sceSysmodulePreloadModuleForLibkernel  DOO+zuW1lrE  -lSceSysmodule
sceSysmoduleUnloadModuleByNameInternal  vpTHmA6Knvg  -lSceSysmodule
sceSysmoduleUnloadModuleInternalWithArg  aKa6YfBKZs4  -lSceSysmodule
```

