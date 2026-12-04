# OpenOrbis — documentation du toolchain PS4

Documentation francophone **non officielle** de [OpenOrbis-PS4-Toolchain](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain), en Next.js (export statique).

## Lancer

Node.js 20.9 ou plus.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # génère le site statique dans out/
npm run preview    # sert out/
```

`out/` se dépose tel quel sur un hébergeur statique, à la racine d'un domaine (pas dans un sous-dossier).

## Modifier

| Quoi | Où |
|---|---|
| Texte des pages | `content/*.md` (`> [!WARN]` et `> [!NOTE]` font les encadrés) |
| Menu, titres, ordre | `lib/nav.js` |
| Thème | variables en haut de `app/globals.css` |
| Référence API, erreurs, sysmodules, changelog | générés dans `data/` |

Après ajout d'une page ou modification pendant `npm run dev`, relancer la commande pour mettre à jour l'index de recherche.

## Mettre à jour depuis le toolchain

```bash
git clone https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain ../oo
npm run sync -- ../oo
```

Le sync met à jour `data/` seulement. Les pages de `content/` sont écrites à la main.
L'extraction des headers repose sur une analyse textuelle, pas sur un vrai parseur C : en cas de doute, le header fait foi.

## Licence

GPL-3.0, comme le toolchain dont proviennent les extraits de code et les déclarations.
