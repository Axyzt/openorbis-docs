# Mettre le site en ligne (gratuit, GitHub Pages)

Résultat : le site est visible à l'adresse `https://TON-PSEUDO.github.io` et se met à jour tout seul chaque jour.

Remplace `TON-PSEUDO` par ton nom d'utilisateur GitHub.

1. Installe [GitHub Desktop](https://desktop.github.com) et connecte-toi à ton compte.
2. Décompresse le zip. Dans GitHub Desktop : **File > Add local repository**, choisis le dossier `openorbis-docs`.
3. Clique sur **Publish repository**.
   - Nom : `TON-PSEUDO.github.io` (exactement, sinon les liens du site seront cassés)
   - Décoche **Keep this code private**
4. Sur github.com, ouvre ce dépôt : **Settings > Pages > Source : GitHub Actions**.
5. Onglet **Actions** > **Mettre à jour et publier le site** > **Run workflow**.

Attends le rond vert, puis ouvre `https://TON-PSEUDO.github.io`.

Un premier lancement en rouge, parti avant l'étape 4, est normal.

## Si ça ne marche pas

Onglet **Actions**, clique sur le lancement en rouge, puis sur l'étape en rouge, et copie le message d'erreur.

## À savoir

- Tu as déjà un dépôt `TON-PSEUDO.github.io` ? Ne l'écrase pas : il faut alors un autre hébergement.
- Cette procédure n'a pas encore été essayée en vrai. Le site pèse environ 530 Mo, sous la limite de 1 Go de GitHub Pages.
- Les commits fournis portent une adresse factice : GitHub ne les reliera pas à ton compte.
