# Docker and CI

The `openorbisofficial/toolchain` image avoids any local install.

## Build in one command

```bash title=Linux, macOS, BSD
docker run --rm -w /workspace -v "$(pwd)":/workspace openorbisofficial/toolchain:latest make
```

```bat title=Windows
docker run --rm -w /workspace -v "%cd%":/workspace openorbisofficial/toolchain:latest make
```

## Interactive shell

```bash
docker run --rm -it -w /workspace --entrypoint=/bin/bash -v "$(pwd)":/workspace openorbisofficial/toolchain
```

- only `/workspace` persists (it is your folder);
- the default user is `orbis`, unprivileged; add `--user root` if needed.

## GitHub Actions

```yaml
- name: Build PKG
  uses: OpenOrbis/toolchain-action@main
  with:
    version: latest
    command: make
```

## Build the image

```bash
docker build -t ootoolchain:v0.5.4 . --build-arg OO_TOOLCHAIN_VERSION=v0.5.4
```

The image starts from Ubuntu 20.04 with `clang-12`, `lld-12` and `llvm-12`. The SDK lives in `/lib/OpenOrbisSDK`.

> [!NOTE]
> The repository's Docker documentation also mentions the name `openorbis/toolchain`. The complete commands use `openorbisofficial/toolchain`.
