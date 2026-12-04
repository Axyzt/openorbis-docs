# orbis/libkernel.h

```c
#include <orbis/libkernel.h>
```

## Types (libkernel.h)

```c
struct Proc_Stats
{
	int32_t lo_data;								//0x00
	uint32_t td_tid;						//0x04
	OrbisKernelTimespec user_cpu_usage_time;	//0x08
	OrbisKernelTimespec system_cpu_usage_time;  //0x18
}; //0x28
```

## Functions with a prototype (libkernel.h)

### sceKernelDebugOutText

Writes text to the kernel debug output.

- Header: `orbis/libkernel.h` (line 27)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `9JYNqN6jAKI`

```c
int32_t sceKernelDebugOutText(int32_t dbg_channel, const char* text, ...);
```

**Parameters**

1. `dbg_channel` (`int32_t`): Channel.
2. `text` (`const char*`): Format string.
3. `...` (`...`): Format arguments.

**Return value**: `int32_t`

**Usage in the samples**

`samples/trophies/trophies/util.h:32`

```cpp
	vsprintf(MessageBuf, FMT, args);
	va_end(args);

	sceKernelDebugOutText(0, MessageBuf);
}
```


**Commits that changed the declaration**: b48ec8d, dc17515

### sceKernelGetThreadName

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 29)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4vkZwDJbMx0`

```c
int32_t sceKernelGetThreadName(uint32_t id, char* out);
```

**Parameters**

1. `id` (`uint32_t`)
2. `out` (`char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, dc17515

### sceKernelGetCpuUsage

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 31)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `ssmH9nMYO4o`

```c
int32_t sceKernelGetCpuUsage(struct Proc_Stats* out, int32_t* size);
```

**Parameters**

1. `out` (`struct Proc_Stats*`)
2. `size` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, c55b375, dc17515

### sceKernelGetCpuFrequency

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 33)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `iUohlUDiGac`

```c
int32_t sceKernelGetCpuFrequency();
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, fb8ec09

### sceKernelAddFileEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 35)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `cG3t15OK4Ow`

```c
int32_t sceKernelAddFileEvent(OrbisKernelEqueue, int32_t, int32_t, void*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelAddReadEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 39)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `VHCS3rCd0PM`

```c
int32_t sceKernelAddReadEvent(OrbisKernelEqueue, int32_t, size_t, void*);
```

Header comment: Empty Comment - need to port OrbisKernelTimespec int32_t sceKernelAddHRTimerEvent(OrbisKernelEqueue, int32_t, OrbisKernelTimespec*, void*);

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`size_t`)
4. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddTimerEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 41)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `57ZK+ODEXWY`

```c
int32_t sceKernelAddTimerEvent(OrbisKernelEqueue, int32_t, OrbisKernelUseconds, void*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`OrbisKernelUseconds`)
4. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddUserEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 43)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4R6-OvI2cEA`

```c
int32_t sceKernelAddUserEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddUserEventEdge

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 45)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `WDszmSbWuDk`

```c
int32_t sceKernelAddUserEventEdge(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddWriteEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 47)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `R-tyYMpYaxY`

```c
int32_t sceKernelAddWriteEvent(OrbisKernelEqueue, int32_t, size_t, void*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`size_t`)
4. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAllocateDirectMemory

Reserves direct (physical) memory, to be mapped afterwards.

- Header: `orbis/libkernel.h` (line 49)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `rTXw65xmLIA`

```c
int32_t sceKernelAllocateDirectMemory(off_t, off_t, size_t, size_t, int32_t, off_t*);
```

**Parameters**

1. `searchStart` (`off_t`): Search range start.
2. `searchEnd` (`off_t`): End, usually sceKernelGetDirectMemorySize().
3. `length` (`size_t`): Requested size.
4. `alignment` (`size_t`): Alignment (0x200000 in Scene2D).
5. `memoryType` (`int32_t`): Memory type; Scene2D passes 3 (ORBIS_KERNEL_WC_GARLIC).
6. `physicalAddr` (`off_t*`): Output: physical address.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/graphics.cpp:119`

```cpp
	this->directMemAllocationSize = (size + alignment - 1) / alignment * alignment;
	
	// Allocate memory for display buffer
	rc = sceKernelAllocateDirectMemory(0, sceKernelGetDirectMemorySize(), this->directMemAllocationSize, alignment, 3, &this->directMemOff);
	
	if(rc < 0)
	{
```


**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, video-2d

### sceKernelAllocateMainDirectMemory

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 51)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `B+vc2AO2Zrc`

```c
int32_t sceKernelAllocateMainDirectMemory(size_t, size_t, int32_t, off_t*);
```

**Parameters**

1. `unnamed` (`size_t`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`off_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAvailableDirectMemorySize

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 53)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `C0f7TJcbfac`

```c
int32_t sceKernelAvailableDirectMemorySize(off_t, off_t, size_t, off_t, size_t);
```

**Parameters**

1. `unnamed` (`off_t`)
2. `unnamed` (`off_t`)
3. `unnamed` (`size_t`)
4. `unnamed` (`off_t`)
5. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelAvailableFlexibleMemorySize

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 55)
- Link flag: `-lkernel`, `-lkernel_avlfmem`, `-lkernel_sys`
- NID: `aNz11fnnzi4`

```c
int32_t sceKernelAvailableFlexibleMemorySize(size_t*);
```

**Parameters**

1. `unnamed` (`size_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelBatchMap

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 59)
- Link flag: `-lkernel`, `-lkernel_pre250mmap`, `-lkernel_sys`
- NID: `2SKEx6bSq-4`

```c
int32_t sceKernelBatchMap(void*, int, int*);
```

**Parameters**

1. `unnamed` (`void*`)
2. `unnamed` (`int`)
3. `unnamed` (`int*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelBatchMap2

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 61)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `kBJzF8x4SyE`

```c
int32_t sceKernelBatchMap2(void*, int, int*, int);
```

**Parameters**

1. `unnamed` (`void*`)
2. `unnamed` (`int`)
3. `unnamed` (`int*`)
4. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelCancelEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 63)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `PZku4ZrXJqg`

```c
int32_t sceKernelCancelEventFlag(OrbisKernelEventFlag, uint64_t, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag`)
2. `unnamed` (`uint64_t`)
3. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCancelSema

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 65)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4DM06U2BNEY`

```c
int32_t sceKernelCancelSema(OrbisKernelSema, int32_t, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisKernelSema`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCheckedReleaseDirectMemory

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 67)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `hwVSPCmp5tM`

```c
void sceKernelCheckedReleaseDirectMemory(off_t memstart, size_t memlen);
```

**Parameters**

1. `memstart` (`off_t`)
2. `memlen` (`size_t`)

**Return value**: `void`

**Commits that changed the declaration**: 3e6556f, d515929, 07bd286, 4250bf6

### sceKernelCheckReachability

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 69)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `uWyW3v98sU4`

```c
int sceKernelCheckReachability(char*);
```

**Parameters**

1. `unnamed` (`char*`)

**Return value**: `int`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelChmod

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 71)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `fgIsQ10xYVA`

```c
int32_t sceKernelChmod(const char *path, OrbisKernelMode mode);
```

**Parameters**

1. `path` (`const char *`)
2. `mode` (`OrbisKernelMode`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelClearEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 73)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `7uhBFWRAS60`

```c
int32_t sceKernelClearEventFlag(OrbisKernelEventFlag, uint64_t);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag`)
2. `unnamed` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelClose

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 81)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `UK2Tl2DWUns`

```c
int32_t sceKernelClose(int32_t);
```

**Parameters**

1. `unnamed` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCloseEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 83)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `s9-RaxukuzQ`

```c
int32_t sceKernelCloseEventFlag(void* event);
```

**Parameters**

1. `event` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, f071a1c, d515929, 07bd286, 4250bf6

### sceKernelCreateEqueue

Creates a named event queue.

- Header: `orbis/libkernel.h` (line 91)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `D0OdFMjp46I`

```c
int32_t sceKernelCreateEqueue(OrbisKernelEqueue*, const char*);
```

**Parameters**

1. `eq` (`OrbisKernelEqueue*`): Output: queue.
2. `name` (`const char*`): Name.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/graphics.cpp:77`

```cpp

bool Scene2D::initFlipQueue()
{
	int rc = sceKernelCreateEqueue(&flipQueue, "homebrew flip queue");
	
	if(rc < 0)
		return false;
```


**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, video-2d

### sceKernelCreateEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 93)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BpFoboUJoZU`

```c
int32_t sceKernelCreateEventFlag(OrbisKernelEventFlag*, const char*, uint32_t, uint64_t, const OrbisKernelEventFlagOptParam*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag*`)
2. `unnamed` (`const char*`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`uint64_t`)
5. `unnamed` (`const OrbisKernelEventFlagOptParam*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCreateSema

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 95)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `188x57JYp0g`

```c
int32_t sceKernelCreateSema(OrbisKernelSema*, const char*, uint32_t, int32_t, int32_t, const OrbisKernelSemaOptParam*);
```

**Parameters**

1. `unnamed` (`OrbisKernelSema*`)
2. `unnamed` (`const char*`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`int32_t`)
6. `unnamed` (`const OrbisKernelSemaOptParam*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteEqueue

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 105)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `jpFjmgAC5AE`

```c
int32_t sceKernelDeleteEqueue(OrbisKernelEqueue);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 107)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `8mql9OcQnd4`

```c
int32_t sceKernelDeleteEventFlag(OrbisKernelEventFlag);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteFileEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 109)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `UmXngHKB6is`

```c
int32_t sceKernelDeleteFileEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteHRTimerEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 111)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `J+LF6LwObXU`

```c
int32_t sceKernelDeleteHRTimerEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteReadEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 113)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `JxJ4tfgKlXA`

```c
int32_t sceKernelDeleteReadEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteSema

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 115)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `R1Jvn8bSCW8`

```c
int32_t sceKernelDeleteSema(OrbisKernelSema);
```

**Parameters**

1. `unnamed` (`OrbisKernelSema`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteTimerEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 117)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `YWQFUyXIVdU`

```c
int32_t sceKernelDeleteTimerEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteUserEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 119)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `LJDwdSNTnDg`

```c
int32_t sceKernelDeleteUserEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteWriteEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 121)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `cBGTk8S92XM`

```c
int32_t sceKernelDeleteWriteEvent(OrbisKernelEqueue, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDirectMemoryQuery

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 123)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BHouLQzh0X0`

```c
int32_t sceKernelDirectMemoryQuery(off_t, int32_t, void *, size_t);
```

**Parameters**

1. `unnamed` (`off_t`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`void *`)
4. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDlsym

Resolves the address of a symbol exported by a module.

- Header: `orbis/libkernel.h` (line 125)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `LwG8g3niqwA`

```c
int32_t sceKernelDlsym(int32_t handle, const char *symbol, void **address);
```

**Parameters**

1. `handle` (`int32_t`): Module handle.
2. `symbol` (`const char *`): Exact name (mangled for C++).
3. `address` (`void **`): Output: address.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/using_library/using_library/main.cpp:22`

```cpp

    // Open the library and resolve symbols
    exampleLib = sceKernelLoadStartModule("/app0/sce_module/libExample.prx", 0, NULL, 0, 0, 0);
    rv = sceKernelDlsym(exampleLib, "_Z19testLibraryFunctionPcmi", (void**)&testLibraryFunction);

    printf("Opened exampleLib: %d | Jumping to %p\n", exampleLib, testLibraryFunction);
```


**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, prx-libraries

### sceKernelFchmod

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 135)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `UtszJWHrDcA`

```c
int32_t sceKernelFchmod(int32_t, OrbisKernelMode);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`OrbisKernelMode`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFcntl

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 137)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `SoZkxZkCHaw`

```c
int32_t sceKernelFcntl(int32_t, int32_t, ...);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`...`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFstat

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 141)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `kBwCPsYX-m4`

```c
int32_t sceKernelFstat(int32_t, OrbisKernelStat*);
```

Header comment: Get stats from a descriptor

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`OrbisKernelStat*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, dd54d5f, d515929, 07bd286, 4250bf6

### sceKernelFsync

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 143)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `fTx66l5iWIA`

```c
int32_t sceKernelFsync(int32_t);
```

**Parameters**

1. `unnamed` (`int32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFtruncate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 145)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `VW3TVZiM4-E`

```c
int32_t sceKernelFtruncate(int32_t, off_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`off_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFutimes

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 147)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `NLq2b1jOaN0`

```c
int32_t sceKernelFutimes(int32_t, const OrbisKernelTimeval *);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const OrbisKernelTimeval *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetAppInfo

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 151)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `G-MYv5erXaU`

```c
int32_t sceKernelGetAppInfo(pid_t pid, OrbisAppInfo* info);
```

**Parameters**

1. `pid` (`pid_t`)
2. `info` (`OrbisAppInfo*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, e289142, d515929, 07bd286, 4250bf6

### sceKernelGetCpumode

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 159)
- Link flag: `-lkernel`, `-lkernel_cpumode`, `-lkernel_sys`
- NID: `VOx8NGmHXTs`

```c
int32_t sceKernelGetCpumode(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetCurrentCpu

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 161)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `g0VTBxfJyu0`

```c
int32_t sceKernelGetCurrentCpu(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetdents

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 165)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `j2AIqSqJP0w`

```c
int32_t sceKernelGetdents(int32_t, char *, int);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`char *`)
3. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetDirectMemorySize

Returns the direct memory size.

- Header: `orbis/libkernel.h` (line 167)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `pO96TwzOm5E`

```c
size_t sceKernelGetDirectMemorySize();
```

**Return value**: `size_t` : Size in bytes.

**Usage in the samples**

`samples/_common/graphics.cpp:119`

```cpp
	this->directMemAllocationSize = (size + alignment - 1) / alignment * alignment;
	
	// Allocate memory for display buffer
	rc = sceKernelAllocateDirectMemory(0, sceKernelGetDirectMemorySize(), this->directMemAllocationSize, alignment, 3, &this->directMemOff);
	
	if(rc < 0)
	{
```


**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelGetDirectMemoryType

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 169)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BC+OG5m9+bw`

```c
int32_t sceKernelGetDirectMemoryType(off_t, int32_t *, off_t *, off_t *);
```

**Parameters**

1. `unnamed` (`off_t`)
2. `unnamed` (`int32_t *`)
3. `unnamed` (`off_t *`)
4. `unnamed` (`off_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetdirentries

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 171)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `taRWhTJFTgE`

```c
int32_t sceKernelGetdirentries(int32_t, char *, int32_t, int64_t *);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`char *`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int64_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 2a40bce, b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventData

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 173)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `kwGyyjohI50`

```c
intptr_t sceKernelGetEventData(const OrbisKernelEvent*);
```

**Parameters**

1. `unnamed` (`const OrbisKernelEvent*`)

**Return value**: `intptr_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetEventError

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 175)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Uu-iDFC9aUc`

```c
int32_t sceKernelGetEventError(const OrbisKernelEvent*);
```

**Parameters**

1. `unnamed` (`const OrbisKernelEvent*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventFflags

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 177)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Q0qr9AyqJSk`

```c
uint32_t sceKernelGetEventFflags(const OrbisKernelEvent*);
```

**Parameters**

1. `unnamed` (`const OrbisKernelEvent*`)

**Return value**: `uint32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventFilter

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 179)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `23CPPI1tyBY`

```c
int32_t sceKernelGetEventFilter(const OrbisKernelEvent*);
```

**Parameters**

1. `unnamed` (`const OrbisKernelEvent*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventId

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 181)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `mJ7aghmgvfc`

```c
uintptr_t sceKernelGetEventId(const OrbisKernelEvent*);
```

**Parameters**

1. `unnamed` (`const OrbisKernelEvent*`)

**Return value**: `uintptr_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetEventUserData

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 183)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `vz+pg2zdopI`

```c
void* sceKernelGetEventUserData(const OrbisKernelEvent*);
```

**Parameters**

1. `unnamed` (`const OrbisKernelEvent*`)

**Return value**: `void*`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetFsSandboxRandomWord

Returns the sandbox's random word, used to build system library paths.

- Header: `orbis/libkernel.h` (line 185)
- Link flag: `-lkernel`, `-lkernel_psmkit`, `-lkernel_sys`
- NID: `JGfTMBOdUJo`

```c
const char * sceKernelGetFsSandboxRandomWord(void);
```

Header comment: returns sandbox random word - used to load system modules by filepath.

**Return value**: `const char *` : C string.

**Usage in the samples**

`samples/piglet/piglet/PigletApplication.cpp:53`

```cpp
        int mstart_ret{0};

        // komu ne pohui stav'te laik...
        std::string prefix{sceKernelGetFsSandboxRandomWord()};
        prefix = "/" + prefix + "/common/lib/";

        // TODO: we don't need the prefix?
```


**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetGPI

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 187)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4oXYe9Xmk0Q`

```c
uint64_t sceKernelGetGPI(void);
```

**Return value**: `uint64_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetIdPs

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 191)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `lZG-WlKxRqQ`

```c
void sceKernelGetIdPs(void* ret);
```

**Parameters**

1. `ret` (`void*`)

**Return value**: `void`

**Commits that changed the declaration**: 4b9810b, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfo

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 195)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `kUpgrXIrz7Q`

```c
int32_t sceKernelGetModuleInfo(OrbisKernelModule handle, OrbisKernelModuleInfo* info);
```

**Parameters**

1. `handle` (`OrbisKernelModule`)
2. `info` (`OrbisKernelModuleInfo*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfoForUnwind

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 197)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `RpQJJVKTiFM`

```c
int32_t sceKernelGetModuleInfoForUnwind(void* addr, uint32_t flags, OrbisKernelModuleInfoForUnwind* info);
```

**Parameters**

1. `addr` (`void*`)
2. `flags` (`uint32_t`)
3. `info` (`OrbisKernelModuleInfoForUnwind*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfoFromAddr

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 199)
- Link flag: `-lkernel`, `-lkernel_psmkit`, `-lkernel_sys`
- NID: `f7KBOafysXo`

```c
int32_t sceKernelGetModuleInfoFromAddr(void* addr, uint32_t flags, OrbisKernelModuleInfoEx* info);
```

**Parameters**

1. `addr` (`void*`)
2. `flags` (`uint32_t`)
3. `info` (`OrbisKernelModuleInfoEx*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfoInternal

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 201)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `HZO7xOos4xc`

```c
int32_t sceKernelGetModuleInfoInternal(OrbisKernelModule handle, OrbisKernelModuleInfoEx* info);
```

**Parameters**

1. `handle` (`OrbisKernelModule`)
2. `info` (`OrbisKernelModuleInfoEx*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelGetModuleList

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 203)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `IuxnUuXk6Bg`

```c
int32_t sceKernelGetModuleList(OrbisKernelModule *array, size_t size, size_t *available);
```

**Parameters**

1. `array` (`OrbisKernelModule *`)
2. `size` (`size_t`)
3. `available` (`size_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, d515929, 07bd286, 4250bf6

### sceKernelGetOpenPsIdForSystem

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 205)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `ul57hvm6mBc`

```c
int32_t sceKernelGetOpenPsIdForSystem(void* ret);
```

**Parameters**

1. `ret` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, a8e5842, d515929, 07bd286, 4250bf6

### sceKernelGetPageTableStats

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 207)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `tZ2yplY8MBY`

```c
int32_t sceKernelGetPageTableStats(int32_t *, int32_t*, int32_t*, int32_t*);
```

**Parameters**

1. `unnamed` (`int32_t *`)
2. `unnamed` (`int32_t*`)
3. `unnamed` (`int32_t*`)
4. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetProcessTime

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 209)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4J2sUJmuHZQ`

```c
uint64_t sceKernelGetProcessTime(void);
```

**Return value**: `uint64_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetProcessTimeCounter

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 211)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `fgxnMeTNUtY`

```c
uint64_t sceKernelGetProcessTimeCounter(void);
```

**Return value**: `uint64_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetProcessTimeCounterFrequency

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 213)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BNowx2l588E`

```c
uint64_t sceKernelGetProcessTimeCounterFrequency(void);
```

**Return value**: `uint64_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelGetPrtAperture

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 217)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `L0v2Go5jOuM`

```c
int32_t sceKernelGetPrtAperture(int32_t, void **, size_t *);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`void **`)
3. `unnamed` (`size_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetSystemSwVersion

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 223)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Mv1zUObHvXI`

```c
int32_t sceKernelGetSystemSwVersion(OrbisKernelSwVersion *version);
```

**Parameters**

1. `version` (`OrbisKernelSwVersion *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGettimeofday

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 225)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `ejekcaNQNq0`

```c
int32_t sceKernelGettimeofday(OrbisKernelTimeval *timeValue);
```

**Parameters**

1. `timeValue` (`OrbisKernelTimeval *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetTscFrequency

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 229)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1j3S3n-tTW4`

```c
uint64_t sceKernelGetTscFrequency(void);
```

**Return value**: `uint64_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelHasNeoMode

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 231)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `rNRtm1uioyY`

```c
int32_t sceKernelHasNeoMode(void);
```

Header comment: Empty Comment - needs reversed (only guessed, compared to other functions like it)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelHwHasOpticalOut

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 233)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `l-zbaxNzruE`

```c
int32_t sceKernelHwHasOpticalOut(void);
```

Header comment: Empty Comment - needs reversed (only guessed, compared to other functions like it)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIccSetBuzzer

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 259)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `iBQ2omlTuls`

```c
void sceKernelIccSetBuzzer(int32_t mode);
```

**Parameters**

1. `mode` (`int32_t`)

**Return value**: `void`

**Commits that changed the declaration**: b48ec8d, edcd33f, d515929, 07bd286, 4250bf6

### sceKernelIsAuthenticNeo

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 267)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `cbn9Di01j0k`

```c
int32_t sceKernelIsAuthenticNeo(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsCEX

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 269)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `8aCOCGoRkUI`

```c
int32_t sceKernelIsCEX(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsDevKit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 271)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `QNjGUdj1HPM`

```c
int32_t sceKernelIsDevKit(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsGenuineN

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 273)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `u3h77G+tFVc`

```c
int32_t sceKernelIsGenuineN(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsInSandbox

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 275)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `xeu-pV8wkKs`

```c
int32_t sceKernelIsInSandbox(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsKratos

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 277)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `miPa6vSAqos`

```c
int32_t sceKernelIsKratos(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsNeoMode

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 279)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `WslcK1FQcGI`

```c
int32_t sceKernelIsNeoMode(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsStack

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 281)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `yDBwVAolDgg`

```c
int32_t sceKernelIsStack(void *, void **, void **);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`void **`)
3. `unnamed` (`void **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsTestKit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 283)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1CVP7E-WFKk`

```c
int32_t sceKernelIsTestKit(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLoadStartModule

Loads a .prx/.sprx module and runs its module_start.

- Header: `orbis/libkernel.h` (line 293)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `wzvqT4UqKX8`

```c
uint32_t sceKernelLoadStartModule(const char *, size_t, const void *, uint32_t, void *, void *);
```

**Parameters**

1. `path` (`const char *`): Path, e.g. /app0/sce_module/lib.prx.
2. `argc` (`size_t`): Argument size (0).
3. `argv` (`const void *`): Arguments (NULL).
4. `flags` (`uint32_t`): 0.
5. `option` (`void *`): 0 / NULL.
6. `result` (`void *`): Value returned by module_start, optional.

**Return value**: `uint32_t` : Module handle. Declared unsigned in the header: store it in an int to test negative errors.

**Usage in the samples**

`samples/piglet/piglet/PigletApplication.cpp:65`

```cpp
        std::string pigletname{prefix + "libScePigletv2VSH.sprx"};
        std::string precompiledname{prefix + "libScePrecompiledShaders.sprx"};

        piglet = static_cast<int32_t>(sceKernelLoadStartModule(pigletname.c_str(), 0, nullptr, 0, nullptr, &mstart_ret));
        if (piglet < ORBIS_OK) {
            std::cerr << "Failed to load the Piglet module, err=0x" << std::hex << piglet << std::endl;
            goto err;
```

`samples/piglet/piglet/PigletApplication.cpp:73`

```cpp

        std::cout << "Piglet module_start() = " << mstart_ret << std::endl;

        precompiledprx = static_cast<int32_t>(sceKernelLoadStartModule(precompiledname.c_str(), 0, nullptr, 0, nullptr, &mstart_ret));
        if (precompiledprx < ORBIS_OK) {
            std::cerr << "Failed to load the Precompiled Shaders module, err=0x" << std::hex << precompiledprx << std::endl;
            goto err;
```

+ `samples/using_library/using_library/main.cpp:21`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, prx-libraries

### sceKernelLseek

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 295)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `oib76F-12fk`

```c
off_t sceKernelLseek(int32_t, off_t, int);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`off_t`)
3. `unnamed` (`int`)

**Return value**: `off_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsAllocateBlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 297)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `LFbwY8r50o8`

```c
int32_t sceKernelLwfsAllocateBlock(int32_t, off_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`off_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsLseek

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 299)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `s2PjRq4By9U`

```c
off_t sceKernelLwfsLseek(int32_t, off_t, int);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`off_t`)
3. `unnamed` (`int`)

**Return value**: `off_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsSetAttribute

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 301)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `T4osaR3EDkI`

```c
int32_t sceKernelLwfsSetAttribute(int32_t, int);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsWrite

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 303)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `FNigDX9ue0g`

```c
ssize_t sceKernelLwfsWrite(int32_t, const void *, size_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const void *`)
3. `unnamed` (`size_t`)

**Return value**: `ssize_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapDirectMemory

Maps direct memory into virtual address space.

- Header: `orbis/libkernel.h` (line 305)
- Link flag: `-lkernel`, `-lkernel_pre250mmap`, `-lkernel_sys`
- NID: `L-Q3LEjIbgA`

```c
int32_t sceKernelMapDirectMemory(void**, size_t, int32_t, int32_t, off_t, size_t);
```

**Parameters**

1. `addr` (`void**`): In/out: virtual address.
2. `length` (`size_t`): Size.
3. `protections` (`int32_t`): ORBIS_KERNEL_PROT_* bits; 0x33 = CPU and GPU read and write.
4. `flags` (`int32_t`): 0 in the sample.
5. `physicalAddr` (`off_t`): Address from the allocation.
6. `alignment` (`size_t`): Alignment.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/graphics.cpp:128`

```cpp
	}
	
	// Map the direct memory
	rc = sceKernelMapDirectMemory(&this->videoMem, this->directMemAllocationSize, 0x33, 0, this->directMemOff, alignment);
	
	if(rc < 0)
	{
```


**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelMapDirectMemory2

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 307)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BQQniolj9tQ`

```c
int32_t sceKernelMapDirectMemory2(void **, size_t, int32_t, int32_t, int32_t, off_t, size_t);
```

**Parameters**

1. `unnamed` (`void **`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`int32_t`)
6. `unnamed` (`off_t`)
7. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapFlexibleMemory

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 309)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `IWIBBdTHit4`

```c
int32_t sceKernelMapFlexibleMemory(void **, size_t, int32_t, int);
```

**Parameters**

1. `unnamed` (`void **`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapNamedDirectMemory

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 311)
- Link flag: `-lkernel`, `-lkernel_pre250mmap`, `-lkernel_sys`
- NID: `NcaWUxfMNIQ`

```c
int32_t sceKernelMapNamedDirectMemory(void **, size_t, int32_t, int32_t, off_t, size_t, const char *);
```

**Parameters**

1. `unnamed` (`void **`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`off_t`)
6. `unnamed` (`size_t`)
7. `unnamed` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapNamedFlexibleMemory

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 313)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `mL8NDH86iQI`

```c
int32_t sceKernelMapNamedFlexibleMemory(void **, size_t, int32_t, int32_t, const char *);
```

**Parameters**

1. `unnamed` (`void **`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMkdir

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 317)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1-LFLmRFxxM`

```c
int32_t sceKernelMkdir(const char *path, OrbisKernelMode mode);
```

**Parameters**

1. `path` (`const char *`)
2. `mode` (`OrbisKernelMode`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMmap

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 323)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `PGhQHd-dzv8`

```c
int32_t sceKernelMmap(void *, size_t, int32_t, int32_t, int32_t, off_t, void **);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int32_t`)
5. `unnamed` (`int32_t`)
6. `unnamed` (`off_t`)
7. `unnamed` (`void **`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMprotect

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 325)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `vSMAm3cxYTY`

```c
int32_t sceKernelMprotect(const void *, size_t, int);
```

**Parameters**

1. `unnamed` (`const void *`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMsync

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 327)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `DkNebxmJyVI`

```c
int32_t sceKernelMsync(void *, size_t, int);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMtypeprotect

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 329)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `9bfdLIyuwCY`

```c
int32_t sceKernelMtypeprotect(const void *, size_t, int32_t, int);
```

**Parameters**

1. `unnamed` (`const void *`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMunmap

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 335)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `cQke9UuBQOk`

```c
int32_t sceKernelMunmap(void *, size_t);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelNanosleep

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 337)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `QvsZxomvUHs`

```c
int32_t sceKernelNanosleep(const OrbisKernelTimespec *, OrbisKernelTimespec *);
```

**Parameters**

1. `unnamed` (`const OrbisKernelTimespec *`)
2. `unnamed` (`OrbisKernelTimespec *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelOpen

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 339)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1G3lF1Gg1k8`

```c
int32_t sceKernelOpen(const char *, int32_t, OrbisKernelMode);
```

**Parameters**

1. `unnamed` (`const char *`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`OrbisKernelMode`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelOpenEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 341)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1vDaenmJtyA`

```c
int32_t sceKernelOpenEventFlag(void* event, const char* name);
```

**Parameters**

1. `event` (`void*`)
2. `name` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, f071a1c, d515929, 07bd286, 4250bf6

### sceKernelPollEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 345)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `9lvj5DjHZiA`

```c
int32_t sceKernelPollEventFlag(OrbisKernelEventFlag, uint64_t, uint32_t, uint64_t*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag`)
2. `unnamed` (`uint64_t`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`uint64_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPollSema

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 347)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `12wOHk8ywb0`

```c
int32_t sceKernelPollSema(OrbisKernelSema, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelSema`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPread

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 349)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `+r3rMFwItV4`

```c
size_t sceKernelPread(int32_t, void *, size_t, off_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`void *`)
3. `unnamed` (`size_t`)
4. `unnamed` (`off_t`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPreadv

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 351)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `yTj62I7kw4s`

```c
size_t sceKernelPreadv(int32_t, const OrbisKernelIovec *, int32_t, off_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const OrbisKernelIovec *`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`off_t`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPwrite

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 355)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `nKWi-N2HBV4`

```c
size_t sceKernelPwrite(int32_t, const void *, size_t, off_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const void *`)
3. `unnamed` (`size_t`)
4. `unnamed` (`off_t`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPwritev

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 357)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `mBd4AfLP+u8`

```c
size_t sceKernelPwritev(int32_t, const OrbisKernelIovec *, int32_t, off_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const OrbisKernelIovec *`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`off_t`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelQueryMemoryProtection

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 359)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `WFcfL2lzido`

```c
int32_t sceKernelQueryMemoryProtection(void *, void **, void **, int32_t *);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`void **`)
3. `unnamed` (`void **`)
4. `unnamed` (`int32_t *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelRead

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 363)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Cg4srZ6TKbU`

```c
size_t sceKernelRead(int32_t, void *, size_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`void *`)
3. `unnamed` (`size_t`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelReadTsc

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 365)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `-2IRUCO--PM`

```c
uint64_t sceKernelReadTsc(void);
```

**Return value**: `uint64_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelReadv

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 367)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `QqxBetgJH+g`

```c
size_t sceKernelReadv(int32_t, const OrbisKernelIovec *, int);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const OrbisKernelIovec *`)
3. `unnamed` (`int`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelReleaseDirectMemory

Releases direct memory.

- Header: `orbis/libkernel.h` (line 371)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `MBuItvba6z8`

```c
int32_t sceKernelReleaseDirectMemory(off_t, size_t);
```

**Parameters**

1. `physicalAddr` (`off_t`): Physical address.
2. `length` (`size_t`): Size.

**Return value**: `int32_t`

**Usage in the samples**

`samples/_common/graphics.cpp:132`

```cpp
	
	if(rc < 0)
	{
		sceKernelReleaseDirectMemory(this->directMemOff, this->directMemAllocationSize);
		
		this->directMemOff = 0;
		this->directMemAllocationSize = 0;
```

`samples/_common/graphics.cpp:148`

```cpp
void Scene2D::deallocateVideoMem()
{
	// Free the direct memory
	sceKernelReleaseDirectMemory(this->directMemOff, this->directMemAllocationSize);
	
	// Zero out meta data
	this->videoMem = 0;
```


**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelReleaseFlexibleMemory

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 373)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `teiItL2boFw`

```c
int32_t sceKernelReleaseFlexibleMemory(void *, size_t);
```

**Parameters**

1. `unnamed` (`void *`)
2. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelRename

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 375)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `52NcYU9+lEo`

```c
int32_t sceKernelRename(const char *oldfilename, const char *newfilename);
```

**Parameters**

1. `oldfilename` (`const char *`)
2. `newfilename` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelReserveVirtualRange

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 379)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `7oxv3PPCumo`

```c
int32_t sceKernelReserveVirtualRange(void **, size_t, int32_t, size_t);
```

**Parameters**

1. `unnamed` (`void **`)
2. `unnamed` (`size_t`)
3. `unnamed` (`int32_t`)
4. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelRmdir

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 381)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `naInUjYt3so`

```c
int32_t sceKernelRmdir(const char *folder);
```

**Parameters**

1. `folder` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSendNotificationRequest

Shows a system notification. Handy for debugging.

- Header: `orbis/libkernel.h` (line 383)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `zl7hupSO0C0`

```c
int32_t sceKernelSendNotificationRequest(int32_t device, OrbisNotificationRequest* req, size_t size, int32_t blocking);
```

Header comment: reverse engineered by flatz and OSM

**Parameters**

1. `device` (`int32_t`): 0.
2. `req` (`OrbisNotificationRequest*`): Filled structure.
3. `size` (`size_t`): sizeof(OrbisNotificationRequest).
4. `blocking` (`int32_t`): 0.

**Return value**: `int32_t`

**Usage in the samples**

`samples/trophies/trophies/util.h:21`

```cpp
	Buffer.targetId = -1;
	strcpy(Buffer.iconUri, "cxml://psnotification/tex_icon_champions_league");

	sceKernelSendNotificationRequest(0, &Buffer, 3120, 0);
}

inline static void KernelPrintOut(const char* FMT, ...)
```


**Commits that changed the declaration**: b48ec8d, edcd33f, d515929, 07bd286, 4250bf6

**Guides**: libc-cpp

### sceKernelSetCompressionAttribute

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 389)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `FeBOnMEm0SY`

```c
int32_t sceKernelSetCompressionAttribute(int32_t, int);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 391)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `IOnSvHzqu6A`

```c
int32_t sceKernelSetEventFlag(OrbisKernelEventFlag, uint64_t);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag`)
2. `unnamed` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetFsstParam

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 393)
- Link flag: `-lkernel`, `-lkernel_cpumode`, `-lkernel_sys`
- NID: `VjBtg5Btl94`

```c
int32_t sceKernelSetFsstParam(int32_t, void *);
```

Header comment: Empty Comment - 2nd arg is OrbisKernelCpumask (needs reversed)

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`void *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetPrtAperture

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 401)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BohYr-F7-is`

```c
int32_t sceKernelSetPrtAperture(int32_t, void *, size_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`void *`)
3. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetVirtualRangeName

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 407)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `DGMG3JshrZU`

```c
int32_t sceKernelSetVirtualRangeName(const void *, size_t, const char *);
```

**Parameters**

1. `unnamed` (`const void *`)
2. `unnamed` (`size_t`)
3. `unnamed` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelSignalSema

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 411)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4czppHBiriw`

```c
int32_t sceKernelSignalSema(OrbisKernelSema, int);
```

**Parameters**

1. `unnamed` (`OrbisKernelSema`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSleep

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 413)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `-ZR+hG7aDHw`

```c
int32_t sceKernelSleep(uint32_t);
```

**Parameters**

1. `unnamed` (`uint32_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelStat

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 415)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `eV9wAD2riIA`

```c
int32_t sceKernelStat(const char *, OrbisKernelStat *);
```

**Parameters**

1. `unnamed` (`const char *`)
2. `unnamed` (`OrbisKernelStat *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelStopUnloadModule

Stops and unloads a loaded module.

- Header: `orbis/libkernel.h` (line 417)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `QKd0qM58Qes`

```c
int32_t sceKernelStopUnloadModule(OrbisKernelModule, size_t, const void *, uint32_t, void *, int32_t *);
```

**Parameters**

1. `handle` (`OrbisKernelModule`): Module handle.
2. `argc` (`size_t`): 0.
3. `argv` (`const void *`): NULL.
4. `flags` (`uint32_t`): 0.
5. `option` (`void *`): NULL.
6. `result` (`int32_t *`): Output: module_stop result.

**Return value**: `int32_t`

**Usage in the samples**

`samples/piglet/piglet/PigletApplication.cpp:93`

```cpp
        int ret{-1};
        int mstop_ret{0};

        ret = sceKernelStopUnloadModule(precompiledprx, 0, nullptr, 0, nullptr, &mstop_ret);
        if (ret < ORBIS_OK) {
            std::cerr << "Failed to unload precompiled shaders table, err=0x" << std::hex << ret << std::endl;
        }
```

`samples/piglet/piglet/PigletApplication.cpp:100`

```cpp

        precompiledprx = -1;

        ret = sceKernelStopUnloadModule(piglet, 0, nullptr, 0, nullptr, &mstop_ret);
        if (ret < ORBIS_OK) {
            std::cerr << "Failed to unload Piglet, err=0x" << std::hex << ret << std::endl;
        }
```


**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSync

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 423)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `uvT2iYBBnkY`

```c
void sceKernelSync(void);
```

**Return value**: `void`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### sceKernelTriggerUserEvent

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 431)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `F6e0kwo4cnk`

```c
int32_t sceKernelTriggerUserEvent(OrbisKernelEqueue, int32_t, void*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEqueue`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelTruncate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 433)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `WlyEA-sLDf0`

```c
int32_t sceKernelTruncate(const char *, off_t);
```

**Parameters**

1. `unnamed` (`const char *`)
2. `unnamed` (`off_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelUnlink

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 435)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `AUXVxWeJU-A`

```c
int32_t sceKernelUnlink(const char *);
```

**Parameters**

1. `unnamed` (`const char *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelUsleep

Suspends the calling thread.

- Header: `orbis/libkernel.h` (line 437)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1jfXLRVzisc`

```c
int32_t sceKernelUsleep(uint32_t);
```

**Parameters**

1. `microseconds` (`uint32_t`): Duration in microseconds.

**Return value**: `int32_t`

**Usage in the samples**

`samples/hello_world/hello_world/main.cpp:18`

```cpp
    setvbuf(stdout, NULL, _IONBF, 0);
    
    DEBUGLOG << "Hello world! Waiting " << sleepSeconds << " seconds!";
    sceKernelUsleep(2 * 1000000);
    DEBUGLOG << "Done. Infinitely looping...";

    for (;;) {}
```

`samples/threading/threading/main.cpp:42`

```cpp
        screenTextStream << "Thread A is running: " << count << "\n";
        mtx.unlock();

        sceKernelUsleep(2 * 100000);
    }
}
```

+ `samples/threading/threading/main.cpp:54`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: controller, exceptions-threads, first-project, lib-libkernel

### sceKernelUtimes

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 439)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `0Cq8ipKr9n0`

```c
int32_t sceKernelUtimes(const char *, const OrbisKernelTimeval *);
```

**Parameters**

1. `unnamed` (`const char *`)
2. `unnamed` (`const OrbisKernelTimeval *`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelUuidCreate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 441)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Xjoosiw+XPI`

```c
int32_t sceKernelUuidCreate(OrbisKernelUuid*);
```

**Parameters**

1. `unnamed` (`OrbisKernelUuid*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelVirtualQuery

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 443)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `rVjRvHJ0X6c`

```c
int32_t sceKernelVirtualQuery(const void *, int32_t, OrbisKernelVirtualQueryInfo *, size_t);
```

**Parameters**

1. `unnamed` (`const void *`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`OrbisKernelVirtualQueryInfo *`)
4. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWaitEqueue

Waits for events on a queue.

- Header: `orbis/libkernel.h` (line 445)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `fzyMKs9kim0`

```c
int32_t sceKernelWaitEqueue(OrbisKernelEqueue, OrbisKernelEvent*, int32_t, int32_t*, OrbisKernelUseconds*);
```

**Parameters**

1. `eq` (`OrbisKernelEqueue`): Queue.
2. `events` (`OrbisKernelEvent*`): Output: events.
3. `num` (`int32_t`): Maximum count.
4. `out` (`int32_t*`): Output: received count.
5. `timeout` (`OrbisKernelUseconds*`): Timeout in microseconds; NULL waits forever.

**Return value**: `int32_t` : 0 on success.

**Usage in the samples**

`samples/_common/graphics.cpp:191`

```cpp
			break;
			
		// Wait on next flip event
		if(sceKernelWaitEqueue(this->flipQueue, &evt, 1, &count, 0) != 0)
			break;
	}
}
```


**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelWaitEventFlag

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 447)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `JTvBflhYazQ`

```c
int32_t sceKernelWaitEventFlag(OrbisKernelEventFlag, uint64_t, uint32_t, uint64_t*, OrbisKernelUseconds*);
```

**Parameters**

1. `unnamed` (`OrbisKernelEventFlag`)
2. `unnamed` (`uint64_t`)
3. `unnamed` (`uint32_t`)
4. `unnamed` (`uint64_t*`)
5. `unnamed` (`OrbisKernelUseconds*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWaitSema

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 449)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Zxa0VhQVTsk`

```c
int32_t sceKernelWaitSema(OrbisKernelSema, int32_t, OrbisKernelUseconds*);
```

**Parameters**

1. `unnamed` (`OrbisKernelSema`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`OrbisKernelUseconds*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWrite

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 451)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4wSze92BhLI`

```c
size_t sceKernelWrite(int32_t, const void *, size_t);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const void *`)
3. `unnamed` (`size_t`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWritev

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 453)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `kAt6VDbHmro`

```c
size_t sceKernelWritev(int32_t, const OrbisKernelIovec *);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`const OrbisKernelIovec *`)

**Return value**: `size_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 459)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `62KCwEMmzcM`

```c
int32_t scePthreadAttrDestroy(OrbisPthreadAttr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGet

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 461)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `x1X76arYMxU`

```c
int32_t scePthreadAttrGet(OrbisPthread, OrbisPthreadAttr*);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`OrbisPthreadAttr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetaffinity

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 463)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `8+s5BzZjxSg`

```c
int32_t scePthreadAttrGetaffinity(const OrbisPthreadAttr*, void*);
```

**Parameters**

1. `unnamed` (`const OrbisPthreadAttr*`)
2. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetdetachstate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 466)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `JaRMy+QcpeU`

```c
int32_t scePthreadAttrGetdetachstate(const OrbisPthreadAttr*, int32_t*);
```

Header comment: void* is OrbisKernelCpumask, need to port OrbisKernelCpumask for above.. -cv

**Parameters**

1. `unnamed` (`const OrbisPthreadAttr*`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetguardsize

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 468)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `txHtngJ+eyc`

```c
int32_t scePthreadAttrGetguardsize(const OrbisPthreadAttr*, size_t*);
```

**Parameters**

1. `unnamed` (`const OrbisPthreadAttr*`)
2. `unnamed` (`size_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetstack

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 478)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `-quPa4SEJUw`

```c
int32_t scePthreadAttrGetstack(const OrbisPthreadAttr* __restrict, void** __restrict, size_t* __restrict);
```

**Parameters**

1. `__restrict` (`const OrbisPthreadAttr*`)
2. `__restrict` (`void**`)
3. `__restrict` (`size_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetstackaddr

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 480)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Ru36fiTtJzA`

```c
int32_t scePthreadAttrGetstackaddr(const OrbisPthreadAttr*, void**);
```

**Parameters**

1. `unnamed` (`const OrbisPthreadAttr*`)
2. `unnamed` (`void**`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetstacksize

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 482)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `-fA+7ZlGDQs`

```c
int32_t scePthreadAttrGetstacksize(const OrbisPthreadAttr*, size_t*);
```

**Parameters**

1. `unnamed` (`const OrbisPthreadAttr*`)
2. `unnamed` (`size_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 484)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `nsYoNRywwNg`

```c
int32_t scePthreadAttrInit(OrbisPthreadAttr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetaffinity

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 486)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `3qxgM4ezETA`

```c
int32_t scePthreadAttrSetaffinity(OrbisPthreadAttr*, uint64_t);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`uint64_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetdetachstate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 491)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `-Wreprtu0Qs`

```c
int32_t scePthreadAttrSetdetachstate(OrbisPthreadAttr*, int);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetguardsize

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 493)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `El+cQ20DynU`

```c
int32_t scePthreadAttrSetguardsize(OrbisPthreadAttr*, size_t);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetinheritsched

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 495)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `eXbUSpEaTsA`

```c
void scePthreadAttrSetinheritsched(OrbisPthreadAttr*, int);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`int`)

**Return value**: `void`

**Commits that changed the declaration**: 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetschedparam

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 497)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `DzES9hQF4f4`

```c
void scePthreadAttrSetschedparam(OrbisPthreadAttr*, struct sched_param*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`struct sched_param*`)

**Return value**: `void`

**Commits that changed the declaration**: 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetstack

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 503)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Bvn74vj6oLo`

```c
int32_t scePthreadAttrSetstack(OrbisPthreadAttr*, void*, size_t);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`void*`)
3. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetstackaddr

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 505)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `F+yfmduIBB8`

```c
int32_t scePthreadAttrSetstackaddr(OrbisPthreadAttr*, void*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetstacksize

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 507)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `UTXzJbWhhTE`

```c
int32_t scePthreadAttrSetstacksize(OrbisPthreadAttr*, size_t);
```

**Parameters**

1. `unnamed` (`OrbisPthreadAttr*`)
2. `unnamed` (`size_t`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierattrDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 509)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `oT-j4DqJHY8`

```c
int32_t scePthreadBarrierattrDestroy(OrbisPthreadBarrierattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadBarrierattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierattrInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 513)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `SDkV9xhINKI`

```c
int32_t scePthreadBarrierattrInit(OrbisPthreadBarrierattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadBarrierattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 517)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `HudB2Jv2MPY`

```c
int32_t scePthreadBarrierDestroy(OrbisPthreadBarrier*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadBarrier*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 519)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `5dgOEPsEGqw`

```c
int32_t scePthreadBarrierInit(OrbisPthreadBarrier*, const OrbisPthreadBarrierattr*, unsigned, const char*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadBarrier*`)
2. `unnamed` (`const OrbisPthreadBarrierattr*`)
3. `unnamed` (`unsigned`)
4. `unnamed` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierWait

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 521)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `t9vVyTglqHQ`

```c
int32_t scePthreadBarrierWait(OrbisPthreadBarrier*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadBarrier*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCancel

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 523)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `qBDmpCyGssE`

```c
int32_t scePthreadCancel(OrbisPthread);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondattrDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 525)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `waPcxYiR3WA`

```c
int32_t scePthreadCondattrDestroy(OrbisPthreadCondattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCondattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondattrInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 531)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `m5-2bsNfv7s`

```c
int32_t scePthreadCondattrInit(OrbisPthreadCondattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCondattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondBroadcast

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 537)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `JGgj7Uvrl+A`

```c
int32_t scePthreadCondBroadcast(OrbisPthreadCond*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 539)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `g+PZd2hiacg`

```c
int32_t scePthreadCondDestroy(OrbisPthreadCond*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 541)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `2Tb92quprl0`

```c
int32_t scePthreadCondInit(OrbisPthreadCond*, const OrbisPthreadCondattr*, const char*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)
2. `unnamed` (`const OrbisPthreadCondattr*`)
3. `unnamed` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondSignal

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 543)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `kDh-NfxgMtE`

```c
int32_t scePthreadCondSignal(OrbisPthreadCond*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondSignalto

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 545)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `o69RpYO-Mu0`

```c
int32_t scePthreadCondSignalto(OrbisPthreadCond*, OrbisPthread);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)
2. `unnamed` (`OrbisPthread`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondTimedwait

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 547)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BmMjYxmew1w`

```c
int32_t scePthreadCondTimedwait(OrbisPthreadCond*, OrbisPthreadMutex*, OrbisKernelUseconds);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)
2. `unnamed` (`OrbisPthreadMutex*`)
3. `unnamed` (`OrbisKernelUseconds`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondWait

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 549)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `WKAXJ4XBPQ4`

```c
int32_t scePthreadCondWait(OrbisPthreadCond*, OrbisPthreadMutex*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadCond*`)
2. `unnamed` (`OrbisPthreadMutex*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCreate

Creates a thread through Sony's API. std::thread is also available in C++.

- Header: `orbis/libkernel.h` (line 551)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `6UgtwV+0zb4`

```c
int32_t scePthreadCreate(OrbisPthread *, const OrbisPthreadAttr *, void*(*F)(void*), void *, const char *);
```

**Parameters**

1. `thread` (`OrbisPthread *`): Output: handle.
2. `attr` (`const OrbisPthreadAttr *`): Attributes or NULL.
3. `F` (`void*(*)(void*)`): Entry function.
4. `arg` (`void *`): Argument passed.
5. `name` (`const char *`): Thread name.

**Return value**: `int32_t` : 0 on success.

**Commits that changed the declaration**: b48ec8d, 26c3d1d, d515929, 07bd286, 4250bf6

**Guides**: exceptions-threads, lib-libkernel

### scePthreadDetach

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 553)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `4qGrR6eoP9Y`

```c
int32_t scePthreadDetach(OrbisPthread);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadEqual

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 555)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `3PtV6p3QNX4`

```c
int32_t scePthreadEqual(OrbisPthread, OrbisPthread);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`OrbisPthread`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadExit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 557)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `3kg7rT0NQIs`

```c
void scePthreadExit(void*);
```

**Parameters**

1. `unnamed` (`void*`)

**Return value**: `void`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### scePthreadGetaffinity

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 559)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `rcrVFJsQWRY`

```c
void scePthreadGetaffinity(OrbisPthread, uint64_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`uint64_t*`)

**Return value**: `void`

**Commits that changed the declaration**: 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadGetcpuclockid

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 563)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `tWFPPuAJxks`

```c
int32_t scePthreadGetcpuclockid(OrbisPthread, clockid_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`clockid_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadGetname

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 565)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `How7B8Oet6k`

```c
int32_t scePthreadGetname(OrbisPthread, char*);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadGetprio

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 567)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1tKyG7RlMJo`

```c
int32_t scePthreadGetprio(OrbisPthread, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadGetspecific

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 571)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `eoht7mQOCmo`

```c
void* scePthreadGetspecific(OrbisPthreadKey);
```

**Parameters**

1. `unnamed` (`OrbisPthreadKey`)

**Return value**: `void*`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### scePthreadGetthreadid

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 573)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `EI-5-jlq2dE`

```c
int32_t scePthreadGetthreadid(void);
```

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadJoin

Waits for a thread to finish.

- Header: `orbis/libkernel.h` (line 575)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `onNY9Byn-W8`

```c
int32_t scePthreadJoin(OrbisPthread, void**);
```

**Parameters**

1. `thread` (`OrbisPthread`): Thread.
2. `value` (`void**`): Output: return value.

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadKeyCreate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 577)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `geDaqgH9lTg`

```c
int32_t scePthreadKeyCreate(OrbisPthreadKey*, void(*destructor)(void*));
```

**Parameters**

1. `unnamed` (`OrbisPthreadKey*`)
2. `destructor` (`void(*)(void*)`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadKeyDelete

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 579)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `PrdHuuDekhY`

```c
int32_t scePthreadKeyDelete(OrbisPthreadKey);
```

**Parameters**

1. `unnamed` (`OrbisPthreadKey`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 585)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `smWEktiyyG0`

```c
int32_t scePthreadMutexattrDestroy(OrbisPthreadMutexattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrGetprioceiling

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 589)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `SgjMpyH9Z9I`

```c
int32_t scePthreadMutexattrGetprioceiling(OrbisPthreadMutexattr*, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrGetprotocol

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 591)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `GoTmFeui+hQ`

```c
int32_t scePthreadMutexattrGetprotocol(OrbisPthreadMutexattr*, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrGettype

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 595)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `gquEhBrS2iw`

```c
int32_t scePthreadMutexattrGettype(OrbisPthreadMutexattr*, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 597)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `F8bUHwAG284`

```c
int32_t scePthreadMutexattrInit(OrbisPthreadMutexattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrSetprioceiling

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 601)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `532IaQguwMg`

```c
int32_t scePthreadMutexattrSetprioceiling(OrbisPthreadMutexattr*, int);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrSetprotocol

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 603)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `1FGvU0i9saQ`

```c
int32_t scePthreadMutexattrSetprotocol(OrbisPthreadMutexattr*, int);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrSettype

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 607)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `iMp8QpE+XO4`

```c
int32_t scePthreadMutexattrSettype(OrbisPthreadMutexattr*, int);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutexattr*`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 609)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `2Of0f+3mhhE`

```c
int32_t scePthreadMutexDestroy(OrbisPthreadMutex*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexGetprioceiling

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 611)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `5mO+cXIAaRI`

```c
int32_t scePthreadMutexGetprioceiling(OrbisPthreadMutex*, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 617)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `cmo1RIYva9o`

```c
int32_t scePthreadMutexInit(OrbisPthreadMutex*, const OrbisPthreadMutexattr*, const char*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)
2. `unnamed` (`const OrbisPthreadMutexattr*`)
3. `unnamed` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexLock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 621)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `9UK1vLZQft4`

```c
int32_t scePthreadMutexLock(OrbisPthreadMutex*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexSetprioceiling

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 623)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `XAzZo12sbN8`

```c
int32_t scePthreadMutexSetprioceiling(OrbisPthreadMutex*, int32_t, int32_t*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)
2. `unnamed` (`int32_t`)
3. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexTimedlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 629)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `IafI2PxcPnQ`

```c
int32_t scePthreadMutexTimedlock(OrbisPthreadMutex*, OrbisKernelUseconds);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)
2. `unnamed` (`OrbisKernelUseconds`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexTrylock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 631)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `upoVrzMHFeE`

```c
int32_t scePthreadMutexTrylock(OrbisPthreadMutex*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexUnlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 633)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `tn3VlD0hG60`

```c
int32_t scePthreadMutexUnlock(OrbisPthreadMutex*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadMutex*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadOnce

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 635)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `14bOACANTBo`

```c
int32_t scePthreadOnce(OrbisPthreadOnce*, void(*init)(void));
```

**Parameters**

1. `unnamed` (`OrbisPthreadOnce*`)
2. `init` (`void(*)(void)`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRename

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 637)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `GBUY7ywdULE`

```c
int32_t scePthreadRename(OrbisPthread, const char*);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockattrDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 643)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `i2ifZ3fS2fo`

```c
int32_t scePthreadRwlockattrDestroy(OrbisPthreadRwlockattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlockattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockattrInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 647)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `yOfGg-I1ZII`

```c
int32_t scePthreadRwlockattrInit(OrbisPthreadRwlockattr*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlockattr*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockDestroy

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 651)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `BB+kb08Tl9A`

```c
int32_t scePthreadRwlockDestroy(OrbisPthreadRwlock*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockInit

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 653)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `6ULAa0fq4jA`

```c
int32_t scePthreadRwlockInit(OrbisPthreadRwlock*, const OrbisPthreadRwlockattr*, const char*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)
2. `unnamed` (`const OrbisPthreadRwlockattr*`)
3. `unnamed` (`const char*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockRdlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 655)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `Ox9i0c7L5w0`

```c
int32_t scePthreadRwlockRdlock(OrbisPthreadRwlock*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTimedrdlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 657)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `iPtZRWICjrM`

```c
int32_t scePthreadRwlockTimedrdlock(OrbisPthreadRwlock*, OrbisKernelUseconds);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)
2. `unnamed` (`OrbisKernelUseconds`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTimedwrlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 659)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `adh--6nIqTk`

```c
int32_t scePthreadRwlockTimedwrlock(OrbisPthreadRwlock*, OrbisKernelUseconds);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)
2. `unnamed` (`OrbisKernelUseconds`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTryrdlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 661)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `XD3mDeybCnk`

```c
int32_t scePthreadRwlockTryrdlock(OrbisPthreadRwlock*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTrywrlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 663)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `bIHoZCTomsI`

```c
int32_t scePthreadRwlockTrywrlock(OrbisPthreadRwlock*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockUnlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 665)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `+L98PIbGttk`

```c
int32_t scePthreadRwlockUnlock(OrbisPthreadRwlock*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockWrlock

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 667)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `mqdNorrB+gI`

```c
int32_t scePthreadRwlockWrlock(OrbisPthreadRwlock*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadRwlock*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSelf

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 669)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `aI+OeCz8xrQ`

```c
OrbisPthread scePthreadSelf();
```

**Return value**: `OrbisPthread`

**Commits that changed the declaration**: b15fc9c, d515929, 07bd286, 4250bf6

### scePthreadSetcancelstate

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 675)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `OAmWq+OHSjw`

```c
int32_t scePthreadSetcancelstate(int32_t, int32_t*);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSetcanceltype

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 677)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `sCJd99Phct0`

```c
int32_t scePthreadSetcanceltype(int32_t, int32_t*);
```

**Parameters**

1. `unnamed` (`int32_t`)
2. `unnamed` (`int32_t*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSetprio

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 683)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `W0Hpm2X0uPE`

```c
int32_t scePthreadSetprio(OrbisPthread, int);
```

**Parameters**

1. `unnamed` (`OrbisPthread`)
2. `unnamed` (`int`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSetspecific

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 687)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `+BzXYkqYeLE`

```c
int32_t scePthreadSetspecific(OrbisPthreadKey, const void*);
```

**Parameters**

1. `unnamed` (`OrbisPthreadKey`)
2. `unnamed` (`const void*`)

**Return value**: `int32_t`

**Commits that changed the declaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadTestcancel

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 695)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `LapIb799SSE`

```c
void scePthreadTestcancel(void);
```

**Return value**: `void`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### scePthreadYield

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 699)
- Link flag: `-lkernel`, `-lkernel_sys`
- NID: `T72hz6ffq08`

```c
void scePthreadYield(void);
```

**Return value**: `void`

**Commits that changed the declaration**: d515929, 07bd286, 4250bf6

### ioctl

No written description: only the header declaration is known.

- Header: `orbis/libkernel.h` (line 701)
- Link flag: `-lkernel`, `-lkernel_jvm`, `-lkernel_psmkit`, `-lkernel_qadisc`, `-lkernel_sys`
- NID: `PfccT7qURYE`

```c
int ioctl(int fd, unsigned long request, ...);
```

Header comment: This is a redeclaration of the one used by FreeBSD, do not change this.

**Parameters**

1. `fd` (`int`)
2. `request` (`unsigned long`)
3. `unnamed` (`...`)

**Return value**: `int`

**Commits that changed the declaration**: 7bbeba0, b48ec8d, d515929, 07bd286

## Symbols without a prototype (declared void name(); parameters and return type unknown) (libkernel.h)

```text
sceKernelBacktraceSelf  xRwvvcfZfHM  -lkernel
sceKernelClearGameDirectMemory  EgJqC+9VmvM  -lkernel
sceKernelClockGetres  wRYVA5Zolso  -lkernel
sceKernelClockGettime  QBi7HCK03hw  -lkernel
sceKernelCloseSema  HBkUky2PZPA  -lkernel
sceKernelConvertLocaltimeToUtc  0NTHN1NKONI  -lkernel
sceKernelConvertUtcToLocaltime  -o5uEDpN+oY  -lkernel
sceKernelDebugGetAppStatus  XECwgo2nbek  -lkernel
sceKernelDebugGpuPaDebugIsInProgress  +iVwFsjXaFQ  -lkernel
sceKernelDebugRaiseException  OMDRKKAZ8I4  -lkernel
sceKernelDebugRaiseExceptionOnReleaseMode  zE-wXIZjLoM  -lkernel
sceKernelError  D4yla3vx4tY  -lkernel
sceKernelEventLogInit  c7noapHDHWU  -lkernel
sceKernelEventLogPread  H6bIN2qvlxY  -lkernel
sceKernelEventLogWrite  TmkVz5YgHg8  -lkernel
sceKernelFlock  YDg-SQj66AQ  -lkernel
sceKernelGetAllowedSdkVersionOnSystem  YeU23Szo3BM  -lkernel
sceKernelGetBackupRestoreMode  QtLhuYZf9jg  -lkernel
sceKernelGetCompiledSdkVersion  WB66evu8bsU  -lkernel
sceKernelGetCompiledSdkVersionByPid  8BrtU9maWG4  -lkernel
sceKernelGetDataTransferMode  i-H8tE6wTqI  -lkernel
sceKernelGetGPO  6sy3Y9QjOJw  -lkernel
sceKernelGetIpcPath  ePRSOZsroIQ  -lkernel
sceKernelGetProcParam  959qrazPIrg  -lkernel
sceKernelGetSubsysId  ou2GyAJwJ+Q  -lkernel
sceKernelGetSystemSwBeta  3EDFoWECKOg  -lkernel
sceKernelGettimezone  kOcnerypnQA  -lkernel
sceKernelIccControlBDPowerState  1wxFFk3xIhA  -lkernel
sceKernelIccGetCpuInfoBit  Z7NoR9m5SVo  -lkernel
sceKernelIccGetPowerNumberOfBootShutdown  tCQzG0iC8zw  -lkernel
sceKernelIccGetPowerOperatingTime  PA6ZwQM5tNQ  -lkernel
sceKernelIccGetPowerUpCause  wXmx+vN8puE  -lkernel
sceKernelIccGetThermalAlert  zEmi6zvei2k  -lkernel
sceKernelIccIndicatorBootDone  qWoGe2XqwVw  -lkernel
sceKernelIccIndicatorShutdown  gQXxz1IoL5U  -lkernel
sceKernelIccIndicatorStandby  98LV9dS2Fvw  -lkernel
sceKernelIccIndicatorStandbyBoot  7Q-U-8yN1Hk  -lkernel
sceKernelIccIndicatorStandbyShutdown  Eye1lgCj9yo  -lkernel
sceKernelIccNotifyBootStatus  wNeGsNes5ck  -lkernel
sceKernelIccNvsFlush  xXj0rnNUYIk  -lkernel
sceKernelIccReadPowerBootMessage  0gkGdPk8dXw  -lkernel
sceKernelIccSetCpuInfoBit  RP9ImTNDfP8  -lkernel
sceKernelInternalHeapPrintBacktraceWithModuleInfo  rb8JKArrzc0  -lkernel
sceKernelInternalMemoryGetModuleSegmentInfo  -YTW+qXc3CQ  -lkernel
sceKernelJitCreateAliasOfSharedMemory  MR221Mwo0Pc  -lkernel_jvm
sceKernelJitCreateSharedMemory  avvJ3J0H0EY  -lkernel_jvm
sceKernelJitGetSharedMemoryInfo  9yxlvURJU6U  -lkernel_jvm
sceKernelJitMapSharedMemory  YKT49TOLQWs  -lkernel_jvm
sceKernelMapNamedSystemFlexibleMemory  kc+LEEIYakc  -lkernel
sceKernelMlock  3k6kx-zOOSQ  -lkernel
sceKernelMlockall  EfqmKkirJF0  -lkernel
sceKernelMunlock  xQIIfJ860sk  -lkernel
sceKernelMunlockall  lvD71jP2Mnk  -lkernel
sceKernelOpenSema  MwhHNKdBXq8  -lkernel
sceKernelPrintBacktraceWithModuleInfo  Wl2o5hOVZdw  -lkernel
sceKernelRdup  LxIacrWiJ3w  -lkernel
sceKernelReboot  bXxVDD3VuWc  -lkernel
sceKernelReportUnpatchedFunctionCall  M0z6Dr6TNnM  -lkernel
sceKernelSetAppInfo  CkomU+GYCQ8  -lkernel
sceKernelSetBackupRestoreMode  9xRIkqnNibE  -lkernel
sceKernelSetGPI  rzEsC81gurc  -lkernel
sceKernelSetGPO  ca7v6Cxulzs  -lkernel
sceKernelSetProcessName  8UVYwy0F2Hk  -lkernel
sceKernelSetSafemode  As-JdqyUuMs  -lkernel
sceKernelSettimeofday  ChCOChPU-YM  -lkernel
sceKernelSetVmContainer  R7Xj-th93gs  -lkernel
sceKernelSwitchToBaseMode  KK6B72YC-js  -lkernel
sceKernelSwitchToNeoMode  +DVcq4YF6Xg  -lkernel
sceKernelTerminateSysCore  hUN72ocX6gM  -lkernel
sceKernelTitleWorkaroundIsEnabled  1yca4VvfcNA  -lkernel
sceKernelTitleWorkdaroundIsEnabled  GST42pfUfMc  -lkernel
sceLibcMspaceCreateForMonoMutex  pi90NsG3zPA  -lkernel
scePthreadAtfork  i1kREW2pchs  -lkernel
scePthreadAttrGetinheritsched  lpMP8HhkBbg  -lkernel
scePthreadAttrGetschedparam  FXPWHNk8Of0  -lkernel
scePthreadAttrGetschedpolicy  NMyIQ9WgWbU  -lkernel
scePthreadAttrGetscope  +7B2AEKKns8  -lkernel
scePthreadAttrSetcreatesuspend  GZSR0Ooae9Q  -lkernel
scePthreadAttrSetschedpolicy  4+h9EzwKF4I  -lkernel
scePthreadAttrSetscope  YdZfEZfRnPk  -lkernel
scePthreadBarrierattrGetpshared  SkutDtgqJ9g  -lkernel
scePthreadBarrierattrSetpshared  NpfpcLf5PYM  -lkernel
scePthreadCondattrGetclock  6qM3kO5S3Oo  -lkernel
scePthreadCondattrGetpshared  Dn-DRWi9t54  -lkernel
scePthreadCondattrSetclock  c-bxj027czs  -lkernel
scePthreadCondattrSetpshared  6xMew9+rZwI  -lkernel
scePthreadGetconcurrency  zLlLc3h2Prk  -lkernel
scePthreadGetschedparam  P41kTWUS3EI  -lkernel
scePthreadMain  55aShElDfY4  -lkernel
scePthreadMulti  JVc71p0lpFs  -lkernel
scePthreadMutexattrGetkind  rH2mWEndluc  -lkernel
scePthreadMutexattrGetpshared  losEubHc64c  -lkernel
scePthreadMutexattrSetkind  UWZbVSFze24  -lkernel
scePthreadMutexattrSetpshared  mxKx9bxXF2I  -lkernel
scePthreadMutexGetspinloops  pOmNmyRKlIE  -lkernel
scePthreadMutexGetyieldloops  AWS3NyViL9o  -lkernel
scePthreadMutexIsowned  W6OrTBO95UY  -lkernel
scePthreadMutexSetspinloops  42YkUouoMI0  -lkernel
scePthreadMutexSetyieldloops  bP+cqFmBW+A  -lkernel
scePthreadResume  DB7Mkm+Pqzw  -lkernel
scePthreadResumeAll  te+MBYMzDhY  -lkernel
scePthreadRwlockattrGetpshared  LcOZBHGqbFk  -lkernel
scePthreadRwlockattrSetpshared  -ZvQH18j10c  -lkernel
scePthreadSetaffinity  bt3CTBKmGyI  -lkernel
scePthreadSetBesteffort  i3tB6CuvHb4  -lkernel
scePthreadSetconcurrency  gdnv6wF6hwI  -lkernel
scePthreadSetName  XeTqw+0Zl10  -lkernel
scePthreadSetschedparam  oIRFTjoILbg  -lkernel
scePthreadSingle  OTb0kHrf1pE  -lkernel
scePthreadSuspend  ywmONkF81ok  -lkernel
scePthreadSuspendAll  HlzHlgqiBo8  -lkernel
scePthreadTimedjoin  HLUSF4Oi7Pc  -lkernel
```

