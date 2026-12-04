# orbis/JpegDec.h

```c
#include <orbis/JpegDec.h>
```

## Fonctions avec prototype (JpegDec.h)

### sceJpegDecCreate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegDec.h` (line 13)
- Édition de liens: `-lSceJpegDec`
- NID: `JPh3Zgg0Zwc`

```c
int32_t sceJpegDecCreate(const OrbisJpegDecCreateParam *, void *, uint32_t, OrbisJpegDecHandle *);
```

**Paramètres**

1. `non nommé` (`const OrbisJpegDecCreateParam *`)
2. `non nommé` (`void *`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisJpegDecHandle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegDecDecode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegDec.h` (line 15)
- Édition de liens: `-lSceJpegDec`
- NID: `1kzQRoWEgSA`

```c
int32_t sceJpegDecDecode(OrbisJpegDecHandle, const OrbisJpegDecDecodeParam *, OrbisJpegDecImageInfo *);
```

**Paramètres**

1. `non nommé` (`OrbisJpegDecHandle`)
2. `non nommé` (`const OrbisJpegDecDecodeParam *`)
3. `non nommé` (`OrbisJpegDecImageInfo *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegDecDelete

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegDec.h` (line 17)
- Édition de liens: `-lSceJpegDec`
- NID: `Hwh11+m5KoI`

```c
int32_t sceJpegDecDelete(OrbisJpegDecHandle);
```

**Paramètres**

1. `non nommé` (`OrbisJpegDecHandle`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegDecParseHeader

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegDec.h` (line 19)
- Édition de liens: `-lSceJpegDec`
- NID: `LSinoSQH790`

```c
int32_t sceJpegDecParseHeader(const OrbisJpegDecParseParam *, OrbisJpegDecImageInfo *);
```

**Paramètres**

1. `non nommé` (`const OrbisJpegDecParseParam *`)
2. `non nommé` (`OrbisJpegDecImageInfo *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegDecQueryMemorySize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegDec.h` (line 21)
- Édition de liens: `-lSceJpegDec`
- NID: `uNAUmANZMEw`

```c
int32_t sceJpegDecQueryMemorySize(const OrbisJpegDecCreateParam *, void *, uint32_t, OrbisJpegDecHandle *);
```

**Paramètres**

1. `non nommé` (`const OrbisJpegDecCreateParam *`)
2. `non nommé` (`void *`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisJpegDecHandle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

