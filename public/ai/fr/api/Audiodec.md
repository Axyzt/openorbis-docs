# orbis/Audiodec.h

```c
#include <orbis/Audiodec.h>
```

## Types (Audiodec.h)

```c
typedef struct OrbisAudiodecPcmItem {
	uint32_t unk1;
	void *unk2;
	uint32_t unk3;
} OrbisAudiodecPcmItem;

typedef struct OrbisAudiodecAuInfo {
	uint32_t unk1;
	void *unk2;
	uint32_t unk3;
} OrbisAudiodecAuInfo;

typedef struct OrbisAudiodecCtrl {
	void *unk1;
	void *unk2;
	OrbisAudiodecAuInfo *pAudioInfo;
	OrbisAudiodecPcmItem *pPcmStruct;
} OrbisAudiodecCtrl;
```

## Constantes (Audiodec.h)

```c
#define ORBIS_AUDIO_DEC_CODEC_AT9 0x0001U
#define ORBIS_AUDIO_DEC_CODEC_MP3 0x0002U
#define ORBIS_AUDIO_DEC_CODEC_M4AAC 0x0003U
```

## Fonctions avec prototype (Audiodec.h)

### sceAudiodecClearContext

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Audiodec.h` (line 35)
- Édition de liens: `-lSceAudiodec`
- NID: `6Vf9WTLDoss`

```c
int32_t sceAudiodecClearContext(int32_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudiodecCreateDecoder

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Audiodec.h` (line 37)
- Édition de liens: `-lSceAudiodec`
- NID: `O3f1sLMWRvs`

```c
int32_t sceAudiodecCreateDecoder(OrbisAudiodecCtrl *, uint32_t);
```

**Paramètres**

1. `non nommé` (`OrbisAudiodecCtrl *`)
2. `non nommé` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudiodecDecode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Audiodec.h` (line 39)
- Édition de liens: `-lSceAudiodec`
- NID: `KHXHMDLkILw`

```c
int32_t sceAudiodecDecode(int32_t, OrbisAudiodecCtrl *);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`OrbisAudiodecCtrl *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudiodecDeleteDecoder

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Audiodec.h` (line 43)
- Édition de liens: `-lSceAudiodec`
- NID: `Tp+ZEy69mLk`

```c
int32_t sceAudiodecDeleteDecoder(int32_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudiodecInitLibrary

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Audiodec.h` (line 45)
- Édition de liens: `-lSceAudiodec`
- NID: `VjhsmxpcezI`

```c
int32_t sceAudiodecInitLibrary(uint32_t decoderType);
```

Commentaire du header: setup a decoder

**Paramètres**

1. `decoderType` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

### sceAudiodecTermLibrary

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Audiodec.h` (line 47)
- Édition de liens: `-lSceAudiodec`
- NID: `h5jSB2QIDV0`

```c
int32_t sceAudiodecTermLibrary(uint32_t decoderType);
```

**Paramètres**

1. `decoderType` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Audiodec.h)

```text
sceAudiodecDecode2  +eFOGH-2A8M  -lSceAudiodec
```

