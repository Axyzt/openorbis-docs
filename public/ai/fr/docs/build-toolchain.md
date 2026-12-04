# Compiler le toolchain

Nécessaire uniquement si tu pars du dépôt Git. La référence à jour est `.github/workflows/toolchain.yml` (Ubuntu 22.04, LLVM 10 à 18, Go 1.17).

## Étapes de la CI

1. **musl** : `./configure --target=x86_64-scei-ps4 --disable-shared CC=clang CFLAGS="-fPIC -DPS4 -D_LIBUNWIND_IS_BAREMETAL=1"`, `make`, copie dans `include/` et `lib/` ;
2. **create-fself** : `go build -modfile=go-linux.mod` pour chaque plateforme ;
3. **stubs** : [orbis-lib-gen](/ai/fr/docs/orbis-lib-gen.md) ;
4. **archives** : libcxx, SDL2, create-gp4, readoelf téléchargés depuis leurs releases ;
5. **LibOrbisPkg** 0.2.231 : PkgEditor et PkgTool.Core ;
6. **crtlib** : `clang crtlib.c -fPIC -c -o ../../lib/crtlib.o` ;
7. **compiler-rt** fusionné dans `libc.a` avec `llvm-ar -M` ;
8. **modules** : `src/modules/build-and-copy.sh` ;
9. **archive**, puis compilation de tous les exemples.

> [!WARN]
> `build/build.sh` est un ancien script : il compile encore `create-eboot` et `create-lib` depuis des chemins qui n'existent plus dans le dépôt. Suis le workflow.

## CRT et modules

- `src/crt/crtlib.c` : point d'entrée des PRX ; `module_start` parcourt `init_array`.
- `src/modules/libc`, `libSceFios2` : modules vides exigés dans les paquets.
- `src/modules/right` : `right.sprx`.

## Tests

`tests/` contient des tests de régression (`fptr`, `tls`, `malloc_lock_benchmarking`) à exécuter sur console.

> [!NOTE]
> `tests/Makefile` appelle lui aussi `create-eboot` : remplace-le par `create-fself` avec `--eboot`.
