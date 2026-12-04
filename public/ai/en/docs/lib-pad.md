# Pad

DualShock 4 input: state, light bar, rumble, gyroscope. Header: `orbis/Pad.h`.

## OrbisPadData

```c
typedef struct OrbisPadData {
    uint32_t buttons;
    stick leftStick;            // x, y: 0 to 255
    stick rightStick;
    analog analogButtons;       // l2, r2
    uint16_t padding;
    vec_float4 orientation;     // quaternion
    vec_float3 acceleration;
    vec_float3 angularVelocity;
    OrbisPadTouchData touch;    // up to 2 fingers
    uint8_t connected;
    uint64_t timestamp;
    uint8_t ext[16];
    uint8_t count;
    uint8_t unknown[15];
} OrbisPadData;
```

> [!WARN]
> v0.5.4 **swapped the order** of `acceleration` and `angularVelocity`. Code built with older headers reads the two fields the wrong way round. The repository's `Pad.md` still shows an older version of the structure.

## Main functions

| Function | Role |
|---|---|
| `scePadInit()` | Required before anything else |
| `scePadOpen(userID, type, index, param)` | Returns a handle |
| `scePadClose(handle)` | Closes |
| `scePadReadState(handle, data)` | Current state |
| `scePadRead(handle, data, count)` | Reads up to `count` states (max `0x40`) |
| `scePadSetLightBar(handle, color)` / `scePadResetLightBar` | Light bar |
| `scePadSetVibration(handle, param)` | Motors |
| `scePadResetOrientation(handle)` | Recalibrates the gyroscope |
| `scePadGetControllerInformation(handle, info)` | Dead zones, touch resolution |

Reverse engineering credits: bigboss (psxdev), Specter.
