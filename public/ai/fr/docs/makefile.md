# Le Makefile

Voici le Makefile type de `hello_world`, découpé par rôle. Tous les exemples reposent dessus.

## Variables à modifier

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
> `$(wildcard assets/**/*)` ne descend que d'**un** niveau : `assets/images/a.png` est inclus, mais pas `assets/a.png` ni `assets/images/ui/b.png`.

## Chemins et objets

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

Seuls les fichiers placés directement dans `$(PROJDIR)/` sont compilés.

## Drapeaux et outils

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

## Règles

| Cible | Produit | Outil |
|---|---|---|
| `$(INTDIR)/%.o` | objets | clang / clang++ |
| `eboot.bin` | ELF puis SELF | ld.lld, create-fself |
| `sce_sys/param.sfo` | métadonnées | PkgTool.Core `sfo_new`, `sfo_setentry` |
| `pkg.gp4` | projet de paquet | create-gp4 |
| `$(CONTENT_ID).pkg` | paquet final | PkgTool.Core `pkg_build` |
| `clean` | supprime les sorties | |

> [!NOTE]
> `param.sfo` dépend du `Makefile` : modifier `TITLE` ou `VERSION` le régénère.

## Utiliser le code commun des exemples

Les exemples graphiques utilisent `samples/_common/` (`Scene2D`, `PNG`, `log.h`). Pour ton projet, le plus simple est de copier ces fichiers dans ton dossier de sources. Pour le texte, ajoute :

```makefile
EXTRAFLAGS := -DGRAPHICS_USES_FONT
LIBS       := -lc -lkernel -lc++ -lSceVideoOut -lSceSysmodule -lSceFreeType
```
