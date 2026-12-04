# Introduction

OpenOrbis est un toolchain open source qui permet d'écrire des applications **homebrew pour PS4 sans le SDK officiel de Sony**. Il fournit les headers, les stubs de bibliothèques et les outils qui transforment un programme compilé par Clang en `eboot.bin`, en bibliothèque `.prx` ou en paquet `.pkg`.

## Ce que contient le toolchain

| Brique | Rôle |
|---|---|
| Headers `include/orbis` | Prototypes et types des bibliothèques système PS4 (reconstitués par rétro-ingénierie) |
| Stubs `lib/*.so` | Fichiers factices contre lesquels l'éditeur de liens résout les symboles |
| CRT `crt1.o`, `crtlib.o` | Code de démarrage des applications et des bibliothèques |
| musl et libc++ | libc et bibliothèque standard C++, liées statiquement |
| `create-fself` | Convertit un ELF en SELF factice (`eboot.bin` ou `.prx`) |
| `create-gp4` | Génère le fichier projet `.gp4` d'un paquet |
| `PkgTool.Core`, `PkgEditor` | Outils LibOrbisPkg de maxton : `param.sfo` et `.pkg` |
| `readoelf` | Équivalent de `readelf` pour le format ELF modifié de Sony |
| `samples/` | 18 programmes d'exemple |

## Ce qu'il faut pour exécuter le résultat

Les paquets produits ne sont pas signés avec les clés de Sony. Ils ne s'installent que sur une console **jailbreakée**, via le *Debug Menu*. Le toolchain lui-même ne contient aucun jailbreak.

## Maturité du projet

Le dépôt se déclare en **bêta**. La roadmap annonce :

- **v0.6** : outils de débogage (debugger, intégration Visual Studio) ;
- **v0.7** : finalisation du rendu GPU ;
- **v1.0** : version stable, avec la plupart des écarts dans les headers résolus.

Les headers sont incomplets : beaucoup de fonctions système sont connues par leur nom mais leur prototype n'a pas été reconstitué. La [référence API](/llms.txt) les distingue.

## Par où commencer

1. [Installer le toolchain](/ai/fr/docs/installation.md)
2. [Compiler le premier projet](/ai/fr/docs/first-project.md)
3. [Comprendre la chaîne de build](/ai/fr/docs/pipeline.md)
