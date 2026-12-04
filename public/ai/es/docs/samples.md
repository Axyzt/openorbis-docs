# Todos los ejemplos

All in `samples/`. Each has a `Makefile` and, unless noted, a Visual Studio project.

| Sample | What it shows | Title ID | Libraries (besides `c`, `kernel`) |
|---|---|---|---|
| `hello_world` | Printf and sleep | BREW00083 | `c++` |
| `graphics` | CPU-rendered Mandelbrot | BREW00082 | `c++ SceVideoOut` |
| `font` | FreeType text | BREW00081 | `c++ SceVideoOut SceSysmodule SceFreeType` |
| `pngdec` | Image display | BREW00086 | `c++ SceVideoOut` |
| `input` | DualShock 4 | BREW00084 | `c++ SceVideoOut ScePad SceUserService` |
| `keyboard` | USB keyboard | BREW00092 | `c++ SceKeyboard SceVideoOut SceFreeType …` |
| `audio-wav` | WAV playback | BREW00080 | `c++ SceAudioOut SceUserService` |
| `system` | User name | BREW00088 | `c++ SceVideoOut SceFreeType SceUserService …` |
| `dialogs` | Dialog boxes | BREW00052 | `SceMsgDialog SceCommonDialog SceSysmodule` |
| `threading` | `std::thread` | BREW00087 | `c++ SceVideoOut SceFreeType …` |
| `exceptions` | C++ exceptions | BREW00091 | `c++ SceVideoOut` |
| `networking` | TCP server | BREW00085 | `c++` |
| `net_http` | HTTPS download | BREW00051 | `SceNet SceSsl SceHttp SceSysmodule` |
| `trophies` | Trophies | BREW00094 | `c++ SceUserService SceNpTrophy SceSysmodule` |
| `piglet` | OpenGL ES 2.0 | BREW00093 | `c++ ScePigletv2VSH ScePrecompiledShaders …` |
| `SDL2` | SDL2 mini game | BREW00090 | `c++ SDL2 SDL2_image …` |
| `library_example` | Create a PRX | | `c++` |
| `using_library` | Load a PRX | BREW00089 | |

Values come from the Makefiles; some READMEs state others.

## Build everything

```bash
cd $OO_PS4_TOOLCHAIN/samples && bash build-all.sh
```

The script runs `make clean` then `make all` in each folder except `trophies`.
