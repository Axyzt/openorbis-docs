# PRX-bibliotheken

## Create a PRX library

The `library_example` sample produces two files:

- `libExample.prx`: loaded by the console;
- `libExample_stub.so`: stub used for linking on the PC.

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

Differences from an application:

| | Application | Library |
|---|---|---|
| CRT | `crt1.o` | `crtlib.o` |
| create-fself | `--eboot "eboot.bin"` | `--lib=libExample.prx` |
| Entry point | `main` | `module_start` / `module_stop` (provided by crtlib) |

The stub is built from `*.stub.cpp` (or `*.stub.c`) files containing empty functions:

```bash
clang -target x86_64-pc-linux-gnu -shared -fuse-ld=lld -ffreestanding -nostdlib -fno-builtin *.o.stub -o libExample_stub.so
```

> [!WARN]
> The stub function must have **the same signature** as the implementation. In the current sample, the stub and header declare `testLibraryFunction()` with no parameter while `lib.cpp` takes three: the mangled symbol differs.

## Load at run time

```cpp title=using_library
int (*testLibraryFunction)(char *, size_t, int) = NULL;

int lib = sceKernelLoadStartModule("/app0/sce_module/libExample.prx", 0, NULL, 0, 0, 0);

if (lib > 0 && sceKernelDlsym(lib, "_Z19testLibraryFunctionPcmi", (void **)&testLibraryFunction) == 0) {
    char buf[0x100] = { 0 };
    testLibraryFunction(buf, sizeof(buf), 13371338);
    printf("%s\n", buf);
}
```

The name passed to `sceKernelDlsym` is the **mangled C++** symbol. Declare your exports `extern "C"` to get a readable name.
