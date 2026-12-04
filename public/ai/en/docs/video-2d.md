# 2D video

The samples' 2D rendering is **software**: the CPU writes directly into the framebuffer, which is shown with `libSceVideoOut`.

## The Scene2D class

Defined in `samples/_common/graphics.{h,cpp}`.

| Method | Effect |
|---|---|
| `Scene2D(int w, int h, int depth)` | Size and bytes per pixel |
| `bool Init(size_t memSize, int numFrameBuffers)` | Opens VideoOut, allocates memory; call first |
| `SetActiveFrameBuffer(int index)` | Changes the active buffer |
| `SubmitFlip(int frameID)` | Requests display of the buffer |
| `FrameWait(int frameID)` | Waits for the flip to complete |
| `FrameBufferSwap()` | Moves to the next buffer |
| `FrameBufferClear()` | Fills with **white** |
| `FrameBufferFill(Color)` | Fills with a colour |
| `DrawPixel(x, y, Color)` | One pixel |
| `DrawRectangle(x, y, w, h, Color)` | Filled rectangle |
| `InitFont(...)`, `DrawText(...)` | See [Text and images](/ai/en/docs/text-images.md) |

## Render loop

First copy `graphics.cpp`, `graphics.h` and `log.h` from `samples/_common/` into your source folder, otherwise linking fails on `Scene2D`. Link with `-lSceVideoOut`.

```cpp
#include "graphics.h"
#include "log.h"

std::stringstream debugLogStream;

int main()
{
    int frameID = 0;
    auto scene = new Scene2D(1920, 1080, 4);

    if (!scene->Init(0xC000000, 2)) {
        DEBUGLOG << "Video initialisation failed";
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

`0xC000000` is the recommended `0x6000000` per buffer, for two buffers.

## Under the hood

1. `sceVideoOutOpen` (user `0xFF`, main bus);
2. `sceKernelCreateEqueue` and `sceVideoOutAddFlipEvent`;
3. `sceKernelAllocateDirectMemory` then mapping (alignment `0x200000`);
4. `sceVideoOutSetBufferAttribute` and `sceVideoOutRegisterBuffers`;
5. on each frame: `sceVideoOutSubmitFlip`, wait, swap.

The [VideoOut](/ai/en/docs/lib-videoout.md) page details each call.

## Related samples

- `graphics`: Mandelbrot fractal;
- `font`: text;
- `pngdec`: image display.
