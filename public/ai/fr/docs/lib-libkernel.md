# libkernel

libkernel est l'une des plus grosses bibliothèques du système : appels BSD et Sony, files d'événements, threads `scePthread`, liaison dynamique, mémoire directe, ordonnancement, synchronisation.

## Mémoire directe

```c
int sceKernelAllocateDirectMemory(off_t searchStart, off_t searchEnd, size_t length, size_t align, int type, off_t *physicalAddrDest);
int32_t sceKernelMapDirectMemory(void **virtualAddr, size_t length, int32_t protections, int32_t flags, off_t physicalAddr, size_t align);
int sceKernelReleaseDirectMemory(off_t physicalAddr, size_t length);
```

`sceKernelGetDirectMemorySize()` donne la taille disponible.

| Type de mémoire | Valeur |
|---|---|
| `ORBIS_KERNEL_WB_ONION` | `0x0` |
| `ORBIS_KERNEL_WC_GARLIC` | `0x3` |
| `ORBIS_KERNEL_WB_GARLIC` | `0xA` |

| Protection | CPU | GPU |
|---|---|---|
| Lecture | `0x01` | `0x10` |
| Écriture | `0x02` | `0x20` |
| Exécution | `0x04` | |

## Files d'événements

```c
int32_t sceKernelCreateEqueue(OrbisKernelEqueue *outEq, const char *name);
int32_t sceKernelWaitEqueue(OrbisKernelEqueue eq, OrbisKernelEvent *ev, int32_t num, int32_t *out, OrbisKernelUseconds *timeout);
int32_t sceKernelAddFileEvent(OrbisKernelEqueue eq, int32_t fd, int32_t watch, void *udata);
```

> [!NOTE]
> La documentation du dépôt est ancienne sur certains prototypes. En cas de doute, la [référence générée depuis le header](/ai/fr/api/libkernel.md) fait foi.

## Threads et temps

```c
int32_t scePthreadCreate(OrbisPthread *thread, const OrbisPthreadAttr *attr, void *(*entry)(void *), void *arg, const char *name);
int sceKernelUsleep(unsigned int microseconds);
```

## Modules

`sceKernelLoadStartModule` et `sceKernelDlsym` : voir [Bibliothèques PRX](/ai/fr/docs/prx-libraries.md).

## Mémoire de la libc

Les globales `sceLibcHeapSize` et associées étaient nécessaires avec l'ancienne libc. **Depuis le passage à musl, elles sont ignorées.**
