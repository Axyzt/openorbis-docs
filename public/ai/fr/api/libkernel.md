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

## Fonctions avec prototype (libkernel.h)

### sceKernelDebugOutText

Écrit un texte sur la sortie de débogage du noyau.

- Header: `orbis/libkernel.h` (line 27)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `9JYNqN6jAKI`

```c
int32_t sceKernelDebugOutText(int32_t dbg_channel, const char* text, ...);
```

**Paramètres**

1. `dbg_channel` (`int32_t`): Canal.
2. `text` (`const char*`): Chaîne de format.
3. `...` (`...`): Arguments du format.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/trophies/trophies/util.h:32`

```cpp
	vsprintf(MessageBuf, FMT, args);
	va_end(args);

	sceKernelDebugOutText(0, MessageBuf);
}
```


**Commits ayant modifié la déclaration**: b48ec8d, dc17515

### sceKernelGetThreadName

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 29)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4vkZwDJbMx0`

```c
int32_t sceKernelGetThreadName(uint32_t id, char* out);
```

**Paramètres**

1. `id` (`uint32_t`)
2. `out` (`char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, dc17515

### sceKernelGetCpuUsage

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 31)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `ssmH9nMYO4o`

```c
int32_t sceKernelGetCpuUsage(struct Proc_Stats* out, int32_t* size);
```

**Paramètres**

1. `out` (`struct Proc_Stats*`)
2. `size` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, c55b375, dc17515

### sceKernelGetCpuFrequency

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 33)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `iUohlUDiGac`

```c
int32_t sceKernelGetCpuFrequency();
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, fb8ec09

### sceKernelAddFileEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 35)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `cG3t15OK4Ow`

```c
int32_t sceKernelAddFileEvent(OrbisKernelEqueue, int32_t, int32_t, void*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelAddReadEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 39)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `VHCS3rCd0PM`

```c
int32_t sceKernelAddReadEvent(OrbisKernelEqueue, int32_t, size_t, void*);
```

Commentaire du header: Empty Comment - need to port OrbisKernelTimespec int32_t sceKernelAddHRTimerEvent(OrbisKernelEqueue, int32_t, OrbisKernelTimespec*, void*);

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`size_t`)
4. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddTimerEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 41)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `57ZK+ODEXWY`

```c
int32_t sceKernelAddTimerEvent(OrbisKernelEqueue, int32_t, OrbisKernelUseconds, void*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`OrbisKernelUseconds`)
4. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddUserEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 43)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4R6-OvI2cEA`

```c
int32_t sceKernelAddUserEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddUserEventEdge

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 45)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `WDszmSbWuDk`

```c
int32_t sceKernelAddUserEventEdge(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAddWriteEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 47)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `R-tyYMpYaxY`

```c
int32_t sceKernelAddWriteEvent(OrbisKernelEqueue, int32_t, size_t, void*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`size_t`)
4. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAllocateDirectMemory

Réserve de la mémoire directe (physique), à mapper ensuite.

- Header: `orbis/libkernel.h` (line 49)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `rTXw65xmLIA`

```c
int32_t sceKernelAllocateDirectMemory(off_t, off_t, size_t, size_t, int32_t, off_t*);
```

**Paramètres**

1. `searchStart` (`off_t`): Début de la zone de recherche.
2. `searchEnd` (`off_t`): Fin, souvent sceKernelGetDirectMemorySize().
3. `length` (`size_t`): Taille demandée.
4. `alignment` (`size_t`): Alignement (0x200000 dans Scene2D).
5. `memoryType` (`int32_t`): Type de mémoire ; Scene2D passe 3 (ORBIS_KERNEL_WC_GARLIC).
6. `physicalAddr` (`off_t*`): Sortie : adresse physique.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:119`

```cpp
	this->directMemAllocationSize = (size + alignment - 1) / alignment * alignment;
	
	// Allocate memory for display buffer
	rc = sceKernelAllocateDirectMemory(0, sceKernelGetDirectMemorySize(), this->directMemAllocationSize, alignment, 3, &this->directMemOff);
	
	if(rc < 0)
	{
```


**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, video-2d

### sceKernelAllocateMainDirectMemory

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 51)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `B+vc2AO2Zrc`

```c
int32_t sceKernelAllocateMainDirectMemory(size_t, size_t, int32_t, off_t*);
```

**Paramètres**

1. `non nommé` (`size_t`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`off_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelAvailableDirectMemorySize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 53)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `C0f7TJcbfac`

```c
int32_t sceKernelAvailableDirectMemorySize(off_t, off_t, size_t, off_t, size_t);
```

**Paramètres**

1. `non nommé` (`off_t`)
2. `non nommé` (`off_t`)
3. `non nommé` (`size_t`)
4. `non nommé` (`off_t`)
5. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelAvailableFlexibleMemorySize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 55)
- Édition de liens: `-lkernel`, `-lkernel_avlfmem`, `-lkernel_sys`
- NID: `aNz11fnnzi4`

```c
int32_t sceKernelAvailableFlexibleMemorySize(size_t*);
```

**Paramètres**

1. `non nommé` (`size_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelBatchMap

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 59)
- Édition de liens: `-lkernel`, `-lkernel_pre250mmap`, `-lkernel_sys`
- NID: `2SKEx6bSq-4`

```c
int32_t sceKernelBatchMap(void*, int, int*);
```

**Paramètres**

1. `non nommé` (`void*`)
2. `non nommé` (`int`)
3. `non nommé` (`int*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelBatchMap2

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 61)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `kBJzF8x4SyE`

```c
int32_t sceKernelBatchMap2(void*, int, int*, int);
```

**Paramètres**

1. `non nommé` (`void*`)
2. `non nommé` (`int`)
3. `non nommé` (`int*`)
4. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelCancelEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 63)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `PZku4ZrXJqg`

```c
int32_t sceKernelCancelEventFlag(OrbisKernelEventFlag, uint64_t, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag`)
2. `non nommé` (`uint64_t`)
3. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCancelSema

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 65)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4DM06U2BNEY`

```c
int32_t sceKernelCancelSema(OrbisKernelSema, int32_t, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelSema`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCheckedReleaseDirectMemory

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 67)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `hwVSPCmp5tM`

```c
void sceKernelCheckedReleaseDirectMemory(off_t memstart, size_t memlen);
```

**Paramètres**

1. `memstart` (`off_t`)
2. `memlen` (`size_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 3e6556f, d515929, 07bd286, 4250bf6

### sceKernelCheckReachability

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 69)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `uWyW3v98sU4`

```c
int sceKernelCheckReachability(char*);
```

**Paramètres**

1. `non nommé` (`char*`)

**Retour**: `int`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelChmod

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 71)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `fgIsQ10xYVA`

```c
int32_t sceKernelChmod(const char *path, OrbisKernelMode mode);
```

**Paramètres**

1. `path` (`const char *`)
2. `mode` (`OrbisKernelMode`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelClearEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 73)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `7uhBFWRAS60`

```c
int32_t sceKernelClearEventFlag(OrbisKernelEventFlag, uint64_t);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag`)
2. `non nommé` (`uint64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelClose

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 81)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `UK2Tl2DWUns`

```c
int32_t sceKernelClose(int32_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCloseEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 83)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `s9-RaxukuzQ`

```c
int32_t sceKernelCloseEventFlag(void* event);
```

**Paramètres**

1. `event` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, f071a1c, d515929, 07bd286, 4250bf6

### sceKernelCreateEqueue

Crée une file d'événements nommée.

- Header: `orbis/libkernel.h` (line 91)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `D0OdFMjp46I`

```c
int32_t sceKernelCreateEqueue(OrbisKernelEqueue*, const char*);
```

**Paramètres**

1. `eq` (`OrbisKernelEqueue*`): Sortie : file.
2. `name` (`const char*`): Nom.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:77`

```cpp

bool Scene2D::initFlipQueue()
{
	int rc = sceKernelCreateEqueue(&flipQueue, "homebrew flip queue");
	
	if(rc < 0)
		return false;
```


**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, video-2d

### sceKernelCreateEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 93)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BpFoboUJoZU`

```c
int32_t sceKernelCreateEventFlag(OrbisKernelEventFlag*, const char*, uint32_t, uint64_t, const OrbisKernelEventFlagOptParam*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag*`)
2. `non nommé` (`const char*`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`uint64_t`)
5. `non nommé` (`const OrbisKernelEventFlagOptParam*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelCreateSema

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 95)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `188x57JYp0g`

```c
int32_t sceKernelCreateSema(OrbisKernelSema*, const char*, uint32_t, int32_t, int32_t, const OrbisKernelSemaOptParam*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelSema*`)
2. `non nommé` (`const char*`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`int32_t`)
5. `non nommé` (`int32_t`)
6. `non nommé` (`const OrbisKernelSemaOptParam*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteEqueue

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 105)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `jpFjmgAC5AE`

```c
int32_t sceKernelDeleteEqueue(OrbisKernelEqueue);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 107)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `8mql9OcQnd4`

```c
int32_t sceKernelDeleteEventFlag(OrbisKernelEventFlag);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteFileEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 109)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `UmXngHKB6is`

```c
int32_t sceKernelDeleteFileEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteHRTimerEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 111)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `J+LF6LwObXU`

```c
int32_t sceKernelDeleteHRTimerEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteReadEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 113)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `JxJ4tfgKlXA`

```c
int32_t sceKernelDeleteReadEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteSema

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 115)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `R1Jvn8bSCW8`

```c
int32_t sceKernelDeleteSema(OrbisKernelSema);
```

**Paramètres**

1. `non nommé` (`OrbisKernelSema`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteTimerEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 117)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `YWQFUyXIVdU`

```c
int32_t sceKernelDeleteTimerEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteUserEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 119)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `LJDwdSNTnDg`

```c
int32_t sceKernelDeleteUserEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDeleteWriteEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 121)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `cBGTk8S92XM`

```c
int32_t sceKernelDeleteWriteEvent(OrbisKernelEqueue, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDirectMemoryQuery

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 123)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BHouLQzh0X0`

```c
int32_t sceKernelDirectMemoryQuery(off_t, int32_t, void *, size_t);
```

**Paramètres**

1. `non nommé` (`off_t`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`void *`)
4. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelDlsym

Résout l'adresse d'un symbole exporté par un module.

- Header: `orbis/libkernel.h` (line 125)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `LwG8g3niqwA`

```c
int32_t sceKernelDlsym(int32_t handle, const char *symbol, void **address);
```

**Paramètres**

1. `handle` (`int32_t`): Handle du module.
2. `symbol` (`const char *`): Nom exact (mangled en C++).
3. `address` (`void **`): Sortie : adresse.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/using_library/using_library/main.cpp:22`

```cpp

    // Open the library and resolve symbols
    exampleLib = sceKernelLoadStartModule("/app0/sce_module/libExample.prx", 0, NULL, 0, 0, 0);
    rv = sceKernelDlsym(exampleLib, "_Z19testLibraryFunctionPcmi", (void**)&testLibraryFunction);

    printf("Opened exampleLib: %d | Jumping to %p\n", exampleLib, testLibraryFunction);
```


**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, prx-libraries

### sceKernelFchmod

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 135)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `UtszJWHrDcA`

```c
int32_t sceKernelFchmod(int32_t, OrbisKernelMode);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`OrbisKernelMode`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFcntl

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 137)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `SoZkxZkCHaw`

```c
int32_t sceKernelFcntl(int32_t, int32_t, ...);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`...`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFstat

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 141)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `kBwCPsYX-m4`

```c
int32_t sceKernelFstat(int32_t, OrbisKernelStat*);
```

Commentaire du header: Get stats from a descriptor

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`OrbisKernelStat*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, dd54d5f, d515929, 07bd286, 4250bf6

### sceKernelFsync

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 143)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `fTx66l5iWIA`

```c
int32_t sceKernelFsync(int32_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFtruncate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 145)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `VW3TVZiM4-E`

```c
int32_t sceKernelFtruncate(int32_t, off_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`off_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelFutimes

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 147)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `NLq2b1jOaN0`

```c
int32_t sceKernelFutimes(int32_t, const OrbisKernelTimeval *);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const OrbisKernelTimeval *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetAppInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 151)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `G-MYv5erXaU`

```c
int32_t sceKernelGetAppInfo(pid_t pid, OrbisAppInfo* info);
```

**Paramètres**

1. `pid` (`pid_t`)
2. `info` (`OrbisAppInfo*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, e289142, d515929, 07bd286, 4250bf6

### sceKernelGetCpumode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 159)
- Édition de liens: `-lkernel`, `-lkernel_cpumode`, `-lkernel_sys`
- NID: `VOx8NGmHXTs`

```c
int32_t sceKernelGetCpumode(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetCurrentCpu

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 161)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `g0VTBxfJyu0`

```c
int32_t sceKernelGetCurrentCpu(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetdents

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 165)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `j2AIqSqJP0w`

```c
int32_t sceKernelGetdents(int32_t, char *, int);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`char *`)
3. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetDirectMemorySize

Retourne la taille de la mémoire directe.

- Header: `orbis/libkernel.h` (line 167)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `pO96TwzOm5E`

```c
size_t sceKernelGetDirectMemorySize();
```

**Retour**: `size_t` : Taille en octets.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:119`

```cpp
	this->directMemAllocationSize = (size + alignment - 1) / alignment * alignment;
	
	// Allocate memory for display buffer
	rc = sceKernelAllocateDirectMemory(0, sceKernelGetDirectMemorySize(), this->directMemAllocationSize, alignment, 3, &this->directMemOff);
	
	if(rc < 0)
	{
```


**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelGetDirectMemoryType

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 169)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BC+OG5m9+bw`

```c
int32_t sceKernelGetDirectMemoryType(off_t, int32_t *, off_t *, off_t *);
```

**Paramètres**

1. `non nommé` (`off_t`)
2. `non nommé` (`int32_t *`)
3. `non nommé` (`off_t *`)
4. `non nommé` (`off_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetdirentries

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 171)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `taRWhTJFTgE`

```c
int32_t sceKernelGetdirentries(int32_t, char *, int32_t, int64_t *);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`char *`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int64_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 2a40bce, b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventData

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 173)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `kwGyyjohI50`

```c
intptr_t sceKernelGetEventData(const OrbisKernelEvent*);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelEvent*`)

**Retour**: `intptr_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetEventError

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 175)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Uu-iDFC9aUc`

```c
int32_t sceKernelGetEventError(const OrbisKernelEvent*);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelEvent*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventFflags

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 177)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Q0qr9AyqJSk`

```c
uint32_t sceKernelGetEventFflags(const OrbisKernelEvent*);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelEvent*`)

**Retour**: `uint32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventFilter

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 179)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `23CPPI1tyBY`

```c
int32_t sceKernelGetEventFilter(const OrbisKernelEvent*);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelEvent*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetEventId

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 181)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `mJ7aghmgvfc`

```c
uintptr_t sceKernelGetEventId(const OrbisKernelEvent*);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelEvent*`)

**Retour**: `uintptr_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetEventUserData

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 183)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `vz+pg2zdopI`

```c
void* sceKernelGetEventUserData(const OrbisKernelEvent*);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelEvent*`)

**Retour**: `void*`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetFsSandboxRandomWord

Retourne le nom aléatoire du bac à sable, utilisé pour construire le chemin des bibliothèques système.

- Header: `orbis/libkernel.h` (line 185)
- Édition de liens: `-lkernel`, `-lkernel_psmkit`, `-lkernel_sys`
- NID: `JGfTMBOdUJo`

```c
const char * sceKernelGetFsSandboxRandomWord(void);
```

Commentaire du header: returns sandbox random word - used to load system modules by filepath.

**Retour**: `const char *` : Chaîne C.

**Utilisation dans les exemples**

`samples/piglet/piglet/PigletApplication.cpp:53`

```cpp
        int mstart_ret{0};

        // komu ne pohui stav'te laik...
        std::string prefix{sceKernelGetFsSandboxRandomWord()};
        prefix = "/" + prefix + "/common/lib/";

        // TODO: we don't need the prefix?
```


**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetGPI

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 187)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4oXYe9Xmk0Q`

```c
uint64_t sceKernelGetGPI(void);
```

**Retour**: `uint64_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetIdPs

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 191)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `lZG-WlKxRqQ`

```c
void sceKernelGetIdPs(void* ret);
```

**Paramètres**

1. `ret` (`void*`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 4b9810b, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 195)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `kUpgrXIrz7Q`

```c
int32_t sceKernelGetModuleInfo(OrbisKernelModule handle, OrbisKernelModuleInfo* info);
```

**Paramètres**

1. `handle` (`OrbisKernelModule`)
2. `info` (`OrbisKernelModuleInfo*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, a8e5842, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfoForUnwind

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 197)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `RpQJJVKTiFM`

```c
int32_t sceKernelGetModuleInfoForUnwind(void* addr, uint32_t flags, OrbisKernelModuleInfoForUnwind* info);
```

**Paramètres**

1. `addr` (`void*`)
2. `flags` (`uint32_t`)
3. `info` (`OrbisKernelModuleInfoForUnwind*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfoFromAddr

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 199)
- Édition de liens: `-lkernel`, `-lkernel_psmkit`, `-lkernel_sys`
- NID: `f7KBOafysXo`

```c
int32_t sceKernelGetModuleInfoFromAddr(void* addr, uint32_t flags, OrbisKernelModuleInfoEx* info);
```

**Paramètres**

1. `addr` (`void*`)
2. `flags` (`uint32_t`)
3. `info` (`OrbisKernelModuleInfoEx*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelGetModuleInfoInternal

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 201)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `HZO7xOos4xc`

```c
int32_t sceKernelGetModuleInfoInternal(OrbisKernelModule handle, OrbisKernelModuleInfoEx* info);
```

**Paramètres**

1. `handle` (`OrbisKernelModule`)
2. `info` (`OrbisKernelModuleInfoEx*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: 761fb56, d515929, 07bd286, 4250bf6

### sceKernelGetModuleList

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 203)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `IuxnUuXk6Bg`

```c
int32_t sceKernelGetModuleList(OrbisKernelModule *array, size_t size, size_t *available);
```

**Paramètres**

1. `array` (`OrbisKernelModule *`)
2. `size` (`size_t`)
3. `available` (`size_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, a8e5842, d515929, 07bd286, 4250bf6

### sceKernelGetOpenPsIdForSystem

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 205)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `ul57hvm6mBc`

```c
int32_t sceKernelGetOpenPsIdForSystem(void* ret);
```

**Paramètres**

1. `ret` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, a8e5842, d515929, 07bd286, 4250bf6

### sceKernelGetPageTableStats

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 207)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `tZ2yplY8MBY`

```c
int32_t sceKernelGetPageTableStats(int32_t *, int32_t*, int32_t*, int32_t*);
```

**Paramètres**

1. `non nommé` (`int32_t *`)
2. `non nommé` (`int32_t*`)
3. `non nommé` (`int32_t*`)
4. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetProcessTime

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 209)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4J2sUJmuHZQ`

```c
uint64_t sceKernelGetProcessTime(void);
```

**Retour**: `uint64_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetProcessTimeCounter

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 211)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `fgxnMeTNUtY`

```c
uint64_t sceKernelGetProcessTimeCounter(void);
```

**Retour**: `uint64_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetProcessTimeCounterFrequency

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 213)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BNowx2l588E`

```c
uint64_t sceKernelGetProcessTimeCounterFrequency(void);
```

**Retour**: `uint64_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelGetPrtAperture

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 217)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `L0v2Go5jOuM`

```c
int32_t sceKernelGetPrtAperture(int32_t, void **, size_t *);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`void **`)
3. `non nommé` (`size_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetSystemSwVersion

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 223)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Mv1zUObHvXI`

```c
int32_t sceKernelGetSystemSwVersion(OrbisKernelSwVersion *version);
```

**Paramètres**

1. `version` (`OrbisKernelSwVersion *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGettimeofday

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 225)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `ejekcaNQNq0`

```c
int32_t sceKernelGettimeofday(OrbisKernelTimeval *timeValue);
```

**Paramètres**

1. `timeValue` (`OrbisKernelTimeval *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelGetTscFrequency

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 229)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1j3S3n-tTW4`

```c
uint64_t sceKernelGetTscFrequency(void);
```

**Retour**: `uint64_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelHasNeoMode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 231)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `rNRtm1uioyY`

```c
int32_t sceKernelHasNeoMode(void);
```

Commentaire du header: Empty Comment - needs reversed (only guessed, compared to other functions like it)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelHwHasOpticalOut

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 233)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `l-zbaxNzruE`

```c
int32_t sceKernelHwHasOpticalOut(void);
```

Commentaire du header: Empty Comment - needs reversed (only guessed, compared to other functions like it)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIccSetBuzzer

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 259)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `iBQ2omlTuls`

```c
void sceKernelIccSetBuzzer(int32_t mode);
```

**Paramètres**

1. `mode` (`int32_t`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: b48ec8d, edcd33f, d515929, 07bd286, 4250bf6

### sceKernelIsAuthenticNeo

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 267)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `cbn9Di01j0k`

```c
int32_t sceKernelIsAuthenticNeo(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsCEX

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 269)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `8aCOCGoRkUI`

```c
int32_t sceKernelIsCEX(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsDevKit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 271)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `QNjGUdj1HPM`

```c
int32_t sceKernelIsDevKit(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsGenuineN

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 273)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `u3h77G+tFVc`

```c
int32_t sceKernelIsGenuineN(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsInSandbox

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 275)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `xeu-pV8wkKs`

```c
int32_t sceKernelIsInSandbox(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsKratos

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 277)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `miPa6vSAqos`

```c
int32_t sceKernelIsKratos(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsNeoMode

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 279)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `WslcK1FQcGI`

```c
int32_t sceKernelIsNeoMode(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsStack

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 281)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `yDBwVAolDgg`

```c
int32_t sceKernelIsStack(void *, void **, void **);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`void **`)
3. `non nommé` (`void **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelIsTestKit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 283)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1CVP7E-WFKk`

```c
int32_t sceKernelIsTestKit(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLoadStartModule

Charge un module .prx/.sprx et exécute son module_start.

- Header: `orbis/libkernel.h` (line 293)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `wzvqT4UqKX8`

```c
uint32_t sceKernelLoadStartModule(const char *, size_t, const void *, uint32_t, void *, void *);
```

**Paramètres**

1. `path` (`const char *`): Chemin, par exemple /app0/sce_module/lib.prx.
2. `argc` (`size_t`): Taille des arguments (0).
3. `argv` (`const void *`): Arguments (NULL).
4. `flags` (`uint32_t`): 0.
5. `option` (`void *`): 0 / NULL.
6. `result` (`void *`): Code retourné par module_start, facultatif.

**Retour**: `uint32_t` : Handle du module. Le header le déclare non signé : stockez-le dans un int pour tester les erreurs négatives.

**Utilisation dans les exemples**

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

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel, prx-libraries

### sceKernelLseek

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 295)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `oib76F-12fk`

```c
off_t sceKernelLseek(int32_t, off_t, int);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`off_t`)
3. `non nommé` (`int`)

**Retour**: `off_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsAllocateBlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 297)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `LFbwY8r50o8`

```c
int32_t sceKernelLwfsAllocateBlock(int32_t, off_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`off_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsLseek

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 299)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `s2PjRq4By9U`

```c
off_t sceKernelLwfsLseek(int32_t, off_t, int);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`off_t`)
3. `non nommé` (`int`)

**Retour**: `off_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsSetAttribute

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 301)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `T4osaR3EDkI`

```c
int32_t sceKernelLwfsSetAttribute(int32_t, int);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelLwfsWrite

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 303)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `FNigDX9ue0g`

```c
ssize_t sceKernelLwfsWrite(int32_t, const void *, size_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const void *`)
3. `non nommé` (`size_t`)

**Retour**: `ssize_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapDirectMemory

Mappe une mémoire directe dans l'espace virtuel.

- Header: `orbis/libkernel.h` (line 305)
- Édition de liens: `-lkernel`, `-lkernel_pre250mmap`, `-lkernel_sys`
- NID: `L-Q3LEjIbgA`

```c
int32_t sceKernelMapDirectMemory(void**, size_t, int32_t, int32_t, off_t, size_t);
```

**Paramètres**

1. `addr` (`void**`): Entrée/sortie : adresse virtuelle.
2. `length` (`size_t`): Taille.
3. `protections` (`int32_t`): Bits ORBIS_KERNEL_PROT_* ; 0x33 = lecture et écriture CPU et GPU.
4. `flags` (`int32_t`): 0 dans l'exemple.
5. `physicalAddr` (`off_t`): Adresse issue de l'allocation.
6. `alignment` (`size_t`): Alignement.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:128`

```cpp
	}
	
	// Map the direct memory
	rc = sceKernelMapDirectMemory(&this->videoMem, this->directMemAllocationSize, 0x33, 0, this->directMemOff, alignment);
	
	if(rc < 0)
	{
```


**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelMapDirectMemory2

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 307)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BQQniolj9tQ`

```c
int32_t sceKernelMapDirectMemory2(void **, size_t, int32_t, int32_t, int32_t, off_t, size_t);
```

**Paramètres**

1. `non nommé` (`void **`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int32_t`)
5. `non nommé` (`int32_t`)
6. `non nommé` (`off_t`)
7. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapFlexibleMemory

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 309)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `IWIBBdTHit4`

```c
int32_t sceKernelMapFlexibleMemory(void **, size_t, int32_t, int);
```

**Paramètres**

1. `non nommé` (`void **`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapNamedDirectMemory

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 311)
- Édition de liens: `-lkernel`, `-lkernel_pre250mmap`, `-lkernel_sys`
- NID: `NcaWUxfMNIQ`

```c
int32_t sceKernelMapNamedDirectMemory(void **, size_t, int32_t, int32_t, off_t, size_t, const char *);
```

**Paramètres**

1. `non nommé` (`void **`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int32_t`)
5. `non nommé` (`off_t`)
6. `non nommé` (`size_t`)
7. `non nommé` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMapNamedFlexibleMemory

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 313)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `mL8NDH86iQI`

```c
int32_t sceKernelMapNamedFlexibleMemory(void **, size_t, int32_t, int32_t, const char *);
```

**Paramètres**

1. `non nommé` (`void **`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int32_t`)
5. `non nommé` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMkdir

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 317)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1-LFLmRFxxM`

```c
int32_t sceKernelMkdir(const char *path, OrbisKernelMode mode);
```

**Paramètres**

1. `path` (`const char *`)
2. `mode` (`OrbisKernelMode`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMmap

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 323)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `PGhQHd-dzv8`

```c
int32_t sceKernelMmap(void *, size_t, int32_t, int32_t, int32_t, off_t, void **);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int32_t`)
5. `non nommé` (`int32_t`)
6. `non nommé` (`off_t`)
7. `non nommé` (`void **`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMprotect

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 325)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `vSMAm3cxYTY`

```c
int32_t sceKernelMprotect(const void *, size_t, int);
```

**Paramètres**

1. `non nommé` (`const void *`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMsync

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 327)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `DkNebxmJyVI`

```c
int32_t sceKernelMsync(void *, size_t, int);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMtypeprotect

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 329)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `9bfdLIyuwCY`

```c
int32_t sceKernelMtypeprotect(const void *, size_t, int32_t, int);
```

**Paramètres**

1. `non nommé` (`const void *`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelMunmap

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 335)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `cQke9UuBQOk`

```c
int32_t sceKernelMunmap(void *, size_t);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelNanosleep

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 337)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `QvsZxomvUHs`

```c
int32_t sceKernelNanosleep(const OrbisKernelTimespec *, OrbisKernelTimespec *);
```

**Paramètres**

1. `non nommé` (`const OrbisKernelTimespec *`)
2. `non nommé` (`OrbisKernelTimespec *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelOpen

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 339)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1G3lF1Gg1k8`

```c
int32_t sceKernelOpen(const char *, int32_t, OrbisKernelMode);
```

**Paramètres**

1. `non nommé` (`const char *`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`OrbisKernelMode`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelOpenEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 341)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1vDaenmJtyA`

```c
int32_t sceKernelOpenEventFlag(void* event, const char* name);
```

**Paramètres**

1. `event` (`void*`)
2. `name` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, f071a1c, d515929, 07bd286, 4250bf6

### sceKernelPollEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 345)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `9lvj5DjHZiA`

```c
int32_t sceKernelPollEventFlag(OrbisKernelEventFlag, uint64_t, uint32_t, uint64_t*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag`)
2. `non nommé` (`uint64_t`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`uint64_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPollSema

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 347)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `12wOHk8ywb0`

```c
int32_t sceKernelPollSema(OrbisKernelSema, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelSema`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPread

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 349)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `+r3rMFwItV4`

```c
size_t sceKernelPread(int32_t, void *, size_t, off_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`void *`)
3. `non nommé` (`size_t`)
4. `non nommé` (`off_t`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPreadv

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 351)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `yTj62I7kw4s`

```c
size_t sceKernelPreadv(int32_t, const OrbisKernelIovec *, int32_t, off_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const OrbisKernelIovec *`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`off_t`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPwrite

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 355)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `nKWi-N2HBV4`

```c
size_t sceKernelPwrite(int32_t, const void *, size_t, off_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const void *`)
3. `non nommé` (`size_t`)
4. `non nommé` (`off_t`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelPwritev

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 357)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `mBd4AfLP+u8`

```c
size_t sceKernelPwritev(int32_t, const OrbisKernelIovec *, int32_t, off_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const OrbisKernelIovec *`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`off_t`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelQueryMemoryProtection

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 359)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `WFcfL2lzido`

```c
int32_t sceKernelQueryMemoryProtection(void *, void **, void **, int32_t *);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`void **`)
3. `non nommé` (`void **`)
4. `non nommé` (`int32_t *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelRead

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 363)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Cg4srZ6TKbU`

```c
size_t sceKernelRead(int32_t, void *, size_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`void *`)
3. `non nommé` (`size_t`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelReadTsc

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 365)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `-2IRUCO--PM`

```c
uint64_t sceKernelReadTsc(void);
```

**Retour**: `uint64_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelReadv

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 367)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `QqxBetgJH+g`

```c
size_t sceKernelReadv(int32_t, const OrbisKernelIovec *, int);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const OrbisKernelIovec *`)
3. `non nommé` (`int`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelReleaseDirectMemory

Libère de la mémoire directe.

- Header: `orbis/libkernel.h` (line 371)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `MBuItvba6z8`

```c
int32_t sceKernelReleaseDirectMemory(off_t, size_t);
```

**Paramètres**

1. `physicalAddr` (`off_t`): Adresse physique.
2. `length` (`size_t`): Taille.

**Retour**: `int32_t`

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelReleaseFlexibleMemory

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 373)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `teiItL2boFw`

```c
int32_t sceKernelReleaseFlexibleMemory(void *, size_t);
```

**Paramètres**

1. `non nommé` (`void *`)
2. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelRename

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 375)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `52NcYU9+lEo`

```c
int32_t sceKernelRename(const char *oldfilename, const char *newfilename);
```

**Paramètres**

1. `oldfilename` (`const char *`)
2. `newfilename` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelReserveVirtualRange

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 379)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `7oxv3PPCumo`

```c
int32_t sceKernelReserveVirtualRange(void **, size_t, int32_t, size_t);
```

**Paramètres**

1. `non nommé` (`void **`)
2. `non nommé` (`size_t`)
3. `non nommé` (`int32_t`)
4. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelRmdir

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 381)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `naInUjYt3so`

```c
int32_t sceKernelRmdir(const char *folder);
```

**Paramètres**

1. `folder` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSendNotificationRequest

Affiche une notification système. Pratique pour déboguer.

- Header: `orbis/libkernel.h` (line 383)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `zl7hupSO0C0`

```c
int32_t sceKernelSendNotificationRequest(int32_t device, OrbisNotificationRequest* req, size_t size, int32_t blocking);
```

Commentaire du header: reverse engineered by flatz and OSM

**Paramètres**

1. `device` (`int32_t`): 0.
2. `req` (`OrbisNotificationRequest*`): Structure remplie.
3. `size` (`size_t`): sizeof(OrbisNotificationRequest).
4. `blocking` (`int32_t`): 0.

**Retour**: `int32_t`

**Utilisation dans les exemples**

`samples/trophies/trophies/util.h:21`

```cpp
	Buffer.targetId = -1;
	strcpy(Buffer.iconUri, "cxml://psnotification/tex_icon_champions_league");

	sceKernelSendNotificationRequest(0, &Buffer, 3120, 0);
}

inline static void KernelPrintOut(const char* FMT, ...)
```


**Commits ayant modifié la déclaration**: b48ec8d, edcd33f, d515929, 07bd286, 4250bf6

**Guides**: libc-cpp

### sceKernelSetCompressionAttribute

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 389)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `FeBOnMEm0SY`

```c
int32_t sceKernelSetCompressionAttribute(int32_t, int);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 391)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `IOnSvHzqu6A`

```c
int32_t sceKernelSetEventFlag(OrbisKernelEventFlag, uint64_t);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag`)
2. `non nommé` (`uint64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetFsstParam

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 393)
- Édition de liens: `-lkernel`, `-lkernel_cpumode`, `-lkernel_sys`
- NID: `VjBtg5Btl94`

```c
int32_t sceKernelSetFsstParam(int32_t, void *);
```

Commentaire du header: Empty Comment - 2nd arg is OrbisKernelCpumask (needs reversed)

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`void *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetPrtAperture

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 401)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BohYr-F7-is`

```c
int32_t sceKernelSetPrtAperture(int32_t, void *, size_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`void *`)
3. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSetVirtualRangeName

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 407)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `DGMG3JshrZU`

```c
int32_t sceKernelSetVirtualRangeName(const void *, size_t, const char *);
```

**Paramètres**

1. `non nommé` (`const void *`)
2. `non nommé` (`size_t`)
3. `non nommé` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelSignalSema

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 411)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4czppHBiriw`

```c
int32_t sceKernelSignalSema(OrbisKernelSema, int);
```

**Paramètres**

1. `non nommé` (`OrbisKernelSema`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSleep

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 413)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `-ZR+hG7aDHw`

```c
int32_t sceKernelSleep(uint32_t);
```

**Paramètres**

1. `non nommé` (`uint32_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelStat

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 415)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `eV9wAD2riIA`

```c
int32_t sceKernelStat(const char *, OrbisKernelStat *);
```

**Paramètres**

1. `non nommé` (`const char *`)
2. `non nommé` (`OrbisKernelStat *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelStopUnloadModule

Arrête et décharge un module chargé.

- Header: `orbis/libkernel.h` (line 417)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `QKd0qM58Qes`

```c
int32_t sceKernelStopUnloadModule(OrbisKernelModule, size_t, const void *, uint32_t, void *, int32_t *);
```

**Paramètres**

1. `handle` (`OrbisKernelModule`): Handle du module.
2. `argc` (`size_t`): 0.
3. `argv` (`const void *`): NULL.
4. `flags` (`uint32_t`): 0.
5. `option` (`void *`): NULL.
6. `result` (`int32_t *`): Sortie : retour de module_stop.

**Retour**: `int32_t`

**Utilisation dans les exemples**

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


**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelSync

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 423)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `uvT2iYBBnkY`

```c
void sceKernelSync(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### sceKernelTriggerUserEvent

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 431)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `F6e0kwo4cnk`

```c
int32_t sceKernelTriggerUserEvent(OrbisKernelEqueue, int32_t, void*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEqueue`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelTruncate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 433)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `WlyEA-sLDf0`

```c
int32_t sceKernelTruncate(const char *, off_t);
```

**Paramètres**

1. `non nommé` (`const char *`)
2. `non nommé` (`off_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelUnlink

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 435)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `AUXVxWeJU-A`

```c
int32_t sceKernelUnlink(const char *);
```

**Paramètres**

1. `non nommé` (`const char *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelUsleep

Suspend le thread courant.

- Header: `orbis/libkernel.h` (line 437)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1jfXLRVzisc`

```c
int32_t sceKernelUsleep(uint32_t);
```

**Paramètres**

1. `microseconds` (`uint32_t`): Durée en microsecondes.

**Retour**: `int32_t`

**Utilisation dans les exemples**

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

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: controller, exceptions-threads, first-project, lib-libkernel

### sceKernelUtimes

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 439)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `0Cq8ipKr9n0`

```c
int32_t sceKernelUtimes(const char *, const OrbisKernelTimeval *);
```

**Paramètres**

1. `non nommé` (`const char *`)
2. `non nommé` (`const OrbisKernelTimeval *`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelUuidCreate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 441)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Xjoosiw+XPI`

```c
int32_t sceKernelUuidCreate(OrbisKernelUuid*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelUuid*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelVirtualQuery

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 443)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `rVjRvHJ0X6c`

```c
int32_t sceKernelVirtualQuery(const void *, int32_t, OrbisKernelVirtualQueryInfo *, size_t);
```

**Paramètres**

1. `non nommé` (`const void *`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`OrbisKernelVirtualQueryInfo *`)
4. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWaitEqueue

Attend des événements sur une file.

- Header: `orbis/libkernel.h` (line 445)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `fzyMKs9kim0`

```c
int32_t sceKernelWaitEqueue(OrbisKernelEqueue, OrbisKernelEvent*, int32_t, int32_t*, OrbisKernelUseconds*);
```

**Paramètres**

1. `eq` (`OrbisKernelEqueue`): File.
2. `events` (`OrbisKernelEvent*`): Sortie : événements.
3. `num` (`int32_t`): Nombre maximal.
4. `out` (`int32_t*`): Sortie : nombre reçu.
5. `timeout` (`OrbisKernelUseconds*`): Délai en microsecondes ; NULL pour attendre sans limite.

**Retour**: `int32_t` : 0 en cas de succès.

**Utilisation dans les exemples**

`samples/_common/graphics.cpp:191`

```cpp
			break;
			
		// Wait on next flip event
		if(sceKernelWaitEqueue(this->flipQueue, &evt, 1, &count, 0) != 0)
			break;
	}
}
```


**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

**Guides**: lib-libkernel

### sceKernelWaitEventFlag

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 447)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `JTvBflhYazQ`

```c
int32_t sceKernelWaitEventFlag(OrbisKernelEventFlag, uint64_t, uint32_t, uint64_t*, OrbisKernelUseconds*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelEventFlag`)
2. `non nommé` (`uint64_t`)
3. `non nommé` (`uint32_t`)
4. `non nommé` (`uint64_t*`)
5. `non nommé` (`OrbisKernelUseconds*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWaitSema

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 449)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Zxa0VhQVTsk`

```c
int32_t sceKernelWaitSema(OrbisKernelSema, int32_t, OrbisKernelUseconds*);
```

**Paramètres**

1. `non nommé` (`OrbisKernelSema`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`OrbisKernelUseconds*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWrite

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 451)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4wSze92BhLI`

```c
size_t sceKernelWrite(int32_t, const void *, size_t);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const void *`)
3. `non nommé` (`size_t`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### sceKernelWritev

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 453)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `kAt6VDbHmro`

```c
size_t sceKernelWritev(int32_t, const OrbisKernelIovec *);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`const OrbisKernelIovec *`)

**Retour**: `size_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 459)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `62KCwEMmzcM`

```c
int32_t scePthreadAttrDestroy(OrbisPthreadAttr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGet

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 461)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `x1X76arYMxU`

```c
int32_t scePthreadAttrGet(OrbisPthread, OrbisPthreadAttr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`OrbisPthreadAttr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetaffinity

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 463)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `8+s5BzZjxSg`

```c
int32_t scePthreadAttrGetaffinity(const OrbisPthreadAttr*, void*);
```

**Paramètres**

1. `non nommé` (`const OrbisPthreadAttr*`)
2. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetdetachstate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 466)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `JaRMy+QcpeU`

```c
int32_t scePthreadAttrGetdetachstate(const OrbisPthreadAttr*, int32_t*);
```

Commentaire du header: void* is OrbisKernelCpumask, need to port OrbisKernelCpumask for above.. -cv

**Paramètres**

1. `non nommé` (`const OrbisPthreadAttr*`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetguardsize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 468)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `txHtngJ+eyc`

```c
int32_t scePthreadAttrGetguardsize(const OrbisPthreadAttr*, size_t*);
```

**Paramètres**

1. `non nommé` (`const OrbisPthreadAttr*`)
2. `non nommé` (`size_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetstack

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 478)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `-quPa4SEJUw`

```c
int32_t scePthreadAttrGetstack(const OrbisPthreadAttr* __restrict, void** __restrict, size_t* __restrict);
```

**Paramètres**

1. `__restrict` (`const OrbisPthreadAttr*`)
2. `__restrict` (`void**`)
3. `__restrict` (`size_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetstackaddr

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 480)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Ru36fiTtJzA`

```c
int32_t scePthreadAttrGetstackaddr(const OrbisPthreadAttr*, void**);
```

**Paramètres**

1. `non nommé` (`const OrbisPthreadAttr*`)
2. `non nommé` (`void**`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrGetstacksize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 482)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `-fA+7ZlGDQs`

```c
int32_t scePthreadAttrGetstacksize(const OrbisPthreadAttr*, size_t*);
```

**Paramètres**

1. `non nommé` (`const OrbisPthreadAttr*`)
2. `non nommé` (`size_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 484)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `nsYoNRywwNg`

```c
int32_t scePthreadAttrInit(OrbisPthreadAttr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetaffinity

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 486)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `3qxgM4ezETA`

```c
int32_t scePthreadAttrSetaffinity(OrbisPthreadAttr*, uint64_t);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`uint64_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetdetachstate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 491)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `-Wreprtu0Qs`

```c
int32_t scePthreadAttrSetdetachstate(OrbisPthreadAttr*, int);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetguardsize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 493)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `El+cQ20DynU`

```c
int32_t scePthreadAttrSetguardsize(OrbisPthreadAttr*, size_t);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetinheritsched

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 495)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `eXbUSpEaTsA`

```c
void scePthreadAttrSetinheritsched(OrbisPthreadAttr*, int);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`int`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetschedparam

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 497)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `DzES9hQF4f4`

```c
void scePthreadAttrSetschedparam(OrbisPthreadAttr*, struct sched_param*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`struct sched_param*`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetstack

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 503)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Bvn74vj6oLo`

```c
int32_t scePthreadAttrSetstack(OrbisPthreadAttr*, void*, size_t);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`void*`)
3. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetstackaddr

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 505)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `F+yfmduIBB8`

```c
int32_t scePthreadAttrSetstackaddr(OrbisPthreadAttr*, void*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadAttrSetstacksize

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 507)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `UTXzJbWhhTE`

```c
int32_t scePthreadAttrSetstacksize(OrbisPthreadAttr*, size_t);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadAttr*`)
2. `non nommé` (`size_t`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierattrDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 509)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `oT-j4DqJHY8`

```c
int32_t scePthreadBarrierattrDestroy(OrbisPthreadBarrierattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadBarrierattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierattrInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 513)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `SDkV9xhINKI`

```c
int32_t scePthreadBarrierattrInit(OrbisPthreadBarrierattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadBarrierattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 517)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `HudB2Jv2MPY`

```c
int32_t scePthreadBarrierDestroy(OrbisPthreadBarrier*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadBarrier*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 519)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `5dgOEPsEGqw`

```c
int32_t scePthreadBarrierInit(OrbisPthreadBarrier*, const OrbisPthreadBarrierattr*, unsigned, const char*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadBarrier*`)
2. `non nommé` (`const OrbisPthreadBarrierattr*`)
3. `non nommé` (`unsigned`)
4. `non nommé` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadBarrierWait

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 521)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `t9vVyTglqHQ`

```c
int32_t scePthreadBarrierWait(OrbisPthreadBarrier*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadBarrier*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCancel

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 523)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `qBDmpCyGssE`

```c
int32_t scePthreadCancel(OrbisPthread);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondattrDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 525)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `waPcxYiR3WA`

```c
int32_t scePthreadCondattrDestroy(OrbisPthreadCondattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCondattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondattrInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 531)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `m5-2bsNfv7s`

```c
int32_t scePthreadCondattrInit(OrbisPthreadCondattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCondattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondBroadcast

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 537)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `JGgj7Uvrl+A`

```c
int32_t scePthreadCondBroadcast(OrbisPthreadCond*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 539)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `g+PZd2hiacg`

```c
int32_t scePthreadCondDestroy(OrbisPthreadCond*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 541)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `2Tb92quprl0`

```c
int32_t scePthreadCondInit(OrbisPthreadCond*, const OrbisPthreadCondattr*, const char*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)
2. `non nommé` (`const OrbisPthreadCondattr*`)
3. `non nommé` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondSignal

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 543)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `kDh-NfxgMtE`

```c
int32_t scePthreadCondSignal(OrbisPthreadCond*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondSignalto

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 545)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `o69RpYO-Mu0`

```c
int32_t scePthreadCondSignalto(OrbisPthreadCond*, OrbisPthread);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)
2. `non nommé` (`OrbisPthread`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondTimedwait

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 547)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BmMjYxmew1w`

```c
int32_t scePthreadCondTimedwait(OrbisPthreadCond*, OrbisPthreadMutex*, OrbisKernelUseconds);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)
2. `non nommé` (`OrbisPthreadMutex*`)
3. `non nommé` (`OrbisKernelUseconds`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCondWait

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 549)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `WKAXJ4XBPQ4`

```c
int32_t scePthreadCondWait(OrbisPthreadCond*, OrbisPthreadMutex*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadCond*`)
2. `non nommé` (`OrbisPthreadMutex*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadCreate

Crée un thread via l'API Sony. En C++, std::thread est aussi disponible.

- Header: `orbis/libkernel.h` (line 551)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `6UgtwV+0zb4`

```c
int32_t scePthreadCreate(OrbisPthread *, const OrbisPthreadAttr *, void*(*F)(void*), void *, const char *);
```

**Paramètres**

1. `thread` (`OrbisPthread *`): Sortie : handle.
2. `attr` (`const OrbisPthreadAttr *`): Attributs ou NULL.
3. `F` (`void*(*)(void*)`): Fonction d'entrée.
4. `arg` (`void *`): Argument transmis.
5. `name` (`const char *`): Nom du thread.

**Retour**: `int32_t` : 0 en cas de succès.

**Commits ayant modifié la déclaration**: b48ec8d, 26c3d1d, d515929, 07bd286, 4250bf6

**Guides**: exceptions-threads, lib-libkernel

### scePthreadDetach

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 553)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `4qGrR6eoP9Y`

```c
int32_t scePthreadDetach(OrbisPthread);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadEqual

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 555)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `3PtV6p3QNX4`

```c
int32_t scePthreadEqual(OrbisPthread, OrbisPthread);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`OrbisPthread`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadExit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 557)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `3kg7rT0NQIs`

```c
void scePthreadExit(void*);
```

**Paramètres**

1. `non nommé` (`void*`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### scePthreadGetaffinity

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 559)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `rcrVFJsQWRY`

```c
void scePthreadGetaffinity(OrbisPthread, uint64_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`uint64_t*`)

**Retour**: `void`

**Commits ayant modifié la déclaration**: 26c3d1d, d515929, 07bd286, 4250bf6

### scePthreadGetcpuclockid

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 563)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `tWFPPuAJxks`

```c
int32_t scePthreadGetcpuclockid(OrbisPthread, clockid_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`clockid_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadGetname

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 565)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `How7B8Oet6k`

```c
int32_t scePthreadGetname(OrbisPthread, char*);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadGetprio

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 567)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1tKyG7RlMJo`

```c
int32_t scePthreadGetprio(OrbisPthread, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadGetspecific

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 571)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `eoht7mQOCmo`

```c
void* scePthreadGetspecific(OrbisPthreadKey);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadKey`)

**Retour**: `void*`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### scePthreadGetthreadid

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 573)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `EI-5-jlq2dE`

```c
int32_t scePthreadGetthreadid(void);
```

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadJoin

Attend la fin d'un thread.

- Header: `orbis/libkernel.h` (line 575)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `onNY9Byn-W8`

```c
int32_t scePthreadJoin(OrbisPthread, void**);
```

**Paramètres**

1. `thread` (`OrbisPthread`): Thread.
2. `value` (`void**`): Sortie : valeur de retour.

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadKeyCreate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 577)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `geDaqgH9lTg`

```c
int32_t scePthreadKeyCreate(OrbisPthreadKey*, void(*destructor)(void*));
```

**Paramètres**

1. `non nommé` (`OrbisPthreadKey*`)
2. `destructor` (`void(*)(void*)`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadKeyDelete

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 579)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `PrdHuuDekhY`

```c
int32_t scePthreadKeyDelete(OrbisPthreadKey);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadKey`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 585)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `smWEktiyyG0`

```c
int32_t scePthreadMutexattrDestroy(OrbisPthreadMutexattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrGetprioceiling

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 589)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `SgjMpyH9Z9I`

```c
int32_t scePthreadMutexattrGetprioceiling(OrbisPthreadMutexattr*, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrGetprotocol

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 591)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `GoTmFeui+hQ`

```c
int32_t scePthreadMutexattrGetprotocol(OrbisPthreadMutexattr*, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrGettype

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 595)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `gquEhBrS2iw`

```c
int32_t scePthreadMutexattrGettype(OrbisPthreadMutexattr*, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 597)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `F8bUHwAG284`

```c
int32_t scePthreadMutexattrInit(OrbisPthreadMutexattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrSetprioceiling

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 601)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `532IaQguwMg`

```c
int32_t scePthreadMutexattrSetprioceiling(OrbisPthreadMutexattr*, int);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrSetprotocol

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 603)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `1FGvU0i9saQ`

```c
int32_t scePthreadMutexattrSetprotocol(OrbisPthreadMutexattr*, int);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexattrSettype

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 607)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `iMp8QpE+XO4`

```c
int32_t scePthreadMutexattrSettype(OrbisPthreadMutexattr*, int);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutexattr*`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 609)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `2Of0f+3mhhE`

```c
int32_t scePthreadMutexDestroy(OrbisPthreadMutex*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexGetprioceiling

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 611)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `5mO+cXIAaRI`

```c
int32_t scePthreadMutexGetprioceiling(OrbisPthreadMutex*, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 617)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `cmo1RIYva9o`

```c
int32_t scePthreadMutexInit(OrbisPthreadMutex*, const OrbisPthreadMutexattr*, const char*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)
2. `non nommé` (`const OrbisPthreadMutexattr*`)
3. `non nommé` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexLock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 621)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `9UK1vLZQft4`

```c
int32_t scePthreadMutexLock(OrbisPthreadMutex*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexSetprioceiling

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 623)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `XAzZo12sbN8`

```c
int32_t scePthreadMutexSetprioceiling(OrbisPthreadMutex*, int32_t, int32_t*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)
2. `non nommé` (`int32_t`)
3. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexTimedlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 629)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `IafI2PxcPnQ`

```c
int32_t scePthreadMutexTimedlock(OrbisPthreadMutex*, OrbisKernelUseconds);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)
2. `non nommé` (`OrbisKernelUseconds`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexTrylock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 631)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `upoVrzMHFeE`

```c
int32_t scePthreadMutexTrylock(OrbisPthreadMutex*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadMutexUnlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 633)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `tn3VlD0hG60`

```c
int32_t scePthreadMutexUnlock(OrbisPthreadMutex*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadMutex*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadOnce

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 635)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `14bOACANTBo`

```c
int32_t scePthreadOnce(OrbisPthreadOnce*, void(*init)(void));
```

**Paramètres**

1. `non nommé` (`OrbisPthreadOnce*`)
2. `init` (`void(*)(void)`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRename

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 637)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `GBUY7ywdULE`

```c
int32_t scePthreadRename(OrbisPthread, const char*);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockattrDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 643)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `i2ifZ3fS2fo`

```c
int32_t scePthreadRwlockattrDestroy(OrbisPthreadRwlockattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlockattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockattrInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 647)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `yOfGg-I1ZII`

```c
int32_t scePthreadRwlockattrInit(OrbisPthreadRwlockattr*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlockattr*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockDestroy

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 651)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `BB+kb08Tl9A`

```c
int32_t scePthreadRwlockDestroy(OrbisPthreadRwlock*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockInit

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 653)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `6ULAa0fq4jA`

```c
int32_t scePthreadRwlockInit(OrbisPthreadRwlock*, const OrbisPthreadRwlockattr*, const char*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)
2. `non nommé` (`const OrbisPthreadRwlockattr*`)
3. `non nommé` (`const char*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockRdlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 655)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `Ox9i0c7L5w0`

```c
int32_t scePthreadRwlockRdlock(OrbisPthreadRwlock*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTimedrdlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 657)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `iPtZRWICjrM`

```c
int32_t scePthreadRwlockTimedrdlock(OrbisPthreadRwlock*, OrbisKernelUseconds);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)
2. `non nommé` (`OrbisKernelUseconds`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTimedwrlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 659)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `adh--6nIqTk`

```c
int32_t scePthreadRwlockTimedwrlock(OrbisPthreadRwlock*, OrbisKernelUseconds);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)
2. `non nommé` (`OrbisKernelUseconds`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTryrdlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 661)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `XD3mDeybCnk`

```c
int32_t scePthreadRwlockTryrdlock(OrbisPthreadRwlock*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockTrywrlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 663)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `bIHoZCTomsI`

```c
int32_t scePthreadRwlockTrywrlock(OrbisPthreadRwlock*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockUnlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 665)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `+L98PIbGttk`

```c
int32_t scePthreadRwlockUnlock(OrbisPthreadRwlock*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadRwlockWrlock

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 667)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `mqdNorrB+gI`

```c
int32_t scePthreadRwlockWrlock(OrbisPthreadRwlock*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadRwlock*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSelf

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 669)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `aI+OeCz8xrQ`

```c
OrbisPthread scePthreadSelf();
```

**Retour**: `OrbisPthread`

**Commits ayant modifié la déclaration**: b15fc9c, d515929, 07bd286, 4250bf6

### scePthreadSetcancelstate

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 675)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `OAmWq+OHSjw`

```c
int32_t scePthreadSetcancelstate(int32_t, int32_t*);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSetcanceltype

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 677)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `sCJd99Phct0`

```c
int32_t scePthreadSetcanceltype(int32_t, int32_t*);
```

**Paramètres**

1. `non nommé` (`int32_t`)
2. `non nommé` (`int32_t*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSetprio

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 683)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `W0Hpm2X0uPE`

```c
int32_t scePthreadSetprio(OrbisPthread, int);
```

**Paramètres**

1. `non nommé` (`OrbisPthread`)
2. `non nommé` (`int`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadSetspecific

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 687)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `+BzXYkqYeLE`

```c
int32_t scePthreadSetspecific(OrbisPthreadKey, const void*);
```

**Paramètres**

1. `non nommé` (`OrbisPthreadKey`)
2. `non nommé` (`const void*`)

**Retour**: `int32_t`

**Commits ayant modifié la déclaration**: b48ec8d, d515929, 07bd286, 4250bf6

### scePthreadTestcancel

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 695)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `LapIb799SSE`

```c
void scePthreadTestcancel(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### scePthreadYield

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 699)
- Édition de liens: `-lkernel`, `-lkernel_sys`
- NID: `T72hz6ffq08`

```c
void scePthreadYield(void);
```

**Retour**: `void`

**Commits ayant modifié la déclaration**: d515929, 07bd286, 4250bf6

### ioctl

Aucune description rédigée : seule la déclaration du header est connue.

- Header: `orbis/libkernel.h` (line 701)
- Édition de liens: `-lkernel`, `-lkernel_jvm`, `-lkernel_psmkit`, `-lkernel_qadisc`, `-lkernel_sys`
- NID: `PfccT7qURYE`

```c
int ioctl(int fd, unsigned long request, ...);
```

Commentaire du header: This is a redeclaration of the one used by FreeBSD, do not change this.

**Paramètres**

1. `fd` (`int`)
2. `request` (`unsigned long`)
3. `non nommé` (`...`)

**Retour**: `int`

**Commits ayant modifié la déclaration**: 7bbeba0, b48ec8d, d515929, 07bd286

## Symboles sans prototype (déclarés void nom(); : paramètres et retour inconnus) (libkernel.h)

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

