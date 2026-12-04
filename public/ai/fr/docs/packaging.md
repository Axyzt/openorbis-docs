# Créer un paquet

## Contenu minimal

```text
eboot.bin
sce_sys/
├── icon0.png
└── param.sfo
```

Les exemples ajoutent `sce_sys/about/right.sprx`, `sce_module/libc.prx` et `sce_module/libSceFios2.prx`.

| Fichier | Règle |
|---|---|
| `icon0.png` | 512×512, PNG **24 bits sans transparence** |
| `libc.prx`, `libSceFios2.prx` | Modules vides fournis par le toolchain (`src/modules`) |
| `right.sprx` | Module d'IDC : logo et crédits avec ▲ + ■ + Options sur l'écran d'informations |

Tout fichier lu à l'exécution doit être dans le paquet. À l'exécution, la racine du paquet est **`/app0/`**.

## param.sfo

```bash
P=$OO_PS4_TOOLCHAIN/bin/linux/PkgTool.Core
$P sfo_new sce_sys/param.sfo
$P sfo_setentry sce_sys/param.sfo TITLE --type Utf8 --maxsize 128 --value 'Mon application'
```

| Entrée | Type | Taille max | Valeur des exemples |
|---|---|---|---|
| `APP_TYPE` | Integer | 4 | 1 |
| `APP_VER` | Utf8 | 8 | `1.00` |
| `ATTRIBUTE` | Integer | 4 | 0 |
| `CATEGORY` | Utf8 | 4 | `gd` (application) |
| `CONTENT_ID` | Utf8 | 48 | identique à celui du paquet |
| `DOWNLOAD_DATA_SIZE` | Integer | 4 | 0 |
| `SYSTEM_VER` | Integer | 4 | 0 |
| `TITLE` | Utf8 | 128 | nom à l'écran d'accueil |
| `TITLE_ID` | Utf8 | 12 | `BREWxxxxx` |
| `VERSION` | Utf8 | 8 | `1.00` |

## Content ID

Format : `XXXXXX-CUSA00000_00-ZZZZZZZZZZZZZZZZ`. Pour un homebrew, la documentation conseille `IV0000-BREWXXXXX_00-YYYYYYYYYY000000`.

## Générer le paquet

```bash
create-gp4 -out pkg.gp4 --content-id=IV0000-BREW00083_00-HELLOWORLD000000 \
  --files "eboot.bin sce_sys/about/right.sprx sce_sys/param.sfo sce_sys/icon0.png sce_module/libc.prx sce_module/libSceFios2.prx"

PkgTool.Core pkg_build pkg.gp4 .
```

## Avec l'interface PkgEditor (Windows)

1. Crée un modèle **GP4** avec `bin/windows/PkgEditor.exe`.
2. Renseigne le content ID, type **Game Package**. Le passcode peut rester nul : il ne protège rien.
3. Ajoute les fichiers à l'image. Crée le SFO via *File → New → SFO File*, type `gd`.
4. *Build PKG*, copie sur clé USB, installe depuis le *Debug Menu*.

## autobuild.py

`scripts/autobuild.py` lit un `absetting.xml` et assemble un dossier de paquet.

> [!WARN]
> Le README le signale comme potentiellement instable. Il référence encore `create-eboot` et `create-lib`, remplacés par `create-fself` en v0.5.2, et ne gère pas macOS. Préfère le Makefile.
