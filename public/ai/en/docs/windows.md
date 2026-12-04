# Windows and Visual Studio

## Visual Studio templates

`extra/` contains two archives to drop into Visual Studio's project templates folder:

- `OpenOrbis PS4 SELF Project.zip`: application;
- `OpenOrbis PS4 SPRX Project.zip`: `.prx` library.

These are **Makefile** projects: Visual Studio does not compile anything itself, it calls `build.bat`.

```text
call build.bat $(IntDir) "$(TargetName)" "$(SolutionDir)"
```

## Command line

```powershell
.\build.bat .\x64\Debug "hello_world" "$env:OO_PS4_TOOLCHAIN\samples\hello_world"
```

| Argument | Meaning |
|---|---|
| 1 | Intermediate folder |
| 2 | Target name |
| 3 | Output folder for `eboot.bin` |

## What build.bat does

1. compiles every `.c` and `.cpp` in the current folder;
2. links with `ld.lld`, `link.x` and `crt1.o`;
3. calls `create-fself.exe`;
4. goes up one folder and creates `param.sfo` with `PkgTool.Core.exe`;
5. gathers `sce_module/` and `assets/{audio,fonts,images,misc,videos}`;
6. generates `pkg.gp4`, then the `.pkg`.

Metadata and libraries are set at the top of the file:

```bat
set PKG_TITLE="OpenOrbis Hello World Sample"
set PKG_VERSION="1.00"
set PKG_TITLE_ID="BREW00083"
set PKG_CONTENT_ID="IV0000-BREW00083_00-HELLOWORLD000000"
set libraries=-lc -lkernel -lc++
```

> [!NOTE]
> Unlike the Makefile, `build.bat` only embeds the five `assets` subfolders listed above.
