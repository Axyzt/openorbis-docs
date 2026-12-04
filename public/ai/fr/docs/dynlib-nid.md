# Liaison dynamique et NID

Le segment `PT_SCE_DYNLIBDATA` contient : empreinte, table des chaînes, table des symboles, table des sauts, relocalisations, table de hachage et table dynamique.

## Les NID

La console ne résout pas les symboles par leur nom mais par un **NID** (*name identifier*).

1. concaténer le nom du symbole et un suffixe fixe de 16 octets ;
2. calculer le SHA-1 ;
3. prendre les 8 premiers octets et inverser leur ordre ;
4. encoder en base64, retirer le `=`, remplacer `/` par `-`.

Le [calculateur de NID](/fr/nid/) applique cet algorithme dans ton navigateur.

## Entrée de la table

```text
[NID, 11 caractères] # [bibliothèque] # [module]
```

Les index sont encodés avec l'alphabet :

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-
```

La liste des bibliothèques commence à l'index 0, celle des modules à 1. Souvent le module vaut « bibliothèque + 1 », mais pas toujours : certains modules contiennent plusieurs bibliothèques.

## Autres tables

| Élément | Détail |
|---|---|
| Empreinte | 0x18 octets ; invalide, elle ne produit qu'un avertissement dans `/dev/klog` |
| Chaînes | Bibliothèques, modules, métadonnées du projet, NID |
| Sauts | Relocalisations `R_AMD64_JUMP_SLOT` copiées de l'ELF |
| Relocalisations | `R_AMD64_RELATIVE` et `R_AMD64_64` vers les paramètres libc |
| Hachage | Un seul bucket : tous les symboles dans une chaîne |

```c
struct Sce_Hash_Table {
    uint32_t nbucket;   // toujours 1
    uint32_t nchain;    // nombre de symboles
};
```
