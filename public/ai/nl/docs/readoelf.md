# readoelf

`readelf` does not understand Sony's proprietary types: `readoelf` decodes them.

```bash
readoelf -a eboot.oelf
```

| Option | Shows |
|---|---|
| `-a`, `--all` | Everything |
| `-e`, `--headers` | All headers |
| `-h`, `--file-header` | ELF header |
| `-l`, `--program-headers`, `--segments` | Segments |
| `-S`, `--section-headers`, `--sections` | Sections |
| `-s`, `--symbols`, `--syms`, `--dyn-syms` | Dynamic symbols |
| `-r`, `--relocs` | Relocations |
| `-d`, `--dynamic` | Dynamic table |

> [!NOTE]
> Analyse the `.oelf` file, not `eboot.bin`: the latter is wrapped in a SELF container.
