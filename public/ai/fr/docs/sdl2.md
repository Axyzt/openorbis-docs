# SDL2

Le toolchain inclut le portage SDL2 de znullptr. L'exemple `SDL2` est un clone d'Asteroids.

```makefile
LIBS := -lc -lkernel -lc++ -lSceUserService -lSceVideoOut -lSceAudioOut -lScePad -lSceSysmodule -lSceFreeType -lSDL2 -lSDL2_image
```

## Points d'attention

Charge FreeType avant tout rendu de texte, sinon l'application plante sur des NID non résolus :

```cpp
#include <stdio.h>
#include <SDL2/SDL.h>
#include <orbis/Sysmodule.h>

if (SDL_Init(SDL_INIT_VIDEO | SDL_INIT_JOYSTICK) != 0) {
    printf("SDL : %s\n", SDL_GetError());
    for (;;);
}
sceSysmoduleLoadModule(ORBIS_SYSMODULE_FREETYPE_OL);
```

L'exemple utilise le **rendu logiciel** de SDL (surface de la fenêtre), en 1920×1080.

## Organisation de l'exemple

| Fichiers | Rôle |
|---|---|
| `main.cpp` | Initialisation et boucle |
| `Game`, `Player`, `Enemy`, `Projectile` | Logique de jeu |
| `HUD`, `TTF` | Interface et texte |
