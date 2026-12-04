# Installation

> [!WARN]
> Download the release from the [Releases](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases/latest) page (for example `toolchain-llvm-18.tar.gz`, where the number is the LLVM version). The Git repository holds **neither binaries nor libraries**: if you clone it, you have to build everything yourself.

## Requirements

- **Clang** and **lld** (the LLVM linker), installed separately;
- the `OO_PS4_TOOLCHAIN` environment variable pointing at the SDK root;
- **Python 3** (optional), for the analysis scripts;
- **make** on Linux and macOS.

The repository's CI builds the toolchain with LLVM 10 to 18.

## Windows

1. Install LLVM from the [official binaries](https://releases.llvm.org/download.html).
2. If the release ships an installer, run it: it copies the files (by default to `C:\OpenOrbis\PS4Toolchain`) and sets `OO_PS4_TOOLCHAIN`.
3. Install the [.NET Core 3.0 runtime](https://dotnet.microsoft.com/en-us/download/dotnet/thank-you/runtime-3.0.3-windows-x64-installer), required by the LibOrbisPkg tools.
4. Open a **new** terminal and check:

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

```bash title=Arch and derivatives
sudo pacman -S clang lld make
```

Extract the archive (the SDK is in the `OpenOrbis/PS4Toolchain` subfolder), then add to `~/.bashrc` (or `~/.zshrc`):

```bash
export OO_PS4_TOOLCHAIN="$HOME/OpenOrbis/PS4Toolchain"
export PATH="$PATH:$OO_PS4_TOOLCHAIN/bin/linux"
```

```bash
source ~/.bashrc
chmod +x "$OO_PS4_TOOLCHAIN"/bin/linux/*
```

> [!NOTE]
> `PkgTool.Core` is a .NET application. The official Docker image installs `libicu66` and `libssl1.1` for it: if the tool will not start on a recent distribution, check those dependencies first.

## macOS

Apple's Clang **will not do**. Install full LLVM with Homebrew:

```bash
brew install llvm
```

The project plans a PKG installer; with the archive, set the variable yourself in `~/.zshrc`.

> [!WARN]
> The sample Makefiles hardcode `/usr/local/opt/llvm/bin`, Homebrew's path on Intel Macs. On Apple Silicon, Homebrew installs under `/opt/homebrew`: replace the `CC`, `CCX` and `LD` lines of the `Darwin` block, or use `$(shell brew --prefix llvm)/bin`. Depending on the Homebrew version, `ld.lld` may come from the separate `lld` formula.

## Check the installation

```bash
ls "$OO_PS4_TOOLCHAIN"/{include,lib,bin,samples,link.x}
cd "$OO_PS4_TOOLCHAIN/samples/hello_world" && make
```

If `IV0000-BREW00083_00-HELLOWORLD000000.pkg` appears, the whole chain works.
