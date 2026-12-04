# Documentation OpenOrbis PS4 (v2)

Site statique Next.js, non officiel : guides, une fiche par appel, historique des commits du toolchain et exports Markdown pour les IA.

## Lancer

```bash
npm install
npm run dev       # développement, http://localhost:3000
npm run build     # génère out/ (environ 500 Mo, 29 000 fichiers)
npm run preview   # sert out/ en local
```

## Ce qui est traduit

| | Français | Anglais | Espagnol | Néerlandais |
|---|---|---|---|---|
| Interface | oui | oui | oui | oui |
| Guides | 42 | 42 | 4 (« Démarrer ») | 4 (« Démarrer ») |
| Fiches d'appels rédigées | oui | oui | en anglais | en anglais |

Les guides non traduits s'affichent en anglais avec un avertissement.

## Mettre à jour depuis le toolchain

Il faut un clone **complet** (pas `--depth`) et, pour savoir quelle bibliothèque exporte chaque symbole, le dossier `lib/` d'une release :

```bash
npm run sync -- ../OpenOrbis-PS4-Toolchain $OO_PS4_TOOLCHAIN/lib
```

`nm` doit être installé.

## Synchronisation automatique

`.github/workflows/sync.yml` relance chaque jour l'extraction depuis le dépôt OpenOrbis, commite `data/` s'il a changé et reconstruit le site (disponible en artefact `site`). Il faut pousser ce projet sur GitHub et autoriser l'écriture au workflow (Settings, Actions, Workflow permissions). Le déploiement reste à ajouter selon l'hébergeur. Ce workflow n'a pas encore été exécuté.

La page Historique compare aussi en direct avec l'API GitHub et liste les commits pas encore intégrés.

Les guides et les fiches rédigées à la main ne se mettent pas à jour seuls.

## Modifier

- `content/<langue>/*.md` : les guides.
- `content/calls.txt` : les fiches d'appels rédigées à la main.
- `lib/nav.js`, `lib/i18n.js` : sommaire et textes d'interface.

## Limites

- Les prototypes viennent des headers du toolchain : seuls 646 symboles sur 14 511 en ont un.
- Les descriptions rédigées ne couvrent qu'une partie des appels (surtout ceux des exemples).
- Le code des guides n'a pas été testé sur console.
- Les diffs longs sont tronqués.

Licence : GPLv3, comme le toolchain.
