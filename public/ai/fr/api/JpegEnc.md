# orbis/JpegEnc.h

```c
#include <orbis/JpegEnc.h>
```

## Fonctions avec prototype (JpegEnc.h)

### sceJpegEncCreate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegEnc.h` (line 13)
- Édition de liens: `-lSceJpegEnc`
- NID: `K+rocojkr-I`

```c
int32_t sceJpegEncCreate(const OrbisJpegEncCreateParam *, void*, uint32_t, OrbisJpegEncHandle *);
```

**Paramètres**

1. `non nommé` (`const OrbisJpegEncCreateParam *`)
2. `non nommé` (`void*`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisJpegEncHandle *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegEncDelete

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegEnc.h` (line 15)
- Édition de liens: `-lSceJpegEnc`
- NID: `j1LyMdaM+C0`

```c
int32_t sceJpegEncDelete(OrbisJpegEncHandle);
```

**Paramètres**

1. `non nommé` (`OrbisJpegEncHandle`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegEncEncode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegEnc.h` (line 17)
- Édition de liens: `-lSceJpegEnc`
- NID: `QbrU0cUghEM`

```c
int32_t sceJpegEncEncode(OrbisJpegEncHandle, const OrbisJpegEncEncodeParam *, OrbisJpgEncOutputInfo *);
```

**Paramètres**

1. `non nommé` (`OrbisJpegEncHandle`)
2. `non nommé` (`const OrbisJpegEncEncodeParam *`)
3. `non nommé` (`OrbisJpgEncOutputInfo *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceJpegEncQueryMemorySize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/JpegEnc.h` (line 19)
- Édition de liens: `-lSceJpegEnc`
- NID: `o6ZgXfFdWXQ`

```c
void sceJpegEncQueryMemorySize(OrbisJpegEncCreateParam *, void *, uint32_t, OrbisJpegEncHandle *);
```

**Paramètres**

1. `non nommé` (`OrbisJpegEncCreateParam *`)
2. `non nommé` (`void *`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`OrbisJpegEncHandle *`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 4250bf6

