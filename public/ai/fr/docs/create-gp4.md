# create-gp4

Génère le fichier projet `.gp4` lu par les outils de packaging. Basé sur un prototype Python de John Törnblom.

```bash
create-gp4 -out pkg.gp4 --content-id=IV0000-BREW00083_00-HELLOWORLD000000 \
  --files "eboot.bin sce_sys/param.sfo sce_sys/icon0.png"
```

| Option | Défaut | Rôle |
|---|---|---|
| `-out` | `homebrew.gp4` | Fichier produit |
| `-content-id` | obligatoire | Identifiant du paquet |
| `-files` | | Liste de fichiers séparés par des espaces |
| `-path` | | Dossier à empaqueter, à la place de `-files` |

Il faut fournir `-files` ou `-path`. Avec `-files`, les noms ne peuvent pas contenir d'espace.
