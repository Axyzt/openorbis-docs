# Layout and dependencies

## Toolchain folders

| Folder | Contents |
|---|---|
| `bin/` | Executables: `bin/windows`, `bin/linux`, `bin/macos` |
| `include/` | PS4, EGL/GLES2, KHR, FreeType and stb headers |
| `lib/` | Libraries and stubs (empty in the Git repository) |
| `samples/` | Samples and shared code in `_common/` |
| `scripts/` | Python scripts (ELF analysis, autobuild, make_fself) |
| `src/` | CRT, replacement modules, Visual Studio templates |
| `extra/` | Templates, setup scripts, installers |
| `docs/` | Format specifications and library documentation |
| `build/` | Dockerfile and toolchain build script |
| `tests/` | Regression unit tests (`fptr`, `tls`, `malloc_lock_benchmarking`) |
| `link.x` | Linker script |

## External dependencies

| Project | Role |
|---|---|
| [OpenOrbis/musl](https://github.com/OpenOrbis/musl) | C library, statically linked |
| [OpenOrbis/llvm-project](https://github.com/OpenOrbis/llvm-project) | libc++, libc++abi, libunwind |
| [OpenOrbis/SDL-PS4](https://github.com/OpenOrbis/SDL-PS4) | SDL2 port (znullptr) |
| [OpenOrbis/orbis-lib-gen](https://github.com/OpenOrbis/orbis-lib-gen) | Stub and header generation |
| [OpenOrbis/create-fself](https://github.com/OpenOrbis/create-fself) | `eboot.bin` and `.prx` |
| [OpenOrbis/create-gp4](https://github.com/OpenOrbis/create-gp4) | `.gp4` project files |
| [OpenOrbis/readoelf](https://github.com/OpenOrbis/readoelf) | OELF reader |
| [maxton/LibOrbisPkg](https://github.com/maxton/LibOrbisPkg) | `param.sfo` and `.pkg` |
