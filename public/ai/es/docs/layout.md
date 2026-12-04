# Estructura y dependencias

## Carpetas

| Carpeta | Contenido |
|---|---|
| `bin/` | Ejecutables por sistema |
| `include/` | Headers PS4, EGL/GLES2, KHR, FreeType, stb |
| `lib/` | Bibliotecas y stubs (vacía en el repositorio Git) |
| `samples/` | Ejemplos y código común `_common/` |
| `scripts/` | Scripts de Python |
| `src/` | CRT, módulos de sustitución, plantillas |
| `extra/` | Plantillas e instaladores |
| `docs/` | Especificaciones de formatos |
| `build/` | Dockerfile y script de construcción |
| `tests/` | Pruebas de regresión |
| `link.x` | Script del enlazador |

## Dependencias externas

| Proyecto | Función |
|---|---|
| [OpenOrbis/musl](https://github.com/OpenOrbis/musl) | libc |
| [OpenOrbis/llvm-project](https://github.com/OpenOrbis/llvm-project) | libc++, libc++abi, libunwind |
| [OpenOrbis/SDL-PS4](https://github.com/OpenOrbis/SDL-PS4) | SDL2 |
| [OpenOrbis/orbis-lib-gen](https://github.com/OpenOrbis/orbis-lib-gen) | Generación de stubs |
| [OpenOrbis/create-fself](https://github.com/OpenOrbis/create-fself) | `eboot.bin` y `.prx` |
| [OpenOrbis/create-gp4](https://github.com/OpenOrbis/create-gp4) | `.gp4` |
| [OpenOrbis/readoelf](https://github.com/OpenOrbis/readoelf) | Lectura de OELF |
| [maxton/LibOrbisPkg](https://github.com/maxton/LibOrbisPkg) | `param.sfo` y `.pkg` |
