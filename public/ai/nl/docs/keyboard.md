# USB-toetsenbord

The `keyboard` sample reads a USB keyboard. Link: `-lSceKeyboard -lSceSysmodule -lSceUserService`.

## Initialise

```cpp
sceSysmoduleLoadModule(ORBIS_SYSMODULE_KEYBOARD);   // 0 = success
sceKeyboardInit();
int handle = sceKeyboardOpen(userID, 0, 0, NULL);   // negative = failure
```

## The sample's Keyboard class

`samples/keyboard/keyboard/keyboard.{h,cpp}` is reusable.

| Method | Role |
|---|---|
| `Init(int userID)` | `-1` for the initial user |
| `Keys()` | Codes of pressed keys (iterable) |
| `CheckKey(int code)` | One specific key |
| `Key2Char(int code)` | Matching character, negative if none |
| `CheckModifierKey(...)` | `SHIFT`, `CTRL`, `ALT`, `META`, left or right |
| `CheckLock(...)` | `NUM_LOCK`, `CAPS_LOCK`, `SCROLL_LOCK` |

```cpp
for (uint16_t code : keyboard->Keys()) {
    int c = keyboard->Key2Char(code);
    if (c >= 0) printf("%c", c);
}
```
