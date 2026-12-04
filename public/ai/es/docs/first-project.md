# Primer proyecto

## Crear la carpeta

En Linux y macOS, `extra/setup-project.sh` crea la estructura a partir de `hello_world`:

```bash
mkdir miapp && cd miapp
sh "$OO_PS4_TOOLCHAIN/extra/setup-project.sh"
```

> [!WARN]
> El script **solo** copia el Makefile y un `main.cpp`. Copia también `sce_sys/`, `sce_module/` y `assets/`.

```bash
cp -r "$OO_PS4_TOOLCHAIN/samples/hello_world/"{sce_sys,sce_module,assets} .
```

## Estructura

```text
miapp/
├── Makefile
├── miapp/               # fuentes (.c, .cpp)
│   └── main.cpp
├── assets/              # montado en /app0
├── sce_module/          # libc.prx, libSceFios2.prx
└── sce_sys/             # icon0.png, param.sfo, about/right.sprx
```

La subcarpeta de fuentes debe llamarse **igual** que el proyecto.

## El código

```cpp title=miapp/main.cpp
#include <stdio.h>
#include <orbis/libkernel.h>

int main(void)
{
    setvbuf(stdout, NULL, _IONBF, 0);   // sin búfer en stdout

    printf("Hello world!\n");
    sceKernelUsleep(2 * 1000000);       // 2 segundos

    for (;;) {}                          // main no debe retornar
}
```

## Metadatos y compilación

```makefile title=Makefile
TITLE       := Mi aplicación
VERSION     := 1.00
TITLE_ID    := BREW12345
CONTENT_ID  := IV0000-BREW12345_00-MIAPLICACION0000
LIBS        := -lc -lkernel -lc++
```

```bash
make          # eboot.bin, pkg.gp4 y el .pkg
make clean
```

Copia el `.pkg` a una memoria USB e instálalo desde el *Debug Menu*.
