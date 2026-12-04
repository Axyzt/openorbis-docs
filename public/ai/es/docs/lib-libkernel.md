# libkernel

libkernel is one of the system's largest libraries: BSD and Sony calls, event queues, `scePthread` threads, dynamic linking, direct memory, scheduling, synchronisation.

## Direct memory

```c
int sceKernelAllocateDirectMemory(off_t searchStart, off_t searchEnd, size_t length, size_t align, int type, off_t *physicalAddrDest);
int32_t sceKernelMapDirectMemory(void **virtualAddr, size_t length, int32_t protections, int32_t flags, off_t physicalAddr, size_t align);
int sceKernelReleaseDirectMemory(off_t physicalAddr, size_t length);
```

`sceKernelGetDirectMemorySize()` gives the available size.

| Memory type | Value |
|---|---|
| `ORBIS_KERNEL_WB_ONION` | `0x0` |
| `ORBIS_KERNEL_WC_GARLIC` | `0x3` |
| `ORBIS_KERNEL_WB_GARLIC` | `0xA` |

| Protection | CPU | GPU |
|---|---|---|
| Read | `0x01` | `0x10` |
| Write | `0x02` | `0x20` |
| Execute | `0x04` | |

## Event queues

```c
int32_t sceKernelCreateEqueue(OrbisKernelEqueue *outEq, const char *name);
int32_t sceKernelWaitEqueue(OrbisKernelEqueue eq, OrbisKernelEvent *ev, int32_t num, int32_t *out, OrbisKernelUseconds *timeout);
int32_t sceKernelAddFileEvent(OrbisKernelEqueue eq, int32_t fd, int32_t watch, void *udata);
```

> [!NOTE]
> The repository's documentation is old for some prototypes. When in doubt, the [reference generated from the header](/ai/en/api/libkernel.md) wins.

## Threads and time

```c
int32_t scePthreadCreate(OrbisPthread *thread, const OrbisPthreadAttr *attr, void *(*entry)(void *), void *arg, const char *name);
int sceKernelUsleep(unsigned int microseconds);
```

## Modules

`sceKernelLoadStartModule` and `sceKernelDlsym`: see [PRX libraries](/ai/es/docs/prx-libraries.md).

## libc memory

The `sceLibcHeapSize` globals and friends were needed with the old libc. **Since the move to musl, they are ignored.**
