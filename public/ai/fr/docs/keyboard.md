# Clavier USB

L'exemple `keyboard` lit un clavier USB. Lier : `-lSceKeyboard -lSceSysmodule -lSceUserService`.

## Initialiser

```cpp
sceSysmoduleLoadModule(ORBIS_SYSMODULE_KEYBOARD);   // 0 = succès
sceKeyboardInit();
int handle = sceKeyboardOpen(userID, 0, 0, NULL);   // négatif = échec
```

## La classe Keyboard de l'exemple

`samples/keyboard/keyboard/keyboard.{h,cpp}` est réutilisable.

| Méthode | Rôle |
|---|---|
| `Init(int userID)` | `-1` pour l'utilisateur initial |
| `Keys()` | Codes des touches enfoncées (itérable) |
| `CheckKey(int code)` | Une touche précise |
| `Key2Char(int code)` | Caractère correspondant, négatif si aucun |
| `CheckModifierKey(...)` | `SHIFT`, `CTRL`, `ALT`, `META`, gauche ou droite |
| `CheckLock(...)` | `NUM_LOCK`, `CAPS_LOCK`, `SCROLL_LOCK` |

```cpp
for (uint16_t code : keyboard->Keys()) {
    int c = keyboard->Key2Char(code);
    if (c >= 0) printf("%c", c);
}
```
