# orbis/Zlib.h

```c
#include <orbis/Zlib.h>
```

## Fonctions avec prototype (Zlib.h)

### sceZlibFinalize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Zlib.h` (line 11)
- Édition de liens: `-lSceZlib`
- NID: `6na+Sa-B83w`

```c
int32_t sceZlibFinalize(void);
```

Commentaire du header: do not call while you're decompressing something.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibGetResult

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Zlib.h` (line 13)
- Édition de liens: `-lSceZlib`
- NID: `2eDcGHC0YaM`

```c
int32_t sceZlibGetResult(uint64_t id, uint32_t *destlen, int32_t *result);
```

Commentaire du header: the actual length of decompressed data will be written to destlen. *result should be 0 if ok.

**Paramètres**

1. `id` (`uint64_t`)
2. `destlen` (`uint32_t *`)
3. `result` (`int32_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibInflate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Zlib.h` (line 15)
- Édition de liens: `-lSceZlib`
- NID: `TLar1HULv1Q`

```c
int32_t sceZlibInflate(void *src, uint32_t srclen, void *dest, uint32_t destlen, uint64_t *id);
```

Commentaire du header: destlen cannot be larger than 0x10000.

**Paramètres**

1. `src` (`void *`)
2. `srclen` (`uint32_t`)
3. `dest` (`void *`)
4. `destlen` (`uint32_t`)
5. `id` (`uint64_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibInitialize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Zlib.h` (line 17)
- Édition de liens: `-lSceZlib`
- NID: `m1YErdIXCp4`

```c
int32_t sceZlibInitialize(void *, uint64_t);
```

Commentaire du header: pass NULL and 0 for both arguments respectively.

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`uint64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibWaitForDone

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Zlib.h` (line 19)
- Édition de liens: `-lSceZlib`
- NID: `uB8VlDD4e0s`

```c
int32_t sceZlibWaitForDone(uint64_t *id, uint32_t *maxtimeforwait);
```

Commentaire du header: if maxtimeforwait is NULL it means wait till decompression is done.

**Paramètres**

1. `id` (`uint64_t *`)
2. `maxtimeforwait` (`uint32_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 2c057ad, 4250bf6

