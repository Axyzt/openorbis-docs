# Building the toolchain

Only needed if you start from the Git repository. The up-to-date reference is `.github/workflows/toolchain.yml` (Ubuntu 22.04, LLVM 10 to 18, Go 1.17).

## CI steps

1. **musl**: `./configure --target=x86_64-scei-ps4 --disable-shared CC=clang CFLAGS="-fPIC -DPS4 -D_LIBUNWIND_IS_BAREMETAL=1"`, `make`, copy into `include/` and `lib/`;
2. **create-fself**: `go build -modfile=go-linux.mod` for each platform;
3. **stubs**: [orbis-lib-gen](/ai/en/docs/orbis-lib-gen.md);
4. **archives**: libcxx, SDL2, create-gp4, readoelf downloaded from their releases;
5. **LibOrbisPkg** 0.2.231: PkgEditor and PkgTool.Core;
6. **crtlib**: `clang crtlib.c -fPIC -c -o ../../lib/crtlib.o`;
7. **compiler-rt** merged into `libc.a` with `llvm-ar -M`;
8. **modules**: `src/modules/build-and-copy.sh`;
9. **archive**, then build of every sample.

> [!WARN]
> `build/build.sh` is an old script: it still builds `create-eboot` and `create-lib` from paths that no longer exist in the repository. Follow the workflow.

## CRT and modules

- `src/crt/crtlib.c`: PRX entry point; `module_start` walks `init_array`.
- `src/modules/libc`, `libSceFios2`: empty modules required in packages.
- `src/modules/right`: `right.sprx`.

## Tests

`tests/` holds regression tests (`fptr`, `tls`, `malloc_lock_benchmarking`) to run on a console.

> [!NOTE]
> `tests/Makefile` also calls `create-eboot`: replace it with `create-fself` and `--eboot`.
