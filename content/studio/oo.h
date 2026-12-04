// oo.h : petite couche écran + manette pour homebrew OpenOrbis (1920x1080, texte ASCII).
#pragma once
#include <stdint.h>
#include <orbis/Pad.h>

namespace oo {
const uint32_t BG = 0x0f1420, PANEL = 0x1b2436, TEXT = 0xe8edf7, MUTED = 0x8793a8, ACCENT = 0x5a9cff, OK = 0x46c98b;

extern OrbisPadData pad;          // dernier état de la manette

bool init();                      // écran, utilisateur, manette
void update();                    // lit la manette (une fois par image)
bool held(uint32_t button);       // bouton maintenu
bool pressed(uint32_t button);    // bouton qui vient d'être enfoncé

void clear(uint32_t color = BG);
void rect(int x, int y, int w, int h, uint32_t color);
void text(int x, int y, const char *s, uint32_t color = TEXT, int scale = 2);
void present();                   // affiche l'image (attend la synchro verticale)

void notify(const char *message);
void rumble(int large, int small);    // 0..255
void light(int r, int g, int b);
}
