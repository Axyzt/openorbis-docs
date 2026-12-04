# Introduction

OpenOrbis is an open source toolchain for writing **PS4 homebrew without Sony's official SDK**. It provides headers, library stubs and the tools that turn a Clang-built program into an `eboot.bin`, a `.prx` library or a `.pkg` package.

## What the toolchain contains

| Part | Role |
|---|---|
| `include/orbis` headers | Prototypes and types of PS4 system libraries (reverse engineered) |
| `lib/*.so` stubs | Dummy files the linker resolves symbols against |
| CRT `crt1.o`, `crtlib.o` | Start-up code for applications and libraries |
| musl and libc++ | C library and C++ standard library, statically linked |
| `create-fself` | Converts an ELF into a fake SELF (`eboot.bin` or `.prx`) |
| `create-gp4` | Generates a package's `.gp4` project file |
| `PkgTool.Core`, `PkgEditor` | maxton's LibOrbisPkg tools: `param.sfo` and `.pkg` |
| `readoelf` | `readelf` equivalent for Sony's modified ELF format |
| `samples/` | 18 example programs |

## What you need to run the result

The packages are not signed with Sony's keys. They only install on a **jailbroken** console, through the *Debug Menu*. The toolchain itself contains no jailbreak.

## Project maturity

The repository calls itself **beta**. The roadmap announces:

- **v0.6**: debugging tools (debugger, Visual Studio integration);
- **v0.7**: finished GPU rendering;
- **v1.0**: stable release, with most header inaccuracies resolved.

Headers are incomplete: many system functions are known by name only. The [API reference](/llms.txt) tells them apart.

## Where to start

1. [Install the toolchain](/ai/en/docs/installation.md)
2. [Build the first project](/ai/en/docs/first-project.md)
3. [Understand the build pipeline](/ai/en/docs/pipeline.md)
