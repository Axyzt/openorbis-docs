# Scripts Python

Scripts Python 3 (ciblant 3.7.0, sauf `make_fself.py`) dans `scripts/`.

| Script | Rôle |
|---|---|
| `dynamic_entries.py <elf>` | Entrées de la table dynamique |
| `program_headers.py <elf>` | En-têtes de segments |
| `rela_entries.py <elf>` | Relocalisations RELA |
| `symbol_entries.py <elf>` | Table des symboles |
| `make_fself.py <in> <out>` | Script de flatz, désormais intégré à `create-fself` |
| `autobuild.py [absetting.xml]` | Génération automatique de paquet (instable) |
| `create_release.sh` | Création d'une release du toolchain |

## make_fself.py

```bash
python make_fself.py app.oelf eboot.bin --paid 0x3800000000000011
```

Options : `--paid`, `--ptype`, `--app-version`, `--fw-version`, `--auth-info`.
