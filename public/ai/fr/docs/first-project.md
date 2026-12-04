# Premier projet

## Créer le dossier

Sous Linux et macOS, le script `extra/setup-project.sh` crée la structure à partir de l'exemple `hello_world`. Lance-le depuis un dossier vide portant le nom du projet :

```bash
mkdir monapp && cd monapp
sh "$OO_PS4_TOOLCHAIN/extra/setup-project.sh"
```

Il crée `monapp/main.cpp`, `monapp/x64/Debug/` et copie le `Makefile`.

> [!WARN]
> Le script ne copie **que** le Makefile et un `main.cpp`. Le packaging a aussi besoin de `sce_sys/` et `sce_module/` : copie-les depuis l'exemple.

```bash
cp -r "$OO_PS4_TOOLCHAIN/samples/hello_world/"{sce_sys,sce_module,assets} .
```

Sous Windows, installe les modèles Visual Studio de `extra/` (voir [Windows et Visual Studio](/ai/fr/docs/windows.md)).

## Structure d'un projet

```text
monapp/
├── Makefile
├── monapp/              # sources (.c, .cpp)
│   ├── main.cpp
│   └── x64/Debug/       # .o, .elf, .oelf
├── assets/              # images, polices, audio… (montés dans /app0)
├── sce_module/          # libc.prx, libSceFios2.prx
└── sce_sys/
    ├── icon0.png        # 512×512, PNG 24 bits
    ├── param.sfo        # généré par le Makefile
    └── about/right.sprx
```

> [!NOTE]
> Le nom du sous-dossier des sources doit être **identique** à celui du projet : le Makefile le déduit avec `basename $(CURDIR)`.

## Le code

```cpp title=monapp/main.cpp
#include <stdio.h>
#include <orbis/libkernel.h>

int main(void)
{
    // Pas de tampon sur stdout : les messages sortent immédiatement
    setvbuf(stdout, NULL, _IONBF, 0);

    printf("Hello world!\n");
    sceKernelUsleep(2 * 1000000);   // 2 secondes
    printf("Terminé.\n");

    // Une application PS4 ne doit pas simplement sortir de main
    for (;;) {}
}
```

## Les métadonnées

En tête du Makefile :

```makefile title=Makefile
TITLE       := Mon application
VERSION     := 1.00
TITLE_ID    := BREW12345
CONTENT_ID  := IV0000-BREW12345_00-MONAPPLICATION00
LIBS        := -lc -lkernel -lc++
```

- `TITLE_ID` : 9 caractères (4 lettres, 5 chiffres) ;
- `CONTENT_ID` : 36 caractères, au format `XXXXXX-CUSA00000_00-ZZZZZZZZZZZZZZZZ`.

## Compiler

```bash
make          # eboot.bin, pkg.gp4, puis le .pkg
make clean
```

Copie ensuite le `.pkg` sur une clé USB et installe-le depuis le *Debug Menu* d'une console jailbreakée.
