# Tous les exemples

Tous dans `samples/`. Chacun a un `Makefile` et, sauf mention, un projet Visual Studio.

| Exemple | Ce qu'il montre | Title ID | Bibliothèques (hors `c`, `kernel`) |
|---|---|---|---|
| `hello_world` | Printf et attente | BREW00083 | `c++` |
| `graphics` | Mandelbrot en rendu CPU | BREW00082 | `c++ SceVideoOut` |
| `font` | Texte FreeType | BREW00081 | `c++ SceVideoOut SceSysmodule SceFreeType` |
| `pngdec` | Affichage d'images | BREW00086 | `c++ SceVideoOut` |
| `input` | DualShock 4 | BREW00084 | `c++ SceVideoOut ScePad SceUserService` |
| `keyboard` | Clavier USB | BREW00092 | `c++ SceKeyboard SceVideoOut SceFreeType …` |
| `audio-wav` | Lecture WAV | BREW00080 | `c++ SceAudioOut SceUserService` |
| `system` | Nom de l'utilisateur | BREW00088 | `c++ SceVideoOut SceFreeType SceUserService …` |
| `dialogs` | Boîtes de dialogue | BREW00052 | `SceMsgDialog SceCommonDialog SceSysmodule` |
| `threading` | `std::thread` | BREW00087 | `c++ SceVideoOut SceFreeType …` |
| `exceptions` | Exceptions C++ | BREW00091 | `c++ SceVideoOut` |
| `networking` | Serveur TCP | BREW00085 | `c++` |
| `net_http` | Téléchargement HTTPS | BREW00051 | `SceNet SceSsl SceHttp SceSysmodule` |
| `trophies` | Trophées | BREW00094 | `c++ SceUserService SceNpTrophy SceSysmodule` |
| `piglet` | OpenGL ES 2.0 | BREW00093 | `c++ ScePigletv2VSH ScePrecompiledShaders …` |
| `SDL2` | Mini-jeu SDL2 | BREW00090 | `c++ SDL2 SDL2_image …` |
| `library_example` | Créer un PRX | | `c++` |
| `using_library` | Charger un PRX | BREW00089 | |

Les valeurs viennent des Makefiles ; certains README en indiquent d'autres.

## Tout compiler

```bash
cd $OO_PS4_TOOLCHAIN/samples && bash build-all.sh
```

Le script lance `make clean` puis `make all` dans chaque dossier, sauf `trophies`.
