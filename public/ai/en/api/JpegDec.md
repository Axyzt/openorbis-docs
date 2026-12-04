# orbis/JpegDec.h

```c
#include <orbis/JpegDec.h>
```

## Functions with a prototype (JpegDec.h)

### sceJpegDecCreate

No written description: only the header declaration is known.

- Header: `orbis/JpegDec.h` (line 13)
- Link flag: `-lSceJpegDec`
- NID: `JPh3Zgg0Zwc`

```c
int32_t sceJpegDecCreate(const OrbisJpegDecCreateParam *, void *, uint32_t, OrbisJpegDecHandle *);
```

**Parameters**

1. `unnamed` (`const OrbisJpegDecCreateParam *`)
2. `unnamed` (`void *`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisJpegDecHandle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegDecDecode

No written description: only the header declaration is known.

- Header: `orbis/JpegDec.h` (line 15)
- Link flag: `-lSceJpegDec`
- NID: `1kzQRoWEgSA`

```c
int32_t sceJpegDecDecode(OrbisJpegDecHandle, const OrbisJpegDecDecodeParam *, OrbisJpegDecImageInfo *);
```

**Parameters**

1. `unnamed` (`OrbisJpegDecHandle`)
2. `unnamed` (`const OrbisJpegDecDecodeParam *`)
3. `unnamed` (`OrbisJpegDecImageInfo *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegDecDelete

No written description: only the header declaration is known.

- Header: `orbis/JpegDec.h` (line 17)
- Link flag: `-lSceJpegDec`
- NID: `Hwh11+m5KoI`

```c
int32_t sceJpegDecDelete(OrbisJpegDecHandle);
```

**Parameters**

1. `unnamed` (`OrbisJpegDecHandle`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegDecParseHeader

No written description: only the header declaration is known.

- Header: `orbis/JpegDec.h` (line 19)
- Link flag: `-lSceJpegDec`
- NID: `LSinoSQH790`

```c
int32_t sceJpegDecParseHeader(const OrbisJpegDecParseParam *, OrbisJpegDecImageInfo *);
```

**Parameters**

1. `unnamed` (`const OrbisJpegDecParseParam *`)
2. `unnamed` (`OrbisJpegDecImageInfo *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceJpegDecQueryMemorySize

No written description: only the header declaration is known.

- Header: `orbis/JpegDec.h` (line 21)
- Link flag: `-lSceJpegDec`
- NID: `uNAUmANZMEw`

```c
int32_t sceJpegDecQueryMemorySize(const OrbisJpegDecCreateParam *, void *, uint32_t, OrbisJpegDecHandle *);
```

**Parameters**

1. `unnamed` (`const OrbisJpegDecCreateParam *`)
2. `unnamed` (`void *`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisJpegDecHandle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

