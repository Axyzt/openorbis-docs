# The Makefile

Here is the typical `hello_world` Makefile, split by role. Every sample is based on it.

## Variables to edit

```makefile
TITLE       := OpenOrbis Hello World Sample
VERSION     := 1.00
TITLE_ID    := BREW00083
CONTENT_ID  := IV0000-BREW00083_00-HELLOWORLD000000

LIBS        := -lc -lkernel -lc++
#EXTRAFLAGS  :=

ASSETS      := $(wildcard assets/**/*)
LIBMODULES  := $(wildcard sce_module/*)
```

> [!WARN]
> `$(wildcard assets/**/*)` only goes **one** level deep: `assets/images/a.png` is included, but neither `assets/a.png` nor `assets/images/ui/b.png`.

## Paths and objects

```makefile
TOOLCHAIN   := $(OO_PS4_TOOLCHAIN)
PROJDIR     := $(shell basename $(CURDIR))
COMMONDIR   := $(TOOLCHAIN)/samples/_common
INTDIR      := $(PROJDIR)/x64/Debug

CFILES      := $(wildcard $(PROJDIR)/*.c)
CPPFILES    := $(wildcard $(PROJDIR)/*.cpp)
OBJS        := $(patsubst $(PROJDIR)/%.c, $(INTDIR)/%.o, $(CFILES)) \
               $(patsubst $(PROJDIR)/%.cpp, $(INTDIR)/%.o, $(CPPFILES))
```

Only files directly inside `$(PROJDIR)/` are compiled.

## Flags and tools

```makefile
CFLAGS   := --target=x86_64-pc-freebsd12-elf -fPIC -funwind-tables -c $(EXTRAFLAGS) -isysroot $(TOOLCHAIN) -isystem $(TOOLCHAIN)/include
CXXFLAGS := $(CFLAGS) -isystem $(TOOLCHAIN)/include/c++/v1
LDFLAGS  := -m elf_x86_64 -pie --script $(TOOLCHAIN)/link.x --eh-frame-hdr -L$(TOOLCHAIN)/lib $(LIBS) $(TOOLCHAIN)/lib/crt1.o

UNAME_S  := $(shell uname -s)
ifeq ($(UNAME_S),Linux)
    CC := clang
    CCX := clang++
    LD := ld.lld
    CDIR := linux
endif
ifeq ($(UNAME_S),Darwin)
    CC := /usr/local/opt/llvm/bin/clang
    CCX := /usr/local/opt/llvm/bin/clang++
    LD := /usr/local/opt/llvm/bin/ld.lld
    CDIR := macos
endif
```

## Rules

| Target | Produces | Tool |
|---|---|---|
| `$(INTDIR)/%.o` | objects | clang / clang++ |
| `eboot.bin` | ELF then SELF | ld.lld, create-fself |
| `sce_sys/param.sfo` | metadata | PkgTool.Core `sfo_new`, `sfo_setentry` |
| `pkg.gp4` | package project | create-gp4 |
| `$(CONTENT_ID).pkg` | final package | PkgTool.Core `pkg_build` |
| `clean` | removes outputs | |

> [!NOTE]
> `param.sfo` depends on the `Makefile`: changing `TITLE` or `VERSION` regenerates it.

## Using the samples' shared code

Graphical samples use `samples/_common/` (`Scene2D`, `PNG`, `log.h`). For your own project, the simplest option is to copy those files into your source folder. For text, add:

```makefile
EXTRAFLAGS := -DGRAPHICS_USES_FONT
LIBS       := -lc -lkernel -lc++ -lSceVideoOut -lSceSysmodule -lSceFreeType
```
