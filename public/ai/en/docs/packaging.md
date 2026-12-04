# Create a package

## Minimum contents

```text
eboot.bin
sce_sys/
├── icon0.png
└── param.sfo
```

The samples add `sce_sys/about/right.sprx`, `sce_module/libc.prx` and `sce_module/libSceFios2.prx`.

| File | Rule |
|---|---|
| `icon0.png` | 512×512, **24-bit PNG without transparency** |
| `libc.prx`, `libSceFios2.prx` | Empty modules provided by the toolchain (`src/modules`) |
| `right.sprx` | IDC module: logo and credits with ▲ + ■ + Options on the information screen |

Every file read at run time must be in the package. At run time, the package root is **`/app0/`**.

## param.sfo

```bash
P=$OO_PS4_TOOLCHAIN/bin/linux/PkgTool.Core
$P sfo_new sce_sys/param.sfo
$P sfo_setentry sce_sys/param.sfo TITLE --type Utf8 --maxsize 128 --value 'My application'
```

| Entry | Type | Max size | Value in samples |
|---|---|---|---|
| `APP_TYPE` | Integer | 4 | 1 |
| `APP_VER` | Utf8 | 8 | `1.00` |
| `ATTRIBUTE` | Integer | 4 | 0 |
| `CATEGORY` | Utf8 | 4 | `gd` (application) |
| `CONTENT_ID` | Utf8 | 48 | same as the package's |
| `DOWNLOAD_DATA_SIZE` | Integer | 4 | 0 |
| `SYSTEM_VER` | Integer | 4 | 0 |
| `TITLE` | Utf8 | 128 | name on the home screen |
| `TITLE_ID` | Utf8 | 12 | `BREWxxxxx` |
| `VERSION` | Utf8 | 8 | `1.00` |

## Content ID

Format: `XXXXXX-CUSA00000_00-ZZZZZZZZZZZZZZZZ`. For homebrew, the documentation advises `IV0000-BREWXXXXX_00-YYYYYYYYYY000000`.

## Build the package

```bash
create-gp4 -out pkg.gp4 --content-id=IV0000-BREW00083_00-HELLOWORLD000000 \
  --files "eboot.bin sce_sys/about/right.sprx sce_sys/param.sfo sce_sys/icon0.png sce_module/libc.prx sce_module/libSceFios2.prx"

PkgTool.Core pkg_build pkg.gp4 .
```

## With the PkgEditor interface (Windows)

1. Create a **GP4** template with `bin/windows/PkgEditor.exe`.
2. Fill in the content ID, type **Game Package**. The passcode may stay all zeroes: it protects nothing.
3. Add files to the image. Create the SFO via *File → New → SFO File*, type `gd`.
4. *Build PKG*, copy to a USB stick, install from the *Debug Menu*.

## autobuild.py

`scripts/autobuild.py` reads an `absetting.xml` and assembles a package folder.

> [!WARN]
> The README flags it as potentially unstable. It still references `create-eboot` and `create-lib`, replaced by `create-fself` in v0.5.2, and does not handle macOS. Prefer the Makefile.
