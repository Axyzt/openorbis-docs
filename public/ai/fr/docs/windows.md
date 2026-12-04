# Windows et Visual Studio

## Modèles Visual Studio

`extra/` contient deux archives à placer dans le dossier des modèles de projet de Visual Studio :

- `OpenOrbis PS4 SELF Project.zip` : application ;
- `OpenOrbis PS4 SPRX Project.zip` : bibliothèque `.prx`.

Les projets sont de type **Makefile** : Visual Studio ne compile pas lui-même, il appelle `build.bat`.

```text
call build.bat $(IntDir) "$(TargetName)" "$(SolutionDir)"
```

## En ligne de commande

```powershell
.\build.bat .\x64\Debug "hello_world" "$env:OO_PS4_TOOLCHAIN\samples\hello_world"
```

| Argument | Signification |
|---|---|
| 1 | Dossier intermédiaire |
| 2 | Nom de la cible |
| 3 | Dossier de sortie de `eboot.bin` |

## Ce que fait build.bat

1. compile chaque `.c` et `.cpp` du dossier courant ;
2. lie avec `ld.lld`, `link.x` et `crt1.o` ;
3. appelle `create-fself.exe` ;
4. remonte d'un dossier et crée `param.sfo` avec `PkgTool.Core.exe` ;
5. rassemble `sce_module/` et `assets/{audio,fonts,images,misc,videos}` ;
6. génère `pkg.gp4`, puis le `.pkg`.

Les métadonnées et bibliothèques se règlent en tête du fichier :

```bat
set PKG_TITLE="OpenOrbis Hello World Sample"
set PKG_VERSION="1.00"
set PKG_TITLE_ID="BREW00083"
set PKG_CONTENT_ID="IV0000-BREW00083_00-HELLOWORLD000000"
set libraries=-lc -lkernel -lc++
```

> [!NOTE]
> Contrairement au Makefile, `build.bat` n'embarque que les cinq sous-dossiers d'`assets` listés ci-dessus.
