#include <stdio.h>
#include <string.h>
#include <orbis/libkernel.h>
#include <orbis/SystemService.h>
#include <orbis/UserService.h>
#include <orbis/VideoOut.h>
#include "oo.h"
#include "oo_font.h"

namespace oo {
OrbisPadData pad;

static const int W = 1920, H = 1080;
static int video = -1, padHandle = -1, back = 0;
static int64_t frame = 1;
static uint32_t previous = 0;
static uint32_t *buffers[2];
static OrbisKernelEqueue flips;

bool init()
{
    setvbuf(stdout, NULL, _IONBF, 0);

    video = sceVideoOutOpen(ORBIS_VIDEO_USER_MAIN, ORBIS_VIDEO_OUT_BUS_MAIN, 0, 0);
    if (video < 0) return false;
    if (sceKernelCreateEqueue(&flips, "oo flips") < 0) return false;
    sceVideoOutAddFlipEvent(flips, video, 0);

    const size_t align = 0x200000;
    const size_t frameSize = ((size_t)W * H * 4 + align - 1) / align * align;
    off_t offset = 0;
    void *memory = NULL;
    if (sceKernelAllocateDirectMemory(0, sceKernelGetDirectMemorySize(), frameSize * 2, align, 3, &offset) < 0) return false;
    if (sceKernelMapDirectMemory(&memory, frameSize * 2, 0x33, 0, offset, align) < 0) return false;
    buffers[0] = (uint32_t *)memory;
    buffers[1] = (uint32_t *)((char *)memory + frameSize);

    OrbisVideoOutBufferAttribute attr;
    sceVideoOutSetBufferAttribute(&attr, 0x80000000, 1, 0, W, H, W);
    if (sceVideoOutRegisterBuffers(video, 0, (void **)buffers, 2, &attr) != 0) return false;
    sceVideoOutSetFlipRate(video, 0);

    sceUserServiceInitialize(NULL);
    int user = 0;
    sceUserServiceGetInitialUser(&user);
    scePadInit();
    padHandle = scePadOpen(user, 0, 0, NULL);

    sceSystemServiceHideSplashScreen();
    return true;
}

void update()
{
    previous = pad.buttons;
    if (padHandle < 0 || scePadReadState(padHandle, &pad) != 0) memset(&pad, 0, sizeof(pad));
}

bool held(uint32_t button) { return (pad.buttons & button) != 0; }
bool pressed(uint32_t button) { return held(button) && !(previous & button); }

void rect(int x, int y, int w, int h, uint32_t color)
{
    int x0 = x < 0 ? 0 : x, y0 = y < 0 ? 0 : y;
    int x1 = x + w > W ? W : x + w, y1 = y + h > H ? H : y + h;
    for (int row = y0; row < y1; row++)
        for (int col = x0; col < x1; col++)
            buffers[back][row * W + col] = 0x80000000 | color;
}

void clear(uint32_t color) { rect(0, 0, W, H, color); }

void text(int x, int y, const char *s, uint32_t color, int scale)
{
    for (; *s; s++, x += 12 * scale) {
        unsigned char c = (unsigned char)*s;
        if (c < 32 || c > 126) c = '?';
        for (int row = 0; row < 24; row++)
            for (int col = 0; col < 12; col++)
                if (OO_FONT[c - 32][row] & (1 << col))
                    rect(x + col * scale, y + row * scale, scale, scale, color);
    }
}

void present()
{
    sceVideoOutSubmitFlip(video, back, ORBIS_VIDEO_OUT_FLIP_VSYNC, frame);
    for (;;) {
        OrbisVideoOutFlipStatus status;
        sceVideoOutGetFlipStatus(video, &status);
        if (status.flipArg >= frame) break;
        OrbisKernelEvent event;
        int count;
        if (sceKernelWaitEqueue(flips, &event, 1, &count, 0) != 0) break;
    }
    back ^= 1;
    frame++;
}

void notify(const char *message)
{
    OrbisNotificationRequest request;
    memset(&request, 0, sizeof(request));
    request.type = NotificationRequest;
    request.targetId = -1;
    snprintf(request.message, sizeof(request.message), "%s", message);
    sceKernelSendNotificationRequest(0, &request, sizeof(request), 0);
}

void rumble(int large, int small)
{
    OrbisPadVibeParam v = { (uint8_t)large, (uint8_t)small };
    if (padHandle >= 0) scePadSetVibration(padHandle, &v);
}

void light(int r, int g, int b)
{
    OrbisPadColor c = { (uint8_t)r, (uint8_t)g, (uint8_t)b, 255 };
    if (padHandle >= 0) scePadSetLightBar(padHandle, &c);
}
}
