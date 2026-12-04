# Texte et images

## Texte avec FreeType

Compile avec `-DGRAPHICS_USES_FONT` et lie `-lSceFreeType -lSceSysmodule`.

```cpp
// Scene2D::Init charge le module FreeType : appelle-le avant InitFont
FT_Face font;

if (!scene->InitFont(&font, "/app0/assets/fonts/Gontserrat-Regular.ttf", 42)) {
    DEBUGLOG << "Police introuvable";
    for (;;);
}

char texte[] = "Hello world!";
scene->DrawText(texte, font, 150, 150, { 0, 0, 0 }, { 255, 255, 255 });
```

`DrawTextContainer(txt, face, x, y, maxW, maxH, bg, fg)` ajoute le retour à la ligne dans une zone.

> [!WARN]
> Sans `sceSysmoduleLoadModule(ORBIS_SYSMODULE_FREETYPE_OL)`, l'application plante sur des NID non résolus.

## Images

La classe `PNG` (`samples/_common/png.{h,cpp}`) s'appuie sur **stb_image** : PNG, JPEG, TGA, BMP et GIF non animé.

```cpp
auto logo = new PNG("/app0/assets/images/logo.png");

logo->Draw(scene, 695, 275);   // coin supérieur gauche
delete logo;
```

N'oublie pas d'inclure les fichiers dans le paquet (`assets/…`).
