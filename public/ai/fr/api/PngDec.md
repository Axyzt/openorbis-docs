# orbis/PngDec.h

```c
#include <orbis/PngDec.h>
```

## Fonctions avec prototype (PngDec.h)

### scePngDecCreate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngDec.h` (line 12)
- Édition de liens: `-lScePngDec`
- NID: `m0uW+8pFyaw`

```c
int32_t scePngDecCreate(const OrbisPngDecCreateParam *, void *, uint32_t, OrbisPngDecHandle *);
```

**Paramètres**

1. `non nommé` (`const OrbisPngDecCreateParam *`)
2. `non nommé` (`void *`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisPngDecHandle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngDecDecode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngDec.h` (line 14)
- Édition de liens: `-lScePngDec`
- NID: `WC216DD3El4`

```c
int32_t scePngDecDecode(OrbisPngDecHandle, const OrbisPngDecDecodeParam *, OrbisPngDecImageInfo *);
```

**Paramètres**

1. `non nommé` (`OrbisPngDecHandle`)
2. `non nommé` (`const OrbisPngDecDecodeParam *`)
3. `non nommé` (`OrbisPngDecImageInfo *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngDecDelete

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngDec.h` (line 16)
- Édition de liens: `-lScePngDec`
- NID: `QbD+eENEwo8`

```c
int32_t scePngDecDelete(OrbisPngDecHandle);
```

**Paramètres**

1. `non nommé` (`OrbisPngDecHandle`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngDecParseHeader

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngDec.h` (line 18)
- Édition de liens: `-lScePngDec`
- NID: `U6h4e5JRPaQ`

```c
int32_t scePngDecParseHeader(const OrbisPngDecParseParam *, OrbisPngDecImageInfo *);
```

**Paramètres**

1. `non nommé` (`const OrbisPngDecParseParam *`)
2. `non nommé` (`OrbisPngDecImageInfo *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### scePngDecQueryMemorySize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/PngDec.h` (line 20)
- Édition de liens: `-lScePngDec`
- NID: `-6srIGbLTIU`

```c
int32_t scePngDecQueryMemorySize(const OrbisPngDecCreateParam *, void *, uint32_t, OrbisPngDecHandle *);
```

**Paramètres**

1. `non nommé` (`const OrbisPngDecCreateParam *`)
2. `non nommé` (`void *`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisPngDecHandle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

