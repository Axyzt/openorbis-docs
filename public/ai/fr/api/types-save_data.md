# orbis/_types/save_data.h

```c
#include <orbis/_types/save_data.h>
```

## Types (_types/save_data.h)

```c
typedef uint32_t OrbisSaveDataSortKey;

typedef uint32_t OrbisSaveDataSortOrder;

typedef uint64_t OrbisSaveDataBlocks;

typedef struct OrbisSaveDataFingerprint {
	char data[ORBIS_SAVE_DATA_FINGERPRINT_DATA_SIZE];
	char padding[15];
} OrbisSaveDataFingerprint;

typedef struct OrbisSaveDataDirName {
	char data[ORBIS_SAVE_DATA_DIRNAME_DATA_MAXSIZE];
} OrbisSaveDataDirName;

typedef struct OrbisSaveDataTitleId {
	char data[ORBIS_SAVE_DATA_TITLE_ID_DATA_SIZE];
	char padding[6];
} OrbisSaveDataTitleId;

typedef struct OrbisSaveDataMountPoint {
    char data[ORBIS_SAVE_DATA_MOUNT_POINT_DATA_MAXSIZE];
} OrbisSaveDataMountPoint;

typedef struct OrbisSaveDataMountInfo {
	uint64_t blocks;
	uint64_t freeBlocks;
	uint8_t reserved[32];
} OrbisSaveDataMountInfo;

typedef struct __attribute__((packed)) OrbisSaveDataMount
{
	int32_t userId;
	int32_t unknown1;
	const char *titleId;
	const char *dirName;
	const char *fingerprint;
	uint64_t blocks;
	uint32_t mountMode;
	uint8_t reserved[36];
} OrbisSaveDataMount;

typedef struct __attribute__((packed)) OrbisSaveDataMountResult
{
	char mountPathName[ORBIS_SAVE_DATA_MOUNT_POINT_DATA_MAXSIZE];
	uint64_t requiredBlocks;
	uint32_t progress;
	uint8_t reserved[32];
} OrbisSaveDataMountResult;

typedef struct OrbisSaveDataDelete
{
	int32_t userId;
	int32_t unknown1;
	const OrbisSaveDataTitleId *titleId;
	const OrbisSaveDataDirName *dirName;
	uint32_t unused;
	uint8_t reserved[32];
	int32_t unknown2;
} OrbisSaveDataDelete;

typedef struct __attribute__((packed)) OrbisSaveDataParam
{
    char title[ORBIS_SAVE_DATA_TITLE_MAXSIZE];
    char subtitle[ORBIS_SAVE_DATA_SUBTITLE_MAXSIZE];
    char details[ORBIS_SAVE_DATA_DETAIL_MAXSIZE];
    uint32_t userParam;
    uint32_t unknown1;
    time_t mtime;
    char unknown2[0x20];
} OrbisSaveDataParam;

typedef struct OrbisSaveDataMount2 {
	int32_t userId;
	uint32_t unk1;
	const OrbisSaveDataDirName *dirName;
	uint64_t blocks;
	uint32_t mountMode;
	uint8_t reserved[32];
	uint32_t unk2;
} OrbisSaveDataMount2;

typedef struct OrbisSaveDataIcon {
	void *buf;
	size_t bufSize;
	size_t dataSize;
	uint8_t reserved[32];
} OrbisSaveDataIcon;

typedef struct OrbisSaveDataDirNameSearchCond {
	int32_t userId;
	int :32;
	const OrbisSaveDataTitleId *titleId;
	const OrbisSaveDataDirName *dirName;
	OrbisSaveDataSortKey key;
	OrbisSaveDataSortOrder order;
	uint8_t reserved[32];
} OrbisSaveDataDirNameSearchCond;

typedef struct OrbisSaveDataSearchInfo {
	OrbisSaveDataBlocks blocks;
	OrbisSaveDataBlocks freeBlocks;
	uint8_t reserved[32];
} OrbisSaveDataSearchInfo;

typedef struct OrbisSaveDataDirNameSearchResult {
	uint32_t hitNum;
	int :32;
	OrbisSaveDataDirName *dirNames;
	uint32_t dirNamesNum;
	uint32_t setNum;
	OrbisSaveDataParam *params;
	OrbisSaveDataSearchInfo *infos;
	uint8_t reserved[12];
	int :32;
} OrbisSaveDataDirNameSearchResult;
```

## Constantes (_types/save_data.h)

```c
#define ORBIS_SAVE_DATA_MOUNT_MODE_RDONLY 1
#define ORBIS_SAVE_DATA_MOUNT_MODE_RDWR 2
#define ORBIS_SAVE_DATA_MOUNT_MODE_CREATE 4
#define ORBIS_SAVE_DATA_MOUNT_MODE_DESTRUCT_OFF 8
#define ORBIS_SAVE_DATA_MOUNT_MODE_COPY_ICON 16
#define ORBIS_SAVE_DATA_MOUNT_MODE_CREATE2 32
#define ORBIS_SAVE_DATA_PARAM_TYPE_ALL 0
#define ORBIS_SAVE_DATA_PARAM_TYPE_TITLE 1
#define ORBIS_SAVE_DATA_PARAM_TYPE_SUB_TITLE 2
#define ORBIS_SAVE_DATA_PARAM_TYPE_DETAIL 3
#define ORBIS_SAVE_DATA_PARAM_TYPE_USER_PARAM 4
#define ORBIS_SAVE_DATA_MOUNT_MAX_COUNT 16
#define ORBIS_SAVE_DATA_DIRNAME_MAX_COUNT 1024
#define ORBIS_SAVE_DATA_ICON_WIDTH 228
#define ORBIS_SAVE_DATA_ICON_HEIGHT 128
#define ORBIS_SAVE_DATA_ICON_FILE_MAXSIZE 116736
#define ORBIS_SAVE_DATA_BLOCK_SIZE 32768
#define ORBIS_SAVE_DATA_BLOCKS_MIN2 96
#define ORBIS_SAVE_DATA_BLOCKS_MAX 32768
#define ORBIS_SAVE_DATA_MEMORY_MAXSIZE3 33554432
#define ORBIS_SAVE_DATA_MEMORY_SETUP_MAX_COUNT 4
#define ORBIS_SAVE_DATA_MEMORY_DATANUM_MAX_COUNT 5
#define ORBIS_SAVE_DATA_TITLE_ID_DATA_SIZE 10
#define ORBIS_SAVE_DATA_DIRNAME_DATA_MAXSIZE 32
#define ORBIS_SAVE_DATA_MOUNT_POINT_DATA_MAXSIZE 16
#define ORBIS_SAVE_DATA_FINGERPRINT_DATA_SIZE 65
#define ORBIS_SAVE_DATA_TITLE_MAXSIZE 128
#define ORBIS_SAVE_DATA_SUBTITLE_MAXSIZE 128
#define ORBIS_SAVE_DATA_DETAIL_MAXSIZE 1024
```

