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

## Constants (Audiodec.h)

```c
#define ORBIS_AUDIO_DEC_CODEC_AT9 0x0001U
#define ORBIS_AUDIO_DEC_CODEC_MP3 0x0002U
#define ORBIS_AUDIO_DEC_CODEC_M4AAC 0x0003U
```

## Functions with a prototype (Audiodec.h)

### sceAudiodecClearContext

No written description: only the header declaration is known.

- Header: `orbis/Audiodec.h` (line 35)
- Link flag: `-lSceAudiodec`
- NID: `6Vf9WTLDoss`

```c
int32_t sceAudiodecClearContext(int32_t);
```

**Parameters**

1. `unnamed` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudiodecCreateDecoder

No written description: only the header declaration is known.

- Header: `orbis/Audiodec.h` (line 37)
- Link flag: `-lSceAudiodec`
- NID: `O3f1sLMWRvs`

```c
int32_t sceAudiodecCreateDecoder(OrbisAudiodecCtrl *, uint32_t);
```

**Parameters**

1. `unnamed` (`OrbisAudiodecCtrl *`)
2. `unnamed` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudiodecDecode

No written description: only the header declaration is known.

- Header: `orbis/Audiodec.h` (line 39)
- Link flag: `-lSceAudiodec`
- NID: `KHXHMDLkILw`

```c
int32_t sceAudiodecDecode(int32_t, OrbisAudiodecCtrl *);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`OrbisAudiodecCtrl *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudiodecDeleteDecoder

No written description: only the header declaration is known.

- Header: `orbis/Audiodec.h` (line 43)
- Link flag: `-lSceAudiodec`
- NID: `Tp+ZEy69mLk`

```c
int32_t sceAudiodecDeleteDecoder(int32_t);
```

**Parameters**

1. `unnamed` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudiodecInitLibrary

No written description: only the header declaration is known.

- Header: `orbis/Audiodec.h` (line 45)
- Link flag: `-lSceAudiodec`
- NID: `VjhsmxpcezI`

```c
int32_t sceAudiodecInitLibrary(uint32_t decoderType);
```

Header comment: setup a decoder

**Parameters**

1. `decoderType` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

### sceAudiodecTermLibrary

No written description: only the header declaration is known.

- Header: `orbis/Audiodec.h` (line 47)
- Link flag: `-lSceAudiodec`
- NID: `h5jSB2QIDV0`

```c
int32_t sceAudiodecTermLibrary(uint32_t decoderType);
```

**Parameters**

1. `decoderType` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Audiodec.h)

```text
sceAudiodecDecode2  +eFOGH-2A8M  -lSceAudiodec
```

