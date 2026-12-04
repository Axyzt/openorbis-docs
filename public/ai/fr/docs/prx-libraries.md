# Bibliothèques PRX

## Créer une bibliothèque PRX

L'exemple `library_example` produit deux fichiers :

- `libExample.prx` : chargée par la console ;
- `libExample_stub.so` : stub pour l'édition de liens sur le PC.

```cpp title=lib.cpp
#include <stdio.h>
#include <string.h>
#include <sstream>

int testLibraryFunction(char *buf, size_t buf_size, int num)
{
    std::ostringstream os;
    os << "Hi I'm from the library! You passed: " << num;
    strncpy(buf, os.str().c_str(), buf_size);
    return 0;
}
```

Différences avec une application :

| | Application | Bibliothèque |
|---|---|---|
| CRT | `crt1.o` | `crtlib.o` |
| create-fself | `--eboot "eboot.bin"` | `--lib=libExample.prx` |
| Point d'entrée | `main` | `module_start` / `module_stop` (fournis par crtlib) |

Le stub est compilé à partir de fichiers `*.stub.cpp` (ou `*.stub.c`) contenant des fonctions vides :

```bash
clang -target x86_64-pc-linux-gnu -shared -fuse-ld=lld -ffreestanding -nostdlib -fno-builtin *.o.stub -o libExample_stub.so
```

> [!WARN]
> La fonction du stub doit avoir **la même signature** que l'implémentation. Dans l'exemple actuel, le stub et le header déclarent `testLibraryFunction()` sans paramètre alors que `lib.cpp` en prend trois : le symbole mangled diffère.

## Charger à l'exécution

```cpp title=using_library
int (*testLibraryFunction)(char *, size_t, int) = NULL;

int lib = sceKernelLoadStartModule("/app0/sce_module/libExample.prx", 0, NULL, 0, 0, 0);

if (lib > 0 && sceKernelDlsym(lib, "_Z19testLibraryFunctionPcmi", (void **)&testLibraryFunction) == 0) {
    char buf[0x100] = { 0 };
    testLibraryFunction(buf, sizeof(buf), 13371338);
    printf("%s\n", buf);
}
```

Le nom passé à `sceKernelDlsym` est le symbole **C++ mangled**. Déclare tes exports en `extern "C"` pour avoir un nom lisible.
