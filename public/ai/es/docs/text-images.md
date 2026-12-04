# Texto e imágenes

## Text with FreeType

Compile with `-DGRAPHICS_USES_FONT` and link `-lSceFreeType -lSceSysmodule`.

```cpp
// Scene2D::Init loads the FreeType module: call it before InitFont
FT_Face font;

if (!scene->InitFont(&font, "/app0/assets/fonts/Gontserrat-Regular.ttf", 42)) {
    DEBUGLOG << "Font not found";
    for (;;);
}

char text[] = "Hello world!";
scene->DrawText(text, font, 150, 150, { 0, 0, 0 }, { 255, 255, 255 });
```

`DrawTextContainer(txt, face, x, y, maxW, maxH, bg, fg)` adds word wrapping inside an area.

> [!WARN]
> Without `sceSysmoduleLoadModule(ORBIS_SYSMODULE_FREETYPE_OL)`, the application crashes on unresolved NIDs.

## Images

The `PNG` class (`samples/_common/png.{h,cpp}`) relies on **stb_image**: PNG, JPEG, TGA, BMP and non-animated GIF.

```cpp
auto logo = new PNG("/app0/assets/images/logo.png");

logo->Draw(scene, 695, 275);   // top-left corner
delete logo;
```

Remember to include the files in the package (`assets/…`).
