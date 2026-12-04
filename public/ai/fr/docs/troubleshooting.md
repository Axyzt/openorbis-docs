# Dépannage

## « The 'OO_PS4_TOOLCHAIN' environment variable is not set »

Définis la variable et ouvre un nouveau terminal. Visual Studio doit être redémarré.

## « file not found » sur stdio.h ou les headers orbis

Tu compiles sans `-isysroot` / `-isystem`, ou tu utilises un clone Git sans la release (les headers de musl et libc++ y manquent).

## « unable to find library -lSceXxx »

`lib/` est vide ou incomplet : même cause. Utilise l'archive de release.

## Sur macOS : clang ou ld.lld introuvable

Le Makefile pointe sur `/usr/local/opt/llvm`. Voir [Installation](/ai/fr/docs/installation.md).

## Sur macOS : create-fself introuvable

L'archive v0.5.4 (`toolchain-llvm-18.tar.gz`) nomme le binaire `bin/macos/create-fself-macos`, tandis que les Makefiles appellent `create-fself`. Crée un lien symbolique :

```bash
cd $OO_PS4_TOOLCHAIN/bin/macos && ln -s create-fself-macos create-fself
```

## « Permission denied » sur les outils

```bash
chmod +x $OO_PS4_TOOLCHAIN/bin/linux/*
```

`extra/setup-toolchain.sh` vise encore les anciens noms `create-eboot` et `create-lib`.

## PkgTool.Core ne démarre pas

Dépendance .NET manquante (ICU, OpenSSL 1.1). Solutions : installer les bibliothèques, définir `DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1` pour une erreur liée à ICU, ou passer par [Docker](/ai/fr/docs/docker.md).

## Le paquet s'installe mais l'application plante au lancement

- fichiers requis absents du paquet (`param.sfo`, `icon0.png`, `sce_module/`) ;
- `icon0.png` avec canal alpha ;
- module système non chargé ([Sysmodule](/ai/fr/docs/modules.md)) ;
- chemin de fichier sans `/app0/` ;
- retour de `main`.

## Rien ne s'affiche dans les logs

Ajoute `setvbuf(stdout, NULL, _IONBF, 0);` au début de `main`, ou utilise des [notifications](/ai/fr/docs/libc-cpp.md).

## Lire un code d'erreur

Cherche la valeur hexadécimale dans la [table des erreurs](/ai/fr/errors.md).
