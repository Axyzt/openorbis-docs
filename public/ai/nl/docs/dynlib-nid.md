# Dynamisch linken en NID’s

The `PT_SCE_DYNLIBDATA` segment holds: fingerprint, string table, symbol table, jump table, relocations, hash table and dynamic table.

## NIDs

The console does not resolve symbols by name but by **NID** (*name identifier*).

1. concatenate the symbol name and a fixed 16-byte suffix;
2. compute the SHA-1;
3. take the first 8 bytes and reverse their order;
4. encode in base64, drop the `=`, replace `/` with `-`.

The [NID calculator](/nl/nid/) runs this algorithm in your browser.

## Table entry

```text
[NID, 11 characters] # [library] # [module]
```

Indexes are encoded with this alphabet:

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-
```

The library list starts at index 0, the module list at 1. The module is often "library + 1", but not always: some modules contain several libraries.

## Other tables

| Item | Detail |
|---|---|
| Fingerprint | 0x18 bytes; if invalid it only logs a warning in `/dev/klog` |
| Strings | Libraries, modules, project metadata, NIDs |
| Jumps | `R_AMD64_JUMP_SLOT` relocations copied from the ELF |
| Relocations | `R_AMD64_RELATIVE` and `R_AMD64_64` to the libc parameters |
| Hash | A single bucket: all symbols in one chain |

```c
struct Sce_Hash_Table {
    uint32_t nbucket;   // always 1
    uint32_t nchain;    // number of symbols
};
```
