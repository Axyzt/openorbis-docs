# orbis/PngEnc.h

```c
#include <orbis/PngEnc.h>
```

## Functions with a prototype (PngEnc.h)

### scePngEncCreate

No written description: only the header declaration is known.

- Header: `orbis/PngEnc.h` (line 13)
- Link flag: `-lScePngEnc`
- NID: `7aGTPfrqT9s`

```c
int32_t scePngEncCreate(const OrbisPngEncCreateParam *, void *, uint32_t, OrbisPngEncHandle *);
```

**Parameters**

1. `unnamed` (`const OrbisPngEncCreateParam *`)
2. `unnamed` (`void *`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`OrbisPngEncHandle *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngEncDelete

No written description: only the header declaration is known.

- Header: `orbis/PngEnc.h` (line 15)
- Link flag: `-lScePngEnc`
- NID: `RUrWdwTWZy8`

```c
int32_t scePngEncDelete(OrbisPngEncHandle);
```

**Parameters**

1. `unnamed` (`OrbisPngEncHandle`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngEncEncode

No written description: only the header declaration is known.

- Header: `orbis/PngEnc.h` (line 17)
- Link flag: `-lScePngEnc`
- NID: `xgDjJKpcyHo`

```c
int32_t scePngEncEncode(OrbisPngEncHandle, const OrbisPngEncEncodeParam *, OrbisPngEncOutputInfo *);
```

**Parameters**

1. `unnamed` (`OrbisPngEncHandle`)
2. `unnamed` (`const OrbisPngEncEncodeParam *`)
3. `unnamed` (`OrbisPngEncOutputInfo *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### scePngEncQueryMemorySize

No written description: only the header declaration is known.

- Header: `orbis/PngEnc.h` (line 19)
- Link flag: `-lScePngEnc`
- NID: `9030RnBDoh4`

```c
int32_t scePngEncQueryMemorySize(const OrbisPngEncCreateParam *);
```

**Parameters**

1. `unnamed` (`const OrbisPngEncCreateParam *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

