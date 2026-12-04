# VideoOut

Display and flips. Header: `orbis/VideoOut.h`.

## Constants

| Constant | Value |
|---|---|
| `ORBIS_VIDEO_USER_MAIN` | `0xFF` |
| `ORBIS_VIDEO_OUT_BUS_MAIN` | 0 |
| `ORBIS_VIDEO_OUT_BUS_SOCIAL` | 5 |
| `ORBIS_VIDEO_OUT_BUS_LIVE` | 6 |
| `ORBIS_VIDEO_OUT_FLIP_VSYNC` | 1 |

## Functions

| Function | Role |
|---|---|
| `sceVideoOutOpen(user, bus, 0, NULL)` | Handle, negative on failure |
| `sceVideoOutClose(handle)` | Closes |
| `sceVideoOutSetBufferAttribute(attr, format, tiling, aspect, w, h, pitch)` | Describes the buffers |
| `sceVideoOutRegisterBuffers(handle, index, addresses, num, attr)` | Registers framebuffers |
| `sceVideoOutUnregisterBuffers(handle, index)` | Removes them |
| `sceVideoOutSetFlipRate(handle, rate)` | Rate (0 = every refresh) |
| `sceVideoOutSubmitFlip(handle, index, mode, arg)` | Requests a flip |
| `sceVideoOutAddFlipEvent(queue, handle, data)` | Flip notification |
| `sceVideoOutGetFlipStatus(handle, status)` | Status |
| `sceVideoOutIsFlipPending(handle)` | Pending flips |
| `sceVideoOutGetResolutionStatus(handle, status)` | Resolution and refresh rate |

> [!NOTE]
> The repository document gives the format `A8B8G8R8_SRGB` = `0x80002200`, while `graphics.cpp` passes `0x80000000`. They are different formats: pick the one matching your byte order.

Credits: bigboss (psxdev), inori.
