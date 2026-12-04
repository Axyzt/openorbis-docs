# create-fself

Convertit un ELF 64 bits en SELF factice. A remplacé `create-eboot` et `create-lib` en v0.5.2. `OO_PS4_TOOLCHAIN` **doit** être défini (l'outil lit les stubs dans `lib/`).

## Usage

```bash
create-fself -in=app.elf -out=app.oelf --eboot "eboot.bin" --paid 0x3800000000000011
create-fself -in=lib.elf -out=lib.oelf --lib "lib.prx" --paid 0x3800000000000011
```

## Options

| Option | Défaut | Rôle |
|---|---|---|
| `-in` | obligatoire | ELF d'entrée |
| `-eboot` | | Produit une application |
| `-lib` | | Produit une bibliothèque (exclusif avec `-eboot`) |
| `-out` | dérivé de `-in` | OELF intermédiaire ; supprimé s'il n'est pas demandé |
| `-paid` | `0x3800000000000011` | Program authentication ID |
| `-ptype` | | `fake`, `npdrm_exec`, `npdrm_dynlib`, `system_exec`, `system_dynlib`, `host_kernel`, `secure_module`, `secure_kernel` |
| `-authinfo` | | Chaîne d'authentification |
| `-sdkver` | `0x1000051` | Version de SDK inscrite dans le binaire |
| `-appversion` | 0 | Version de l'application |
| `-fwversion` | 0 | Version de firmware |
| `-libname` | | Nom de bibliothèque |
| `-library-path` | | Dossiers supplémentaires où chercher les `.so` |

## Compiler l'outil

```bash
cd cmd/create-fself && go build -modfile=go-linux.mod
```

> [!NOTE]
> Quand `-out` est omis, le nom est coupé au **premier** point du chemin d'entrée. Avec un chemin du type `./app.elf`, précise `-out`.
