# Scripts de Python

Python 3 scripts (targeting 3.7.0, except `make_fself.py`) in `scripts/`.

| Script | Role |
|---|---|
| `dynamic_entries.py <elf>` | Dynamic table entries |
| `program_headers.py <elf>` | Segment headers |
| `rela_entries.py <elf>` | RELA relocations |
| `symbol_entries.py <elf>` | Symbol table |
| `make_fself.py <in> <out>` | flatz's script, now built into `create-fself` |
| `autobuild.py [absetting.xml]` | Automatic package generation (unstable) |
| `create_release.sh` | Creates a toolchain release |

## make_fself.py

```bash
python make_fself.py app.oelf eboot.bin --paid 0x3800000000000011
```

Options: `--paid`, `--ptype`, `--app-version`, `--fw-version`, `--auth-info`.
