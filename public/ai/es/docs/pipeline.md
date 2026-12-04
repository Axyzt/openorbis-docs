# Cadena de compilación

```text
.c / .cpp ──clang──▶ .o ──ld.lld──▶ .elf ──create-fself──▶ .oelf ─▶ eboot.bin
                                                                       │
          sce_sys/ + sce_module/ + assets/ ──create-gp4──▶ pkg.gp4 ──PkgTool──▶ .pkg
```

## 1. Compile

```bash
clang++ --target=x86_64-pc-freebsd12-elf -fPIC -funwind-tables -c \
  -isysroot $OO_PS4_TOOLCHAIN \
  -isystem $OO_PS4_TOOLCHAIN/include \
  -isystem $OO_PS4_TOOLCHAIN/include/c++/v1 \
  -o main.o main.cpp
```

| Option | Why |
|---|---|
| `--target=x86_64-pc-freebsd12-elf` | The PS4 system derives from FreeBSD, on an x86-64 processor |
| `-fPIC` | Position independent code, required by ASLR |
| `-funwind-tables` | Stack unwinding tables (exceptions, traces) |
| `-isysroot` / `-isystem` | Keeps the host machine's headers out |
| `include/c++/v1` | libc++ headers, C++ only |

C++ exceptions are **not** enabled by default: see [Exceptions](/ai/es/docs/exceptions-threads.md).

## 2. Link

```bash
ld.lld -m elf_x86_64 -pie \
  --script $OO_PS4_TOOLCHAIN/link.x --eh-frame-hdr \
  -L$OO_PS4_TOOLCHAIN/lib -lc -lkernel -lc++ \
  $OO_PS4_TOOLCHAIN/lib/crt1.o \
  main.o -o myapp.elf
```

- `-pie` produces a relocatable executable;
- `link.x` enforces the layout the console expects ([details](/ai/es/docs/linker-script.md));
- `crt1.o` for an application, **`crtlib.o` for a library**;
- each `-lSceXxx` adds the stub of the matching system library.

## 3. Convert to a fake SELF

```bash
$OO_PS4_TOOLCHAIN/bin/linux/create-fself \
  -in=myapp.elf -out=myapp.oelf \
  --eboot "eboot.bin" --paid 0x3800000000000011
```

The tool rewrites the ELF into [Sony's format](/ai/es/docs/oelf-format.md) (proprietary segments, symbols replaced by NIDs), then wraps it in a fake SELF.

## 4. Package

```bash
create-gp4 -out pkg.gp4 --content-id=$CONTENT_ID --files "eboot.bin sce_sys/param.sfo sce_sys/icon0.png ..."
PkgTool.Core pkg_build pkg.gp4 .
```

See [Create a package](/ai/es/docs/packaging.md).
