# Docker et CI

L'image `openorbisofficial/toolchain` évite toute installation locale.

## Compiler en une commande

```bash title=Linux, macOS, BSD
docker run --rm -w /workspace -v "$(pwd)":/workspace openorbisofficial/toolchain:latest make
```

```bat title=Windows
docker run --rm -w /workspace -v "%cd%":/workspace openorbisofficial/toolchain:latest make
```

## Shell interactif

```bash
docker run --rm -it -w /workspace --entrypoint=/bin/bash -v "$(pwd)":/workspace openorbisofficial/toolchain
```

- seul `/workspace` persiste (c'est ton dossier) ;
- l'utilisateur par défaut est `orbis`, sans privilèges ; ajoute `--user root` si besoin.

## GitHub Actions

```yaml
- name: Build PKG
  uses: OpenOrbis/toolchain-action@main
  with:
    version: latest
    command: make
```

## Construire l'image

```bash
docker build -t ootoolchain:v0.5.4 . --build-arg OO_TOOLCHAIN_VERSION=v0.5.4
```

L'image part d'Ubuntu 20.04 avec `clang-12`, `lld-12` et `llvm-12`. Le SDK est dans `/lib/OpenOrbisSDK`.

> [!NOTE]
> La documentation Docker du dépôt cite aussi le nom `openorbis/toolchain`. Les commandes complètes utilisent `openorbisofficial/toolchain`.
