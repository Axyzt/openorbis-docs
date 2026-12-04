# OpenGL ES (Piglet)

**Piglet** est la bibliothèque système implémentant **OpenGL ES 2.0 et EGL 1.4**, utilisée par WebKit sur la console.

```makefile
LIBS       := -lc -lkernel -lc++ -lSceShellCoreUtil -lSceSysmodule -lSceSystemService -lScePigletv2VSH -lScePrecompiledShaders -lSceRtc
EXTRAFLAGS := -fexceptions -fcxx-exceptions
```

Headers : `include/EGL`, `include/GLES2`, `include/KHR`, `orbis/Pigletv2VSH.h`.

L'exemple `piglet` se compose de :

- `ApplicationBase.{hpp,cpp}` : initialisation EGL et boucle ;
- `PigletApplication.{hpp,cpp}` : scène ;
- [GLM](https://github.com/g-truc/glm) pour les mathématiques.

> [!WARN]
> Le rendu GPU n'est pas finalisé : il figure dans la roadmap (v0.7) et dans les chantiers ouverts. Pour un projet 2D simple, [Scene2D](/ai/fr/docs/video-2d.md) ou [SDL2](/ai/fr/docs/sdl2.md) sont plus sûrs.

Crédits : Specter, orbisdev et flat_z, Nikita Krapivin.
