# Installatie

> [!WARN]
> Download de release via [Releases](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases/latest) (bijvoorbeeld `toolchain-llvm-18.tar.gz`; het getal is de LLVM-versie). De Git-repository bevat **geen binaries en geen bibliotheken**.

## Vereisten

- **Clang** en **lld**, apart te installeren;
- de omgevingsvariabele `OO_PS4_TOOLCHAIN` die naar de SDK-map wijst;
- **Python 3** (optioneel) en **make** op Linux en macOS.

## Windows

1. Installeer LLVM via de [officiële binaries](https://releases.llvm.org/download.html).
2. Bevat de release een installer, voer die uit: ze stelt `OO_PS4_TOOLCHAIN` in (standaard `C:\OpenOrbis\PS4Toolchain`).
3. Installeer de [.NET Core 3.0-runtime](https://dotnet.microsoft.com/en-us/download/dotnet/thank-you/runtime-3.0.3-windows-x64-installer), nodig voor LibOrbisPkg.
4. Open een **nieuwe** terminal en controleer:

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

Pak het archief uit (de SDK staat in `OpenOrbis/PS4Toolchain`) en voeg toe aan `~/.bashrc`:

```bash
export OO_PS4_TOOLCHAIN="$HOME/OpenOrbis/PS4Toolchain"
export PATH="$PATH:$OO_PS4_TOOLCHAIN/bin/linux"
```

```bash
chmod +x "$OO_PS4_TOOLCHAIN"/bin/linux/*
```

## macOS

De Clang van Apple **volstaat niet**:

```bash
brew install llvm
```

> [!WARN]
> De voorbeeld-Makefiles gebruiken vast `/usr/local/opt/llvm/bin` (Intel-Mac). Gebruik op Apple Silicon `$(shell brew --prefix llvm)/bin`. Afhankelijk van de versie komt `ld.lld` uit de formule `lld`. Het v0.5.4-archief noemt de binary bovendien `create-fself-macos`: maak een symbolische link `create-fself`.

## Controleren

```bash
cd "$OO_PS4_TOOLCHAIN/samples/hello_world" && make
```

Verschijnt `IV0000-BREW00083_00-HELLOWORLD000000.pkg`, dan werkt de hele keten.
