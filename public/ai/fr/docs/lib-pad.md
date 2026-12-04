# Pad

Entrées de la DualShock 4 : état, barre lumineuse, vibrations, gyroscope. Header : `orbis/Pad.h`.

## OrbisPadData

```c
typedef struct OrbisPadData {
    uint32_t buttons;
    stick leftStick;            // x, y : 0 à 255
    stick rightStick;
    analog analogButtons;       // l2, r2
    uint16_t padding;
    vec_float4 orientation;     // quaternion
    vec_float3 acceleration;
    vec_float3 angularVelocity;
    OrbisPadTouchData touch;    // jusqu'à 2 doigts
    uint8_t connected;
    uint64_t timestamp;
    uint8_t ext[16];
    uint8_t count;
    uint8_t unknown[15];
} OrbisPadData;
```

> [!WARN]
> La v0.5.4 a **inversé l'ordre** de `acceleration` et `angularVelocity`. Un code compilé avec d'anciens headers lit les deux champs à l'envers. Le document `Pad.md` du dépôt montre encore une ancienne version de la structure.

## Fonctions principales

| Fonction | Rôle |
|---|---|
| `scePadInit()` | Obligatoire avant tout |
| `scePadOpen(userID, type, index, param)` | Retourne un handle |
| `scePadClose(handle)` | Ferme |
| `scePadReadState(handle, data)` | État courant |
| `scePadRead(handle, data, count)` | Lit jusqu'à `count` états (max `0x40`) |
| `scePadSetLightBar(handle, color)` / `scePadResetLightBar` | Barre lumineuse |
| `scePadSetVibration(handle, param)` | Moteurs |
| `scePadResetOrientation(handle)` | Recalibre le gyroscope |
| `scePadGetControllerInformation(handle, info)` | Zones mortes, résolution tactile |

Crédits de rétro-ingénierie : bigboss (psxdev), Specter.
