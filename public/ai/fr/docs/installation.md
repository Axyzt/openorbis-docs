# Installation

> [!WARN]
> Télécharge la release depuis la page [Releases](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases/latest) (par exemple `toolchain-llvm-18.tar.gz`, le nombre indiquant la version de LLVM). Le dépôt Git ne contient **ni les binaires ni les bibliothèques** : en le clonant, tu devrais tout compiler toi-même.

## Prérequis

- **Clang** et **lld** (l'éditeur de liens LLVM), à installer séparément ;
- la variable d'environnement `OO_PS4_TOOLCHAIN`, qui pointe vers la racine du SDK ;
- **Python 3** (facultatif), pour les scripts d'analyse ;
- **make** sous Linux et macOS.

La CI du dépôt construit le toolchain avec LLVM 10 à 18.

## Windows

1. Installe LLVM depuis les [binaires officiels](https://releases.llvm.org/download.html).
2. Si la release propose un installeur, lance-le : il copie les fichiers (par défaut `C:\OpenOrbis\PS4Toolchain`) et définit `OO_PS4_TOOLCHAIN`.
3. Installe le [runtime .NET Core 3.0](https://dotnet.microsoft.com/en-us/download/dotnet/thank-you/runtime-3.0.3-windows-x64-installer), requis par les outils LibOrbisPkg.
4. Ouvre un **nouveau** terminal et vérifie :

```powershell
echo $env:OO_PS4_TOOLCHAIN
clang --version
ld.lld --version
```

## Linux

```bash title=Debian / Ubuntu
sudo apt update
sudo apt install clang lld make
```

```bash title=Arch et dérivés
sudo pacman -S clang lld make
```

Extrais l'archive (le SDK est dans le sous-dossier `OpenOrbis/PS4Toolchain`), puis ajoute à `~/.bashrc` (ou `~/.zshrc`) :

```bash
export OO_PS4_TOOLCHAIN="$HOME/OpenOrbis/PS4Toolchain"
export PATH="$PATH:$OO_PS4_TOOLCHAIN/bin/linux"
```

```bash
source ~/.bashrc
chmod +x "$OO_PS4_TOOLCHAIN"/bin/linux/*
```

> [!NOTE]
> `PkgTool.Core` est une application .NET. L'image Docker officielle installe `libicu66` et `libssl1.1` pour elle : si l'outil refuse de démarrer sur une distribution récente, ce sont les premières dépendances à vérifier.

## macOS

Le Clang d'Apple **ne convient pas**. Installe le LLVM complet avec Homebrew :

```bash
brew install llvm
```

Un installeur PKG est prévu par le projet ; avec l'archive, définis toi-même la variable dans `~/.zshrc`.

> [!WARN]
> Les Makefiles d'exemple codent en dur `/usr/local/opt/llvm/bin`, le chemin de Homebrew sur Mac Intel. Sur Apple Silicon, Homebrew installe dans `/opt/homebrew` : remplace les lignes `CC`, `CCX` et `LD` du bloc `Darwin`, ou utilise `$(shell brew --prefix llvm)/bin`. Selon la version de Homebrew, `ld.lld` peut venir de la formule séparée `lld`.

## Vérifier l'installation

```bash
ls "$OO_PS4_TOOLCHAIN"/{include,lib,bin,samples,link.x}
cd "$OO_PS4_TOOLCHAIN/samples/hello_world" && make
```

Si `IV0000-BREW00083_00-HELLOWORLD000000.pkg` apparaît, la chaîne complète fonctionne.
