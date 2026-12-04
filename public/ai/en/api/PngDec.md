# orbis/PngDec.h

```c
#include <orbis/PngDec.h>
```

## Functions with a prototype (PngDec.h)

### scePngDecCreate

No written description: only the header declaration is known.

- Header: `orbis/PngDec.h` (line 12)
- Link flag: `-lScePngDec`
- NID: `m0uW+8pFyaw`

```c
int32_t scePngDecCreate(const OrbisPngDecCreateParam *, void *, uint32_t, OrbisPngDecHandle *);
```

**Parameters**

1. `unnamed` (`const OrbisPngDecCreateParam *`)
2. `unnamed` (`void *`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisPngDecHandle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngDecDecode

No written description: only the header declaration is known.

- Header: `orbis/PngDec.h` (line 14)
- Link flag: `-lScePngDec`
- NID: `WC216DD3El4`

```c
int32_t scePngDecDecode(OrbisPngDecHandle, const OrbisPngDecDecodeParam *, OrbisPngDecImageInfo *);
```

**Parameters**

1. `unnamed` (`OrbisPngDecHandle`)
2. `unnamed` (`const OrbisPngDecDecodeParam *`)
3. `unnamed` (`OrbisPngDecImageInfo *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngDecDelete

No written description: only the header declaration is known.

- Header: `orbis/PngDec.h` (line 16)
- Link flag: `-lScePngDec`
- NID: `QbD+eENEwo8`

```c
int32_t scePngDecDelete(OrbisPngDecHandle);
```

**Parameters**

1. `unnamed` (`OrbisPngDecHandle`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngDecParseHeader

No written description: only the header declaration is known.

- Header: `orbis/PngDec.h` (line 18)
- Link flag: `-lScePngDec`
- NID: `U6h4e5JRPaQ`

```c
int32_t scePngDecParseHeader(const OrbisPngDecParseParam *, OrbisPngDecImageInfo *);
```

**Parameters**

1. `unnamed` (`const OrbisPngDecParseParam *`)
2. `unnamed` (`OrbisPngDecImageInfo *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngDecQueryMemorySize

No written description: only the header declaration is known.

- Header: `orbis/PngDec.h` (line 20)
- Link flag: `-lScePngDec`
- NID: `-6srIGbLTIU`

```c
int32_t scePngDecQueryMemorySize(const OrbisPngDecCreateParam *, void *, uint32_t, OrbisPngDecHandle *);
```

**Parameters**

1. `unnamed` (`const OrbisPngDecCreateParam *`)
2. `unnamed` (`void *`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisPngDecHandle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

