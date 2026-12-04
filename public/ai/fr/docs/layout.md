# Structure et dépendances

## Dossiers du toolchain

| Dossier | Contenu |
|---|---|
| `bin/` | Exécutables : `bin/windows`, `bin/linux`, `bin/macos` |
| `include/` | Headers PS4, EGL/GLES2, KHR, FreeType, stb |
| `lib/` | Bibliothèques et stubs (vide dans le dépôt Git) |
| `samples/` | Exemples et code partagé `_common/` |
| `scripts/` | Scripts Python (analyse d'ELF, autobuild, make_fself) |
| `src/` | CRT, modules de remplacement, modèles Visual Studio |
| `extra/` | Modèles, scripts d'installation, installeurs |
| `docs/` | Spécifications de formats et documentation de bibliothèques |
| `build/` | Dockerfile et script de construction du toolchain |
| `tests/` | Tests unitaires de régression (`fptr`, `tls`, `malloc_lock_benchmarking`) |
| `link.x` | Script d'édition de liens |

## Dépendances externes

| Projet | Rôle |
|---|---|
| [OpenOrbis/musl](https://github.com/OpenOrbis/musl) | libc, liée statiquement |
| [OpenOrbis/llvm-project](https://github.com/OpenOrbis/llvm-project) | libc++, libc++abi, libunwind |
| [OpenOrbis/SDL-PS4](https://github.com/OpenOrbis/SDL-PS4) | Portage de SDL2 (znullptr) |
| [OpenOrbis/orbis-lib-gen](https://github.com/OpenOrbis/orbis-lib-gen) | Génération des stubs et headers |
| [OpenOrbis/create-fself](https://github.com/OpenOrbis/create-fself) | `eboot.bin` et `.prx` |
| [OpenOrbis/create-gp4](https://github.com/OpenOrbis/create-gp4) | Fichiers projet `.gp4` |
| [OpenOrbis/readoelf](https://github.com/OpenOrbis/readoelf) | Lecture des OELF |
| [maxton/LibOrbisPkg](https://github.com/maxton/LibOrbisPkg) | `param.sfo` et `.pkg` |
