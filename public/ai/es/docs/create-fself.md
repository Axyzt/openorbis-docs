# create-fself

Converts a 64-bit ELF into a fake SELF. It replaced `create-eboot` and `create-lib` in v0.5.2. `OO_PS4_TOOLCHAIN` **must** be set (the tool reads the stubs in `lib/`).

## Usage

```bash
create-fself -in=app.elf -out=app.oelf --eboot "eboot.bin" --paid 0x3800000000000011
create-fself -in=lib.elf -out=lib.oelf --lib "lib.prx" --paid 0x3800000000000011
```

## Options

| Option | Default | Role |
|---|---|---|
| `-in` | required | Input ELF |
| `-eboot` | | Produces an application |
| `-lib` | | Produces a library (exclusive with `-eboot`) |
| `-out` | derived from `-in` | Intermediate OELF; deleted if not requested |
| `-paid` | `0x3800000000000011` | Program authentication ID |
| `-ptype` | | `fake`, `npdrm_exec`, `npdrm_dynlib`, `system_exec`, `system_dynlib`, `host_kernel`, `secure_module`, `secure_kernel` |
| `-authinfo` | | Authentication string |
| `-sdkver` | `0x1000051` | SDK version written into the binary |
| `-appversion` | 0 | Application version |
| `-fwversion` | 0 | Firmware version |
| `-libname` | | Library name |
| `-library-path` | | Extra folders to search for `.so` files |

## Build the tool

```bash
cd cmd/create-fself && go build -modfile=go-linux.mod
```

> [!NOTE]
> When `-out` is omitted, the name is cut at the **first** dot of the input path. With a path such as `./app.elf`, pass `-out`.
