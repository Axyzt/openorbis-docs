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

## Functions with a prototype (Rtc.h)

### sceRtcCheckValid

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 43)
- Link flag: `-lSceRtc`
- NID: `lPEBYdVX0XQ`

```c
int32_t sceRtcCheckValid(TimeTable *input);
```

**Parameters**

1. `input` (`TimeTable *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcGetTick

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 51)
- Link flag: `-lSceRtc`
- NID: `8w-H19ip48I`

```c
int32_t sceRtcGetTick(const TimeTable *outTimeTable, RealTick *outTick);
```

**Parameters**

1. `outTimeTable` (`const TimeTable *`)
2. `outTick` (`RealTick *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcSetTick

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 59)
- Link flag: `-lSceRtc`
- NID: `ueega6v3GUw`

```c
int32_t sceRtcSetTick(TimeTable *inputTimeTable, RealTick *inputTick);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddDays

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 68)
- Link flag: `-lSceRtc`
- NID: `NR1J0N7L2xY`

```c
int32_t sceRtcTickAddDays(TimeTable *inputTimeTable, RealTick *inputTick, int32_t days);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `days` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddHours

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 77)
- Link flag: `-lSceRtc`
- NID: `MDc5cd8HfCA`

```c
int32_t sceRtcTickAddHours(TimeTable *inputTimeTable, RealTick *inputTick, int32_t hours);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `hours` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddMicroseconds

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 86)
- Link flag: `-lSceRtc`
- NID: `XPIiw58C+GM`

```c
int32_t sceRtcTickAddMicroseconds(TimeTable *inputTimeTable, RealTick *inputTick, int64_t msecs);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `msecs` (`int64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddMinutes

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 95)
- Link flag: `-lSceRtc`
- NID: `mn-tf4QiFzk`

```c
int32_t sceRtcTickAddMinutes(TimeTable *inputTimeTable, RealTick *inputTick, int32_t mins);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `mins` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddMonths

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 104)
- Link flag: `-lSceRtc`
- NID: `CL6y9q-XbuQ`

```c
int32_t sceRtcTickAddMonths(TimeTable *inputTimeTable, RealTick *inputTick, int32_t months);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `months` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddSeconds

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 113)
- Link flag: `-lSceRtc`
- NID: `07O525HgICs`

```c
int32_t sceRtcTickAddSeconds(TimeTable *inputTimeTable, RealTick *inputTick, int64_t seconds);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `seconds` (`int64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddTicks

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 122)
- Link flag: `-lSceRtc`
- NID: `AqVMssr52Rc`

```c
int32_t sceRtcTickAddTicks(TimeTable *inputTimeTable, RealTick *inputTick, int64_t ticks);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `ticks` (`int64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddWeeks

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 131)
- Link flag: `-lSceRtc`
- NID: `gI4t194c2W8`

```c
int32_t sceRtcTickAddWeeks(TimeTable *inputTimeTable, RealTick *inputTick, int32_t weeks);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `weeks` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcTickAddYears

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 140)
- Link flag: `-lSceRtc`
- NID: `-5y2uJ62qS8`

```c
int32_t sceRtcTickAddYears(TimeTable *inputTimeTable, RealTick *inputTick, int32_t years);
```

**Parameters**

1. `inputTimeTable` (`TimeTable *`)
2. `inputTick` (`RealTick *`)
3. `years` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 4250bf6

### sceRtcGetCurrentClockLocalTime

No written description: only the header declaration is known.

- Header: `orbis/Rtc.h` (line 181)
- Link flag: `-lSceRtc`
- NID: `ZPD1YOKI+Kw`

```c
int32_t sceRtcGetCurrentClockLocalTime(TimeTable*);
```

Header comment: 0x0        = OK 0x80B50002 = pointer is invalid needs more RE to fully understand

**Parameters**

1. `unnamed` (`TimeTable*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, dd54d5f, 4250bf6

## Symbols without a prototype (declared void name(); parameters and return type unknown) (Rtc.h)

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

