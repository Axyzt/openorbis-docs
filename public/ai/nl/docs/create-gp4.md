# create-gp4

Generates the `.gp4` project file read by the packaging tools. Based on a Python prototype by John Törnblom.

```bash
create-gp4 -out pkg.gp4 --content-id=IV0000-BREW00083_00-HELLOWORLD000000 \
  --files "eboot.bin sce_sys/param.sfo sce_sys/icon0.png"
```

| Option | Default | Role |
|---|---|---|
| `-out` | `homebrew.gp4` | Output file |
| `-content-id` | required | Package identifier |
| `-files` | | Space-separated list of files |
| `-path` | | Folder to package, instead of `-files` |

You must give `-files` or `-path`. With `-files`, names cannot contain spaces.
