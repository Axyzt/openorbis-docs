# link.x

`link.x`, at the toolchain root, lays out sections the way the console expects them.

## Section order

| Section | Alignment | Note |
|---|---|---|
| `.text` | `0x4000` | Starts with the string `/libexec/ld-elf.so.1`; defines `__text_start` |
| `.rodata` | `0x10` | |
| `.eh_frame`, `.eh_frame_hdr` | | Bounds exposed for libunwind |
| `.data.rel.ro` | `0x4000` | Read-only relocations |
| `.init_array` | | C++ static constructors |
| `.dynamic` | | |
| `.tls` | | `.tdata` and `.tbss` |
| `.got`, `.got.plt` | 8 or `0x4000` | `.got.plt` is mandatory for SPRX |
| `.data.sce_process_param` | `0x4000` | Applications |
| `.data.sce_module_param` | `0x4000` | Libraries |
| `.data`, `.bss` | | |

## Base address

To get the load address of `eboot.bin` without going through libkernel:

```c
extern char __text_start[];
printf("base = %p\n", (void *)__text_start);
```

> [!NOTE]
> In the `.data.rel.ro` section, the script assigns `__data_relro_start` twice; no end symbol is defined. Do not rely on its value.
