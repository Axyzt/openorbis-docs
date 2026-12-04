# orbis/Rtc.h

```c
#include <orbis/Rtc.h>
```

## Types (Rtc.h)

```c
typedef struct RealTick {
	uint64_t mytick;
} RealTick;

typedef struct TimeTable {
	uint16_t year;
	uint16_t month;
	uint16_t day;
	uint16_t hour;
	uint16_t minute;
	uint16_t second;
	uint16_t microsecond;
} TimeTable;
```

## Fonctions avec prototype (Rtc.h)

### sceRtcCheckValid

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 43)
- Édition de liens: `-lSceRtc`
- NID: `lPEBYdVX0XQ`

```c
int32_t sceRtcCheckValid(TimeTable *input);
```

**Paramètres**

1. `input` (`TimeTable *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcGetTick

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 51)
- Édition de liens: `-lSceRtc`
- NID: `8w-H19ip48I`

```c
int32_t sceRtcGetTick(const TimeTable *outTimeTable, RealTick *outTick);
```

**Paramètres**

1. `outTimeTable` (`const TimeTable *`)
2. `outTick` (`RealTick *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcSetTick

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 59)
- Édition de liens: `-lSceRtc`
- NID: `ueega6v3GUw`

```c
int32_t sceRtcSetTick(TimeTable *inputTimeTable, RealTick *inputTick);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddDays

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 68)
- Édition de liens: `-lSceRtc`
- NID: `NR1J0N7L2xY`

```c
int32_t sceRtcTickAddDays(TimeTable *inputTimeTable, RealTick *inputTick, int32_t days);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `days` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddHours

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 77)
- Édition de liens: `-lSceRtc`
- NID: `MDc5cd8HfCA`

```c
int32_t sceRtcTickAddHours(TimeTable *inputTimeTable, RealTick *inputTick, int32_t hours);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `hours` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddMicroseconds

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 86)
- Édition de liens: `-lSceRtc`
- NID: `XPIiw58C+GM`

```c
int32_t sceRtcTickAddMicroseconds(TimeTable *inputTimeTable, RealTick *inputTick, int64_t msecs);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `msecs` (`int64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddMinutes

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 95)
- Édition de liens: `-lSceRtc`
- NID: `mn-tf4QiFzk`

```c
int32_t sceRtcTickAddMinutes(TimeTable *inputTimeTable, RealTick *inputTick, int32_t mins);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `mins` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddMonths

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 104)
- Édition de liens: `-lSceRtc`
- NID: `CL6y9q-XbuQ`

```c
int32_t sceRtcTickAddMonths(TimeTable *inputTimeTable, RealTick *inputTick, int32_t months);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `months` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddSeconds

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 113)
- Édition de liens: `-lSceRtc`
- NID: `07O525HgICs`

```c
int32_t sceRtcTickAddSeconds(TimeTable *inputTimeTable, RealTick *inputTick, int64_t seconds);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `seconds` (`int64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddTicks

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 122)
- Édition de liens: `-lSceRtc`
- NID: `AqVMssr52Rc`

```c
int32_t sceRtcTickAddTicks(TimeTable *inputTimeTable, RealTick *inputTick, int64_t ticks);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `ticks` (`int64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddWeeks

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 131)
- Édition de liens: `-lSceRtc`
- NID: `gI4t194c2W8`

```c
int32_t sceRtcTickAddWeeks(TimeTable *inputTimeTable, RealTick *inputTick, int32_t weeks);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `weeks` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcTickAddYears

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 140)
- Édition de liens: `-lSceRtc`
- NID: `-5y2uJ62qS8`

```c
int32_t sceRtcTickAddYears(TimeTable *inputTimeTable, RealTick *inputTick, int32_t years);
```

**Paramètres**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `years` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 4250bf6

### sceRtcGetCurrentClockLocalTime

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/Rtc.h` (line 181)
- Édition de liens: `-lSceRtc`
- NID: `ZPD1YOKI+Kw`

```c
int32_t sceRtcGetCurrentClockLocalTime(TimeTable*);
```

Commentaire du header: 0x0        = OK 0x80B50002 = pointer is invalid needs more RE to fully understand

**Paramètres**

1. `non nommé` (`TimeTable*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, dd54d5f, 4250bf6

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (Rtc.h)

```text
sceRtcCompareTick  fNaZ4DbzHAE  -lSceRtc
sceRtcConvertLocalTimeToUtc  8Yr143yEnRo  -lSceRtc
sceRtcConvertUtcToLocalTime  M1TvFst-jrM  -lSceRtc
sceRtcFormatRFC2822  eiuobaF-hK4  -lSceRtc
sceRtcFormatRFC2822LocalTime  AxHBk3eat04  -lSceRtc
sceRtcFormatRFC3339  WJ3rqFwymew  -lSceRtc
sceRtcFormatRFC3339LocalTime  DwuHIlLGW8I  -lSceRtc
sceRtcGetCurrentAdNetworkTick  LN3Zcb72Q0c  -lSceRtc
sceRtcGetCurrentClock  8lfvnRMqwEM  -lSceRtc
sceRtcGetCurrentDebugNetworkTick  Ot1DE3gif84  -lSceRtc
sceRtcGetCurrentNetworkTick  zO9UL3qIINQ  -lSceRtc
sceRtcGetCurrentTick  18B2NS1y9UU  -lSceRtc
sceRtcGetDayOfWeek  CyIK-i4XdgQ  -lSceRtc
sceRtcGetDaysInMonth  3O7Ln8AqJ1o  -lSceRtc
sceRtcGetDosTime  E7AR4o7Ny7E  -lSceRtc
sceRtcGetTickResolution  jMNwqYr4R-k  -lSceRtc
sceRtcGetTime_t  BtqmpTRXHgk  -lSceRtc
sceRtcGetWin32FileTime  jfRO0uTjtzA  -lSceRtc
sceRtcIsLeapYear  Ug8pCwQvh0c  -lSceRtc
sceRtcParseDateTime  NxEI1KByvCI  -lSceRtc
sceRtcParseRFC3339  99bMGglFW3I  -lSceRtc
sceRtcSetConf  fFLgmNUpChg  -lSceRtc
sceRtcSetCurrentTick  d4fHLCGmY80  -lSceRtc
sceRtcSetDosTime  aYPCd1cChyg  -lSceRtc
sceRtcSetTime_t  bDEVVP4bTjQ  -lSceRtc
sceRtcSetWin32FileTime  n5JiAJXsbcs  -lSceRtc
```

