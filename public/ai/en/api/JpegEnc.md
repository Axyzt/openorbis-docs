# orbis/JpegEnc.h

```c
#include <orbis/JpegEnc.h>
```

## Functions with a prototype (JpegEnc.h)

### sceJpegEncCreate

No written description: only the header declaration is known.

- Header: `orbis/JpegEnc.h` (line 13)
- Link flag: `-lSceJpegEnc`
- NID: `K+rocojkr-I`

```c
int32_t sceJpegEncCreate(const OrbisJpegEncCreateParam *, void*, uint32_t, OrbisJpegEncHandle *);
```

**Parameters**

1. `unnamed` (`const OrbisJpegEncCreateParam *`)
2. `unnamed` (`void*`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisJpegEncHandle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegEncDelete

No written description: only the header declaration is known.

- Header: `orbis/JpegEnc.h` (line 15)
- Link flag: `-lSceJpegEnc`
- NID: `j1LyMdaM+C0`

```c
int32_t sceJpegEncDelete(OrbisJpegEncHandle);
```

**Parameters**

1. `unnamed` (`OrbisJpegEncHandle`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegEncEncode

No written description: only the header declaration is known.

- Header: `orbis/JpegEnc.h` (line 17)
- Link flag: `-lSceJpegEnc`
- NID: `QbrU0cUghEM`

```c
int32_t sceJpegEncEncode(OrbisJpegEncHandle, const OrbisJpegEncEncodeParam *, OrbisJpgEncOutputInfo *);
```

**Parameters**

1. `unnamed` (`OrbisJpegEncHandle`)
2. `unnamed` (`const OrbisJpegEncEncodeParam *`)
3. `unnamed` (`OrbisJpgEncOutputInfo *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegEncQueryMemorySize

No written description: only the header declaration is known.

- Header: `orbis/JpegEnc.h` (line 19)
- Link flag: `-lSceJpegEnc`
- NID: `o6ZgXfFdWXQ`

```c
void sceJpegEncQueryMemorySize(OrbisJpegEncCreateParam *, void *, uint32_t, OrbisJpegEncHandle *);
```

**Parameters**

1. `unnamed` (`OrbisJpegEncCreateParam *`)
2. `unnamed` (`void *`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisJpegEncHandle *`)

**Return value**: `void`

**Commits that changed the declaration**: 4250bf6

