# Chaîne de build

```text
.c / .cpp ──clang──▶ .o ──ld.lld──▶ .elf ──create-fself──▶ .oelf ─▶ eboot.bin
                                                                       │
          sce_sys/ + sce_module/ + assets/ ──create-gp4──▶ pkg.gp4 ──PkgTool──▶ .pkg
```

## 1. Compilation

```bash
clang++ --target=x86_64-pc-freebsd12-elf -fPIC -funwind-tables -c \
  -isysroot $OO_PS4_TOOLCHAIN \
  -isystem $OO_PS4_TOOLCHAIN/include \
  -isystem $OO_PS4_TOOLCHAIN/include/c++/v1 \
  -o main.o main.cpp
```

| Option | Pourquoi |
|---|---|
| `--target=x86_64-pc-freebsd12-elf` | Le système de la PS4 est dérivé de FreeBSD, sur processeur x86-64 |
| `-fPIC` | Code indépendant de la position, requis par l'ASLR |
| `-funwind-tables` | Tables de déroulement de pile (exceptions, traces) |
| `-isysroot` / `-isystem` | Évite d'utiliser les headers de la machine hôte |
| `include/c++/v1` | Headers libc++, uniquement pour le C++ |

Les exceptions C++ ne sont **pas** activées par défaut : voir [Exceptions](/ai/fr/docs/exceptions-threads.md).

## 2. Édition de liens

```bash
ld.lld -m elf_x86_64 -pie \
  --script $OO_PS4_TOOLCHAIN/link.x --eh-frame-hdr \
  -L$OO_PS4_TOOLCHAIN/lib -lc -lkernel -lc++ \
  $OO_PS4_TOOLCHAIN/lib/crt1.o \
  main.o -o monapp.elf
```

- `-pie` produit un exécutable relogeable ;
- `link.x` impose la disposition attendue par la console ([détails](/ai/fr/docs/linker-script.md)) ;
- `crt1.o` pour une application, **`crtlib.o` pour une bibliothèque** ;
- chaque `-lSceXxx` ajoute le stub de la bibliothèque système correspondante.

## 3. Conversion en SELF factice

```bash
$OO_PS4_TOOLCHAIN/bin/linux/create-fself \
  -in=monapp.elf -out=monapp.oelf \
  --eboot "eboot.bin" --paid 0x3800000000000011
```

L'outil réécrit l'ELF au [format Sony](/ai/fr/docs/oelf-format.md) (segments propriétaires, symboles remplacés par des NID), puis l'enveloppe dans un SELF factice.

## 4. Paquet

```bash
create-gp4 -out pkg.gp4 --content-id=$CONTENT_ID --files "eboot.bin sce_sys/param.sfo sce_sys/icon0.png ..."
PkgTool.Core pkg_build pkg.gp4 .
```

Voir [Créer un paquet](/ai/fr/docs/packaging.md).
