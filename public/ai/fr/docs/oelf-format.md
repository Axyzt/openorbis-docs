# Format OELF

La PS4 utilise un ELF modifié. `create-fself` le produit à partir d'un ELF standard.

## En-tête

- `EI_OSABI` = `0x9` (FreeBSD) ;
- `e_type` = `ET_SCE_EXEC_ASLR`.

| Type | Valeur |
|---|---|
| `ET_SCE_EXEC` | `0xFE00` |
| `ET_SCE_EXEC_ASLR` (défaut) | `0xFE10` |
| `ET_SCE_DYNAMIC` | `0xFE18` |

## Segments, dans l'ordre

| Segment | Droits | Alignement | Contenu |
|---|---|---|---|
| `PT_LOAD` (.text) | R-X | `0x4000` | `.text`, `.plt`, `.rodata`, `.eh_frame` |
| `PT_SCE_RELRO` | R-- | `0x4000` | `.data.rel.ro`, `.got.plt` |
| `PT_LOAD` (.data) | RW- | `0x4000` | `.sce_process_param`, `.data` |
| `PT_SCE_PROC_PARAM` | R-- | `0x8` | Paramètres du processus |
| `PT_DYNAMIC` | RW- | `0x8` | Table dynamique |
| `PT_INTERP` | R-- | `0x1` | `/libexec/ld-elf.so.1` (0x15 octets) |
| `PT_TLS` | R-- | `0x1` | Vide dans la spécification |
| `PT_GNU_EH_FRAME` | R-- | `0x4` | Copié tel quel |
| `PT_SCE_DYNLIBDATA` | R-- | `0x10` | [Données de liaison dynamique](/ai/fr/docs/dynlib-nid.md) |

| Segment propriétaire | Valeur |
|---|---|
| `PT_SCE_DYNLIBDATA` | `0x61000000` |
| `PT_SCE_PROC_PARAM` | `0x61000001` |
| `PT_SCE_RELRO` | `0x61000010` |

## .sce_process_param

```c
struct Sce_Proc_Param {
    uint64_t p_size;
    union {
        uint32_t p_magic;            // 'ORBI'
        char p_magic_bytes[4];
    };
    uint32_t p_ent_count;
    uint32_t p_sdk_ver;              // ex. 4508101 = 4.50.8101
    uint64_t p_unknown[4];
    void *entries[];                 // sceLibcParam, sceKernelMemParam, sceKernelFsParam…
};
```

## Tags dynamiques

| Tag | Valeur |
|---|---|
| `DT_SCE_FINGERPRINT` | `0x61000007` |
| `DT_SCE_FILENAME` | `0x61000009` |
| `DT_SCE_MODULE_INFO` | `0x6100000D` |
| `DT_SCE_NEEDED_MODULE` | `0x6100000F` |
| `DT_SCE_MODULE_ATTR` | `0x61000011` |
| `DT_SCE_EXPORT_LIB` | `0x61000013` |
| `DT_SCE_IMPORT_LIB` | `0x61000015` |
| `DT_SCE_EXPORT_LIB_ATTR` | `0x61000017` |
| `DT_SCE_IMPORT_LIB_ATTR` | `0x61000019` |
| `DT_SCE_STUB_MODULE_NAME` | `0x6100001D` |
| `DT_SCE_STUB_MODULE_VER` | `0x6100001F` |
| `DT_SCE_STUB_LIBRARY_NAME` | `0x61000021` |
| `DT_SCE_STUB_LIBRARY_VER` | `0x61000023` |
| `DT_SCE_HASH` | `0x61000025` |
| `DT_SCE_PLTGOT` | `0x61000027` |
| `DT_SCE_JMPREL` | `0x61000029` |
| `DT_SCE_PLTREL` | `0x6100002B` |
| `DT_SCE_PLTRELSZ` | `0x6100002D` |
| `DT_SCE_RELA` | `0x6100002F` |
| `DT_SCE_RELASZ` | `0x61000031` |
| `DT_SCE_RELAENT` | `0x61000033` |
| `DT_SCE_STRTAB` | `0x61000035` |
| `DT_SCE_STRSZ` | `0x61000037` |
| `DT_SCE_SYMTAB` | `0x61000039` |
| `DT_SCE_SYMENT` | `0x6100003B` |
| `DT_SCE_HASHSZ` | `0x6100003D` |
| `DT_SCE_SYMTABSZ` | `0x6100003F` |

Chaque bibliothèque importée a un `DT_NEEDED`, un `DT_SCE_IMPORT_LIB` et un `DT_SCE_IMPORT_LIB_ATTR`. `DT_SCE_SYMENT` et `DT_SCE_RELAENT` valent toujours `0x18`.
