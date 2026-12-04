# SDL2

The toolchain includes znullptr's SDL2 port. The `SDL2` sample is an Asteroids clone.

```makefile
LIBS := -lc -lkernel -lc++ -lSceUserService -lSceVideoOut -lSceAudioOut -lScePad -lSceSysmodule -lSceFreeType -lSDL2 -lSDL2_image
```

## Things to watch

Load FreeType before any text rendering, otherwise the application crashes on unresolved NIDs:

```cpp
#include <stdio.h>
#include <SDL2/SDL.h>
#include <orbis/Sysmodule.h>

if (SDL_Init(SDL_INIT_VIDEO | SDL_INIT_JOYSTICK) != 0) {
    printf("SDL: %s\n", SDL_GetError());
    for (;;);
}
sceSysmoduleLoadModule(ORBIS_SYSMODULE_FREETYPE_OL);
```

The sample uses SDL's **software rendering** (window surface), at 1920×1080.

## Sample layout

| Files | Role |
|---|---|
| `main.cpp` | Initialisation and loop |
| `Game`, `Player`, `Enemy`, `Projectile` | Game logic |
| `HUD`, `TTF` | Interface and text |
