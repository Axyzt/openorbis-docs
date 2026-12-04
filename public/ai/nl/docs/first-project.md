# Eerste project

## De map aanmaken

Op Linux en macOS bouwt `extra/setup-project.sh` de structuur op basis van `hello_world`:

```bash
mkdir mijnapp && cd mijnapp
sh "$OO_PS4_TOOLCHAIN/extra/setup-project.sh"
```

> [!WARN]
> Het script kopieert **alleen** de Makefile en een `main.cpp`. Kopieer ook `sce_sys/`, `sce_module/` en `assets/`.

```bash
cp -r "$OO_PS4_TOOLCHAIN/samples/hello_world/"{sce_sys,sce_module,assets} .
```

## Structuur

```text
mijnapp/
├── Makefile
├── mijnapp/             # broncode (.c, .cpp)
│   └── main.cpp
├── assets/              # gemount in /app0
├── sce_module/          # libc.prx, libSceFios2.prx
└── sce_sys/             # icon0.png, param.sfo, about/right.sprx
```

De submap met broncode moet **dezelfde naam** hebben als het project.

## De code

```cpp title=mijnapp/main.cpp
#include <stdio.h>
#include <orbis/libkernel.h>

int main(void)
{
    setvbuf(stdout, NULL, _IONBF, 0);   // geen buffering op stdout

    printf("Hello world!\n");
    sceKernelUsleep(2 * 1000000);       // 2 seconden

    for (;;) {}                          // main mag niet terugkeren
}
```

## Metadata en bouwen

```makefile title=Makefile
TITLE       := Mijn applicatie
VERSION     := 1.00
TITLE_ID    := BREW12345
CONTENT_ID  := IV0000-BREW12345_00-MIJNAPPLICATIE00
LIBS        := -lc -lkernel -lc++
```

```bash
make          # eboot.bin, pkg.gp4 en de .pkg
make clean
```

Kopieer de `.pkg` naar een USB-stick en installeer ze via het *Debug Menu*.
