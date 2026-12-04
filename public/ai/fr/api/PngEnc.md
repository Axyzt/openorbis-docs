# orbis/PngEnc.h

```c
#include <orbis/PngEnc.h>
```

## Fonctions avec prototype (PngEnc.h)

### scePngEncCreate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngEnc.h` (line 13)
- Édition de liens: `-lScePngEnc`
- NID: `7aGTPfrqT9s`

```c
int32_t scePngEncCreate(const OrbisPngEncCreateParam *, void *, uint32_t, OrbisPngEncHandle *);
```

**Paramètres**

1. `non nommé` (`const OrbisPngEncCreateParam *`)
2. `non nommé` (`void *`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisPngEncHandle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngEncDelete

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngEnc.h` (line 15)
- Édition de liens: `-lScePngEnc`
- NID: `RUrWdwTWZy8`

```c
int32_t scePngEncDelete(OrbisPngEncHandle);
```

**Paramètres**

1. `non nommé` (`OrbisPngEncHandle`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngEncEncode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngEnc.h` (line 17)
- Édition de liens: `-lScePngEnc`
- NID: `xgDjJKpcyHo`

```c
int32_t scePngEncEncode(OrbisPngEncHandle, const OrbisPngEncEncodeParam *, OrbisPngEncOutputInfo *);
```

**Paramètres**

1. `non nommé` (`OrbisPngEncHandle`)
2. `non nommé` (`const OrbisPngEncEncodeParam *`)
3. `non nommé` (`OrbisPngEncOutputInfo *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngEncQueryMemorySize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngEnc.h` (line 19)
- Édition de liens: `-lScePngEnc`
- NID: `9030RnBDoh4`

```c
int32_t scePngEncQueryMemorySize(const OrbisPngEncCreateParam *);
```

**Paramètres**

1. `non nommé` (`const OrbisPngEncCreateParam *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

