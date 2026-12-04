# link.x

`link.x`, à la racine du toolchain, dispose les sections comme la console les attend.

## Ordre des sections

| Section | Alignement | Remarque |
|---|---|---|
| `.text` | `0x4000` | Commence par la chaîne `/libexec/ld-elf.so.1` ; définit `__text_start` |
| `.rodata` | `0x10` | |
| `.eh_frame`, `.eh_frame_hdr` | | Bornes exposées pour libunwind |
| `.data.rel.ro` | `0x4000` | Relocalisations en lecture seule |
| `.init_array` | | Constructeurs statiques C++ |
| `.dynamic` | | |
| `.tls` | | `.tdata` et `.tbss` |
| `.got`, `.got.plt` | 8 ou `0x4000` | `.got.plt` est obligatoire pour les SPRX |
| `.data.sce_process_param` | `0x4000` | Applications |
| `.data.sce_module_param` | `0x4000` | Bibliothèques |
| `.data`, `.bss` | | |

## Adresse de base

Pour obtenir l'adresse de chargement de `eboot.bin` sans passer par libkernel :

```c
extern char __text_start[];
printf("base = %p\n", (void *)__text_start);
```

> [!NOTE]
> Dans la section `.data.rel.ro`, le script affecte `__data_relro_start` deux fois ; aucun symbole de fin n'est défini. Ne t'appuie pas sur sa valeur.
