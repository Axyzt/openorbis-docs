# Manette

Lier : `-lScePad -lSceUserService`.

## Lire l'état

```cpp
#include <stdio.h>
#include <orbis/Pad.h>
#include <orbis/UserService.h>
#include <orbis/libkernel.h>

int main()
{
    setvbuf(stdout, NULL, _IONBF, 0);

    OrbisUserServiceInitializeParams params;
    params.priority = ORBIS_KERNEL_PRIO_FIFO_LOWEST;
    sceUserServiceInitialize(&params);

    int userID;
    sceUserServiceGetInitialUser(&userID);

    scePadInit();
    int pad = scePadOpen(userID, 0, 0, NULL);
    if (pad < 0) { printf("Pas de manette\n"); for (;;); }

    uint32_t previous = 0;
    for (;;) {
        OrbisPadData data;
        scePadReadState(pad, &data);

        uint32_t pressed = data.buttons & ~previous;   // front montant
        previous = data.buttons;

        if (pressed & ORBIS_PAD_BUTTON_CROSS)
            printf("Croix\n");

        sceKernelUsleep(16000);
    }
}
```

## Masques de boutons

| Constante `ORBIS_PAD_BUTTON_…` | Valeur |
|---|---|
| `L3` | `0x0002` |
| `R3` | `0x0004` |
| `OPTIONS` | `0x0008` |
| `UP`, `RIGHT`, `DOWN`, `LEFT` | `0x0010`, `0x0020`, `0x0040`, `0x0080` |
| `L2`, `R2`, `L1`, `R1` | `0x0100`, `0x0200`, `0x0400`, `0x0800` |
| `TRIANGLE`, `CIRCLE`, `CROSS`, `SQUARE` | `0x1000`, `0x2000`, `0x4000`, `0x8000` |
| `TOUCH_PAD` | `0x100000` |

Les boutons PS et Share ne sont pas remontés.

## Barre lumineuse et vibrations

```cpp
OrbisPadColor couleur = { 91, 184, 255, 255 };
scePadSetLightBar(pad, &couleur);

OrbisPadVibeParam vibe = { 180, 0 };   // lgMotor, smMotor
scePadSetVibration(pad, &vibe);
```

Structure complète et fonctions : [fiche Pad](/ai/fr/docs/lib-pad.md) et [référence](/ai/fr/api/Pad.md).
