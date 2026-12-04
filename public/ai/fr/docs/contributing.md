# Contribuer

Le dépôt accepte les pull requests, en particulier pour compléter les headers et les stubs.

## Chantiers ouverts

| Niveau | Tâche |
|---|---|
| Débutant (permanent) | Documenter les types des prototypes de `include/orbis/*` |
| Débutant (permanent) | Signaler bugs et demandes ; écrire de petits exemples |
| Intermédiaire | Bindings MiraLib pour d'autres langages |
| Avancé | Rendu GPU 2D/3D |
| Avancé | Portage de DOOM (marqué avec un point d'interrogation) |

## Compléter un prototype

```c
// avant : symbole connu, signature inconnue
void sceExempleFonction();

// après
// Description, paramètres, valeur de retour.
int32_t sceExempleFonction(int32_t handle, OrbisExemple *out);
```

Puis régénère la référence de ce site :

```bash
npm run sync -- ../OpenOrbis-PS4-Toolchain
```

## Liens

- [Dépôt](https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain)
- [Discord OpenOrbis](https://discord.com/invite/GQr8ydn)
