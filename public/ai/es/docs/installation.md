# Instalación

> [!WARN]
> Descarga la versión publicada desde [Releases](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases/latest) (por ejemplo `toolchain-llvm-18.tar.gz`; el número es la versión de LLVM). El repositorio Git **no contiene ni binarios ni bibliotecas**.

## Requisitos

- **Clang** y **lld**, instalados aparte;
- la variable de entorno `OO_PS4_TOOLCHAIN` apuntando a la raíz del SDK;
- **Python 3** (opcional) y **make** en Linux y macOS.

## Windows

1. Instala LLVM desde los [binarios oficiales](https://releases.llvm.org/download.html).
2. Si la versión incluye instalador, ejecútalo: define `OO_PS4_TOOLCHAIN` (por defecto `C:\OpenOrbis\PS4Toolchain`).
3. Instala el runtime [.NET Core 3.0](https://dotnet.microsoft.com/en-us/download/dotnet/thank-you/runtime-3.0.3-windows-x64-installer), necesario para LibOrbisPkg.
4. Abre una terminal **nueva** y comprueba:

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

Extrae el archivo (el SDK está en `OpenOrbis/PS4Toolchain`) y añade a `~/.bashrc`:

```bash
export OO_PS4_TOOLCHAIN="$HOME/OpenOrbis/PS4Toolchain"
export PATH="$PATH:$OO_PS4_TOOLCHAIN/bin/linux"
```

```bash
chmod +x "$OO_PS4_TOOLCHAIN"/bin/linux/*
```

## macOS

El Clang de Apple **no sirve**:

```bash
brew install llvm
```

> [!WARN]
> Los Makefiles de ejemplo fijan `/usr/local/opt/llvm/bin` (Mac Intel). En Apple Silicon usa `$(shell brew --prefix llvm)/bin`. Según la versión, `ld.lld` puede venir de la fórmula `lld`. Además, el archivo v0.5.4 llama al binario `create-fself-macos`: crea un enlace simbólico `create-fself`.

## Comprobar

```bash
cd "$OO_PS4_TOOLCHAIN/samples/hello_world" && make
```

Si aparece `IV0000-BREW00083_00-HELLOWORLD000000.pkg`, toda la cadena funciona.
