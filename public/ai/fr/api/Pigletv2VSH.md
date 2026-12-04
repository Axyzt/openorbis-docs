# orbis/Pigletv2VSH.h

```c
#include <orbis/Pigletv2VSH.h>
```

## Constantes (Pigletv2VSH.h)

```c
#define SIZEOF_ORBIS_PGL_CONFIG 0x88
#define JOIN_HELPER(x, y) x##y
#define JOIN(x, y) JOIN_HELPER(x, y)
#define TYPE_PAD(size) char JOIN(_pad_, __COUNTER__)[size]
#define TYPE_BEGIN(name, size) name { union { TYPE_PAD(size)
#define TYPE_END(...) }; } __VA_ARGS__
#define TYPE_FIELD(field, offset) struct { TYPE_PAD(offset); field; }
#define __PIGLET__ 1
#define EGL_EGLEXT_PROTOTYPES 1
#define GL_GLES_PROTOTYPES 1
#define GL_GLEXT_PROTOTYPES 1
#define ORBIS_PGL_MAX_PROCESS_ORDER (2         )
#define ORBIS_PGL_FLAGS_USE_COMPOSITE_EXT (0x8       )
#define ORBIS_PGL_FLAGS_SKIP_APP_INITIALIZATION (0x10      )
#define ORBIS_PGL_FLAGS_USE_TILED_TEXTURE (0x40      )
#define ORBIS_PGL_FLAGS_USE_FLEXIBLE_MEMORY (0x80      )
#define ORBIS_PGL_MAX_SYS_SHARED_MEM (0x20000000)
#define ORBIS_PGL_MAX_VIDEO_SHARED_MEM (0x20000000)
#define ORBIS_PGL_MAX_VIDEO_PRIV_MEM (0x20000000)
```

## Fonctions avec prototype (Pigletv2VSH.h)

### scePigletSetConfigurationVSH

Configure Piglet avant d'initialiser EGL.

- Header: `orbis/Pigletv2VSH.h` (line 79)
- Édition de liens: `-lScePigletv2VSH`
- NID: `M9RtXpjSYtE`

```c
bool scePigletSetConfigurationVSH(const OrbisPglConfig *in_config);
```

Commentaire du header: Sets the Piglet configuration, must be called before doing anything.

**Paramètres**

1. `in_config` (`const OrbisPglConfig *`): Configuration (mémoire, tailles).

**Retour**: `bool` : false en cas d'échec.

**Utilisation dans les exemples**

`samples/_common/ootk/ootk_GraphicsManager.cpp:57`

```cpp
    pgl_config.dbgPosCmd_0x4C = 0;
    pgl_config.unk_0x5C = 2;

    if (!scePigletSetConfigurationVSH(&pgl_config)) {
        throw Exception("Failed to set piglet configuration.");
    }
```

`samples/piglet/piglet/PigletApplication.cpp:159`

```cpp
		pgl_config.dbgPosCmd_0x4C = 0;
		pgl_config.unk_0x5C = 2;

        if (!scePigletSetConfigurationVSH(&pgl_config)) {
            std::cerr << "scePigletSetConfigurationVSH failed." << std::endl;
            goto err;
        }
```


**Commits ayant modifié la déclaration**: b6c1869, 4250bf6

### scePigletGetConfigurationVSH

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pigletv2VSH.h` (line 82)
- Édition de liens: `-lScePigletv2VSH`
- NID: `3gtNzvkq-XY`

```c
bool scePigletGetConfigurationVSH(OrbisPglConfig *out_config);
```

Commentaire du header: Will fetch the current Piglet configuration, may be different from the one you set.

**Paramètres**

1. `out_config` (`OrbisPglConfig *`)

**Retour**: `bool`

**Commits ayant modifié la déclaration**: b6c1869, 4250bf6

### scePigletGetInteger

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pigletv2VSH.h` (line 85)
- Édition de liens: `-lScePigletv2VSH`
- NID: `oWhbxCJiBMM`

```c
bool scePigletGetInteger(int32_t pname, int32_t *out_data);
```

Commentaire du header: A valid display must exist, and pname can only be 1 it seems.

**Paramètres**

1. `pname` (`int32_t`)
2. `out_data` (`int32_t *`)

**Retour**: `bool`

**Commits ayant modifié la déclaration**: b48ec8d, b6c1869, 4250bf6

### scePigletHeapDump

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pigletv2VSH.h` (line 88)
- Édition de liens: `-lScePigletv2VSH`
- NID: `BHBgaf-ZEy4`

```c
uint32_t scePigletHeapDump(void *FILE_fprintf_stream, int32_t unk_1, int32_t unk_2);
```

Commentaire du header: Prints heap statistics to a FILE* stream. The stream must be created by libSceLibcInternal.

**Paramètres**

1. `FILE_fprintf_stream` (`void *`)
2. `unk_1` (`int32_t`)
3. `unk_2` (`int32_t`)

**Retour**: `uint32_t`

**Commits ayant modifié la déclaration**: b48ec8d, b6c1869

### scePigletHeapGetInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Pigletv2VSH.h` (line 91)
- Édition de liens: `-lScePigletv2VSH`
- NID: `PNO0IUA8nwc`

```c
uint32_t scePigletHeapGetInfo(void *FILE_fprintf_stream, int32_t unk_1);
```

Commentaire du header: Mostly the same as scePigletHeapDump?? The stream must be created by libSceLibcInternal.

**Paramètres**

1. `FILE_fprintf_stream` (`void *`)
2. `unk_1` (`int32_t`)

**Retour**: `uint32_t`

**Commits ayant modifié la déclaration**: b48ec8d, b6c1869

