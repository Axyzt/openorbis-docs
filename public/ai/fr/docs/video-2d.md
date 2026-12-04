# Vidéo 2D

Le rendu 2D des exemples est **logiciel** : le CPU écrit directement dans le framebuffer, affiché avec `libSceVideoOut`.

## La classe Scene2D

Définie dans `samples/_common/graphics.{h,cpp}`.

| Méthode | Effet |
|---|---|
| `Scene2D(int w, int h, int depth)` | Dimensions et octets par pixel |
| `bool Init(size_t memSize, int numFrameBuffers)` | Ouvre VideoOut, alloue la mémoire ; à appeler en premier |
| `SetActiveFrameBuffer(int index)` | Change le tampon actif |
| `SubmitFlip(int frameID)` | Demande l'affichage du tampon |
| `FrameWait(int frameID)` | Attend la fin du flip |
| `FrameBufferSwap()` | Passe au tampon suivant |
| `FrameBufferClear()` | Remplit en **blanc** |
| `FrameBufferFill(Color)` | Remplit avec une couleur |
| `DrawPixel(x, y, Color)` | Un pixel |
| `DrawRectangle(x, y, w, h, Color)` | Rectangle plein |
| `InitFont(...)`, `DrawText(...)` | Voir [Texte et images](/ai/fr/docs/text-images.md) |

## Boucle de rendu

Copie d'abord `graphics.cpp`, `graphics.h` et `log.h` de `samples/_common/` dans ton dossier de sources, sinon l'édition de liens échoue sur `Scene2D`. Lie avec `-lSceVideoOut`.

```cpp
#include "graphics.h"
#include "log.h"

std::stringstream debugLogStream;

int main()
{
    int frameID = 0;
    auto scene = new Scene2D(1920, 1080, 4);

    if (!scene->Init(0xC000000, 2)) {
        DEBUGLOG << "Échec de l'initialisation vidéo";
        for (;;);
    }

    int x = 0;
    for (;;) {
        scene->FrameBufferFill({ 10, 18, 32 });
        scene->DrawRectangle(x, 440, 200, 200, { 91, 184, 255 });
        x = (x + 8) % (1920 - 200);

        scene->SubmitFlip(frameID);
        scene->FrameWait(frameID);
        scene->FrameBufferSwap();
        frameID++;
    }
}
```

`0xC000000` correspond aux `0x6000000` recommandés par tampon, pour deux tampons.

## Ce qui se passe sous le capot

1. `sceVideoOutOpen` (utilisateur `0xFF`, bus principal) ;
2. `sceKernelCreateEqueue` et `sceVideoOutAddFlipEvent` ;
3. `sceKernelAllocateDirectMemory` puis mappage (alignement `0x200000`) ;
4. `sceVideoOutSetBufferAttribute` et `sceVideoOutRegisterBuffers` ;
5. à chaque image : `sceVideoOutSubmitFlip`, attente, échange.

La fiche [VideoOut](/ai/fr/docs/lib-videoout.md) détaille chaque appel.

## Exemples liés

- `graphics` : fractale de Mandelbrot ;
- `font` : texte ;
- `pngdec` : affichage d'images.
