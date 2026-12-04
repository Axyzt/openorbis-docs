# OpenGL ES (Piglet)

**Piglet** is the system library implementing **OpenGL ES 2.0 and EGL 1.4**, used by WebKit on the console.

```makefile
LIBS       := -lc -lkernel -lc++ -lSceShellCoreUtil -lSceSysmodule -lSceSystemService -lScePigletv2VSH -lScePrecompiledShaders -lSceRtc
EXTRAFLAGS := -fexceptions -fcxx-exceptions
```

Headers: `include/EGL`, `include/GLES2`, `include/KHR`, `orbis/Pigletv2VSH.h`.

The `piglet` sample is made of:

- `ApplicationBase.{hpp,cpp}`: EGL initialisation and loop;
- `PigletApplication.{hpp,cpp}`: scene;
- [GLM](https://github.com/g-truc/glm) for the maths.

> [!WARN]
> GPU rendering is not finished: it is on the roadmap (v0.7) and among the open work items. For a simple 2D project, [Scene2D](/ai/es/docs/video-2d.md) or [SDL2](/ai/es/docs/sdl2.md) are safer.

Credits: Specter, orbisdev and flat_z, Nikita Krapivin.
