# Pièges du dépôt

Écarts relevés en lisant le dépôt pour écrire ce site. Ils peuvent avoir été corrigés depuis.

| Sujet | Constat | Que faire |
|---|---|---|
| `create-eboot` / `create-lib` | Encore cités par `autobuild.py`, `setup-toolchain.sh`, `build/build.sh`, `tests/Makefile` | Utiliser `create-fself` |
| macOS | Chemin LLVM Intel codé en dur | `$(brew --prefix llvm)/bin` |
| macOS | L'archive v0.5.4 contient `create-fself-macos`, les Makefiles appellent `create-fself` | Créer un lien symbolique |
| `OrbisPadData` | `Pad.md` ne suit pas le header ; ordre modifié en v0.5.4 | Se fier à `_types/pad.h` |
| `library_example` | Signature du stub différente de l'implémentation | Aligner les signatures |
| Certificats TLS | `net_http` accepte tout | Ne pas réutiliser le callback |
| README d'exemples | Commandes et Title ID parfois copiés d'un autre exemple | Se fier au Makefile |
| `CHANGELOG.md` | S'arrête à la v0.5.2 alors que des tags v0.5.3 et v0.5.4 existent | Consulter les Releases |
| `link.x` | `__data_relro_start` affecté deux fois | Ne pas utiliser ce symbole |
| Assets | `assets/**/*` ne couvre qu'un niveau | Lister les sous-dossiers |
