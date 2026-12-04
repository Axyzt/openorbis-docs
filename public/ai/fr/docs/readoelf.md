# readoelf

`readelf` ne comprend pas les types propriétaires de Sony : `readoelf` les décode.

```bash
readoelf -a eboot.oelf
```

| Option | Affiche |
|---|---|
| `-a`, `--all` | Tout |
| `-e`, `--headers` | Tous les en-têtes |
| `-h`, `--file-header` | En-tête ELF |
| `-l`, `--program-headers`, `--segments` | Segments |
| `-S`, `--section-headers`, `--sections` | Sections |
| `-s`, `--symbols`, `--syms`, `--dyn-syms` | Symboles dynamiques |
| `-r`, `--relocs` | Relocalisations |
| `-d`, `--dynamic` | Table dynamique |

> [!NOTE]
> Analyse le fichier `.oelf`, pas `eboot.bin` : ce dernier est enveloppé dans un conteneur SELF.
