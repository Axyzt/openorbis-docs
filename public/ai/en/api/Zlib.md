# orbis/Zlib.h

```c
#include <orbis/Zlib.h>
```

## Functions with a prototype (Zlib.h)

### sceZlibFinalize

No written description: only the header declaration is known.

- Header: `orbis/Zlib.h` (line 11)
- Link flag: `-lSceZlib`
- NID: `6na+Sa-B83w`

```c
int32_t sceZlibFinalize(void);
```

Header comment: do not call while you're decompressing something.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibGetResult

No written description: only the header declaration is known.

- Header: `orbis/Zlib.h` (line 13)
- Link flag: `-lSceZlib`
- NID: `2eDcGHC0YaM`

```c
int32_t sceZlibGetResult(uint64_t id, uint32_t *destlen, int32_t *result);
```

Header comment: the actual length of decompressed data will be written to destlen. *result should be 0 if ok.

**Parameters**

1. `id` (`uint64_t`)
2. `destlen` (`uint32_t *`)
3. `result` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibInflate

No written description: only the header declaration is known.

- Header: `orbis/Zlib.h` (line 15)
- Link flag: `-lSceZlib`
- NID: `TLar1HULv1Q`

```c
int32_t sceZlibInflate(void *src, uint32_t srclen, void *dest, uint32_t destlen, uint64_t *id);
```

Header comment: destlen cannot be larger than 0x10000.

**Parameters**

1. `src` (`void *`)
2. `srclen` (`uint32_t`)
3. `dest` (`void *`)
4. `destlen` (`uint32_t`)
5. `id` (`uint64_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibInitialize

No written description: only the header declaration is known.

- Header: `orbis/Zlib.h` (line 17)
- Link flag: `-lSceZlib`
- NID: `m1YErdIXCp4`

```c
int32_t sceZlibInitialize(void *, uint64_t);
```

Header comment: pass NULL and 0 for both arguments respectively.

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 2c057ad, 4250bf6

### sceZlibWaitForDone

No written description: only the header declaration is known.

- Header: `orbis/Zlib.h` (line 19)
- Link flag: `-lSceZlib`
- NID: `uB8VlDD4e0s`

```c
int32_t sceZlibWaitForDone(uint64_t *id, uint32_t *maxtimeforwait);
```

Header comment: if maxtimeforwait is NULL it means wait till decompression is done.

**Parameters**

1. `id` (`uint64_t *`)
2. `maxtimeforwait` (`uint32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 2c057ad, 4250bf6

