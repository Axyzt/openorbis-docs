# VideoOut

Affichage et flips. Header : `orbis/VideoOut.h`.

## Constantes

| Constante | Valeur |
|---|---|
| `ORBIS_VIDEO_USER_MAIN` | `0xFF` |
| `ORBIS_VIDEO_OUT_BUS_MAIN` | 0 |
| `ORBIS_VIDEO_OUT_BUS_SOCIAL` | 5 |
| `ORBIS_VIDEO_OUT_BUS_LIVE` | 6 |
| `ORBIS_VIDEO_OUT_FLIP_VSYNC` | 1 |

## Fonctions

| Fonction | Rôle |
|---|---|
| `sceVideoOutOpen(user, bus, 0, NULL)` | Handle, négatif si échec |
| `sceVideoOutClose(handle)` | Ferme |
| `sceVideoOutSetBufferAttribute(attr, format, tiling, aspect, w, h, pitch)` | Décrit les tampons |
| `sceVideoOutRegisterBuffers(handle, index, addresses, num, attr)` | Enregistre les framebuffers |
| `sceVideoOutUnregisterBuffers(handle, index)` | Retire |
| `sceVideoOutSetFlipRate(handle, rate)` | Cadence (0 = chaque rafraîchissement) |
| `sceVideoOutSubmitFlip(handle, index, mode, arg)` | Demande un flip |
| `sceVideoOutAddFlipEvent(queue, handle, data)` | Notification de flip |
| `sceVideoOutGetFlipStatus(handle, status)` | État |
| `sceVideoOutIsFlipPending(handle)` | Flips en attente |
| `sceVideoOutGetResolutionStatus(handle, status)` | Résolution et fréquence |

> [!NOTE]
> Le document du dépôt cite le format `A8B8G8R8_SRGB` = `0x80002200`, tandis que `graphics.cpp` passe `0x80000000`. Les deux désignent des formats différents : reprends celui qui correspond à l'ordre de tes octets.

Crédits : bigboss (psxdev), inori.
