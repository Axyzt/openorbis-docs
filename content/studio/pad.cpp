// Testeur de manette : boutons, sticks, gâchettes, zone morte, vibration, barre lumineuse.
// Il mesure et teste ; il ne modifie pas les réglages de la console.
#include <stdio.h>
#include <stdlib.h>
#include "oo.h"

static const struct { uint32_t mask; const char *name; } BUTTONS[] = {
    { ORBIS_PAD_BUTTON_CROSS, "CROSS" },     { ORBIS_PAD_BUTTON_CIRCLE, "CIRCLE" },
    { ORBIS_PAD_BUTTON_SQUARE, "SQUARE" },   { ORBIS_PAD_BUTTON_TRIANGLE, "TRIANGLE" },
    { ORBIS_PAD_BUTTON_UP, "UP" },           { ORBIS_PAD_BUTTON_DOWN, "DOWN" },
    { ORBIS_PAD_BUTTON_LEFT, "LEFT" },       { ORBIS_PAD_BUTTON_RIGHT, "RIGHT" },
    { ORBIS_PAD_BUTTON_L1, "L1" },           { ORBIS_PAD_BUTTON_R1, "R1" },
    { ORBIS_PAD_BUTTON_L2, "L2" },           { ORBIS_PAD_BUTTON_R2, "R2" },
    { ORBIS_PAD_BUTTON_L3, "L3" },           { ORBIS_PAD_BUTTON_R3, "R3" },
    { ORBIS_PAD_BUTTON_OPTIONS, "OPTIONS" }, { ORBIS_PAD_BUTTON_TOUCH_PAD, "TOUCHPAD" },
};
static const int COLORS[][3] = { { 0, 0, 255 }, { 255, 0, 0 }, { 0, 255, 0 }, { 255, 0, 255 }, { 255, 160, 0 } };

static void drawStick(int x, int y, const char *name, int sx, int sy, int deadzone)
{
    int dx = sx - 128, dy = sy - 128;
    bool outside = abs(dx) > deadzone || abs(dy) > deadzone;
    oo::rect(x, y, 384, 384, oo::PANEL);
    oo::rect(x + 192 - deadzone * 3 / 2, y + 192 - deadzone * 3 / 2, deadzone * 3, deadzone * 3, 0x2c3a56);
    oo::rect(x + sx * 3 / 2 - 12, y + sy * 3 / 2 - 12, 24, 24, outside ? oo::OK : oo::ACCENT);
    char line[64];
    snprintf(line, sizeof(line), "%s  x%+4d y%+4d", name, dx, dy);
    oo::text(x, y + 400, line, oo::TEXT);
}

static void trigger(int x, int y, const char *name, int value)
{
    oo::text(x, y, name, oo::TEXT);
    oo::rect(x + 80, y + 8, 512, 32, oo::PANEL);
    oo::rect(x + 80, y + 8, value * 2, 32, oo::ACCENT);
}

int main(void)
{
    if (!oo::init()) for (;;) {}
    int deadzone = 15, color = 0;
    oo::light(COLORS[0][0], COLORS[0][1], COLORS[0][2]);

    for (;;) {
        oo::update();
        if (oo::pressed(ORBIS_PAD_BUTTON_UP) && deadzone < 60) deadzone += 5;
        if (oo::pressed(ORBIS_PAD_BUTTON_DOWN) && deadzone > 5) deadzone -= 5;
        if (oo::pressed(ORBIS_PAD_BUTTON_OPTIONS)) {
            color = (color + 1) % 5;
            oo::light(COLORS[color][0], COLORS[color][1], COLORS[color][2]);
        }
        oo::rumble(oo::pad.analogButtons.l2, oo::pad.analogButtons.r2);

        oo::clear();
        oo::text(96, 60, "%TITLE%", oo::TEXT, 3);
        oo::text(96, 150, "L2/R2: vibration   UP/DOWN: dead zone   OPTIONS: light bar", oo::MUTED);

        for (int i = 0; i < 16; i++) {
            int x = 96 + (i % 4) * 220, y = 240 + (i / 4) * 90;
            bool on = oo::held(BUTTONS[i].mask);
            oo::rect(x, y, 200, 70, on ? oo::ACCENT : oo::PANEL);
            oo::text(x + 12, y + 12, BUTTONS[i].name, on ? oo::BG : oo::MUTED);
        }

        drawStick(1020, 240, "L", oo::pad.leftStick.x, oo::pad.leftStick.y, deadzone);
        drawStick(1440, 240, "R", oo::pad.rightStick.x, oo::pad.rightStick.y, deadzone);

        char line[64];
        snprintf(line, sizeof(line), "Dead zone: %d (green = outside)", deadzone);
        oo::text(1020, 720, line, oo::TEXT);
        trigger(96, 700, "L2", oo::pad.analogButtons.l2);
        trigger(96, 770, "R2", oo::pad.analogButtons.r2);
        oo::present();
    }
}
