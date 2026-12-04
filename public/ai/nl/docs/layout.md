# Structuur en afhankelijkheden

## Mappen

| Map | Inhoud |
|---|---|
| `bin/` | Uitvoerbare bestanden per systeem |
| `include/` | Headers PS4, EGL/GLES2, KHR, FreeType, stb |
| `lib/` | Bibliotheken en stubs (leeg in de Git-repository) |
| `samples/` | Voorbeelden en gedeelde code `_common/` |
| `scripts/` | Python-scripts |
| `src/` | CRT, vervangmodules, sjablonen |
| `extra/` | Sjablonen en installers |
| `docs/` | Formaatspecificaties |
| `build/` | Dockerfile en bouwscript |
| `tests/` | Regressietests |
| `link.x` | Linkerscript |

## Externe afhankelijkheden

| Project | Rol |
|---|---|
| [OpenOrbis/musl](https://github.com/OpenOrbis/musl) | libc |
| [OpenOrbis/llvm-project](https://github.com/OpenOrbis/llvm-project) | libc++, libc++abi, libunwind |
| [OpenOrbis/SDL-PS4](https://github.com/OpenOrbis/SDL-PS4) | SDL2 |
| [OpenOrbis/orbis-lib-gen](https://github.com/OpenOrbis/orbis-lib-gen) | Genereren van stubs |
| [OpenOrbis/create-fself](https://github.com/OpenOrbis/create-fself) | `eboot.bin` en `.prx` |
| [OpenOrbis/create-gp4](https://github.com/OpenOrbis/create-gp4) | `.gp4` |
| [OpenOrbis/readoelf](https://github.com/OpenOrbis/readoelf) | OELF lezen |
| [maxton/LibOrbisPkg](https://github.com/maxton/LibOrbisPkg) | `param.sfo` en `.pkg` |
