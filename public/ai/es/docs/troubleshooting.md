# Solución de problemas

## "The 'OO_PS4_TOOLCHAIN' environment variable is not set"

Set the variable and open a new terminal. Visual Studio must be restarted.

## "file not found" on stdio.h or the orbis headers

You are compiling without `-isysroot` / `-isystem`, or using a Git clone without the release (musl and libc++ headers are missing there).

## "unable to find library -lSceXxx"

`lib/` is empty or incomplete: same cause. Use the release archive.

## macOS: clang or ld.lld not found

The Makefile points at `/usr/local/opt/llvm`. See [Installation](/ai/es/docs/installation.md).

## macOS: create-fself not found

The v0.5.4 archive (`toolchain-llvm-18.tar.gz`) names the binary `bin/macos/create-fself-macos`, while the Makefiles call `create-fself`. Create a symbolic link:

```bash
cd $OO_PS4_TOOLCHAIN/bin/macos && ln -s create-fself-macos create-fself
```

## "Permission denied" on the tools

```bash
chmod +x $OO_PS4_TOOLCHAIN/bin/linux/*
```

`extra/setup-toolchain.sh` still targets the old names `create-eboot` and `create-lib`.

## PkgTool.Core does not start

Missing .NET dependency (ICU, OpenSSL 1.1). Options: install the libraries, set `DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1` for an ICU error, or use [Docker](/ai/es/docs/docker.md).

## The package installs but the application crashes on launch

- required files missing from the package (`param.sfo`, `icon0.png`, `sce_module/`);
- `icon0.png` with an alpha channel;
- system module not loaded ([Sysmodule](/ai/es/docs/modules.md));
- file path without `/app0/`;
- returning from `main`.

## Nothing shows in the logs

Add `setvbuf(stdout, NULL, _IONBF, 0);` at the start of `main`, or use [notifications](/ai/es/docs/libc-cpp.md).

## Reading an error code

Look the hexadecimal value up in the [error table](/ai/en/errors.md).
