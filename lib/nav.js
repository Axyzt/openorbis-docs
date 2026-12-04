export const NAV = [
  { title: 'Démarrer', tint: 'blue', items: [
    ['introduction', 'Introduction', 'Ce qu’est OpenOrbis, ses briques et ses limites'],
    ['installation', 'Installation', 'Windows, Linux, macOS'],
    ['premier-projet', 'Premier projet', 'Du dossier vide au paquet'],
    ['structure', 'Structure et dépendances', 'Les dossiers et les dépôts liés'],
  ]},
  { title: 'Compiler', tint: 'violet', items: [
    ['pipeline', 'Chaîne de build', 'Les quatre étapes et leurs options'],
    ['makefile', 'Le Makefile', 'Variables et règles expliquées'],
    ['windows', 'Windows et Visual Studio', 'build.bat et modèles'],
    ['docker', 'Docker et CI', 'Compiler sans installer'],
    ['linker-script', 'link.x', 'La disposition des sections'],
    ['packaging', 'Créer un paquet', 'param.sfo, GP4, PKG'],
  ]},
  { title: 'Programmer', tint: 'teal', items: [
    ['libc-cpp', 'libc, libc++ et logs', 'musl, DEBUGLOG, notifications'],
    ['cpp-exceptions-threads', 'Exceptions et threads', 'C++ moderne sur console'],
    ['video-2d', 'Vidéo 2D', 'Framebuffer et Scene2D'],
    ['texte-images', 'Texte et images', 'FreeType et stb'],
    ['manette', 'Manette', 'DualShock 4'],
    ['clavier', 'Clavier USB', 'libSceKeyboard'],
    ['audio', 'Audio', 'Sortie PCM'],
    ['systeme-dialogues', 'Utilisateur et dialogues', 'Comptes et boîtes système'],
    ['reseau', 'Réseau', 'Sockets, HTTP, TLS'],
    ['trophees', 'Trophées', 'libSceNpTrophy'],
    ['modules', 'Modules système', 'Charger les bibliothèques'],
    ['bibliotheques', 'Bibliothèques PRX', 'Créer et charger'],
    ['opengl-piglet', 'OpenGL ES (Piglet)', 'Rendu GPU'],
    ['sdl2', 'SDL2', 'Le portage inclus'],
    ['exemples', 'Tous les exemples', 'Les 18 programmes de samples/'],
  ]},
  { title: 'Bibliothèques', tint: 'blue', items: [
    ['lib-libkernel', 'libkernel', 'Mémoire, événements, threads'],
    ['lib-pad', 'Pad', 'Entrées manette'],
    ['lib-videoout', 'VideoOut', 'Affichage'],
    ['lib-userservice', 'UserService', 'Utilisateurs'],
  ]},
  { title: 'Outils', tint: 'violet', items: [
    ['create-fself', 'create-fself', 'ELF vers SELF factice'],
    ['create-gp4', 'create-gp4', 'Projet de paquet'],
    ['readoelf', 'readoelf', 'Inspecter un OELF'],
    ['scripts', 'Scripts Python', 'Analyse et utilitaires'],
    ['orbis-lib-gen', 'orbis-lib-gen', 'Stubs de bibliothèques'],
    ['compiler-toolchain', 'Compiler le toolchain', 'Depuis les sources'],
  ]},
  { title: 'Formats', tint: 'teal', items: [
    ['format-oelf', 'Format OELF', 'L’ELF de la PS4'],
    ['dynlib-nid', 'Liaison dynamique et NID', 'PT_SCE_DYNLIBDATA'],
  ]},
  { title: 'Aide et projet', tint: 'blue', items: [
    ['depannage', 'Dépannage', 'Erreurs courantes'],
    ['pieges', 'Pièges du dépôt', 'Écarts constatés'],
    ['miralib', 'MiraLib', 'Pilotage depuis un PC'],
    ['contribuer', 'Contribuer', 'Chantiers ouverts'],
    ['credits', 'Crédits et licence', 'GPLv3'],
  ]},
];

export const TOOLS = [
  ['/api-reference/', 'Référence API', 'Headers de include/orbis'],
  ['/erreurs/', 'Codes d’erreur', 'errors.h'],
  ['/sysmodules/', 'Identifiants sysmodule', 'sysmodule.h'],
  ['/outils/nid/', 'Calculateur de NID', 'Symbole vers NID'],
  ['/changelog/', 'Changelog', 'Historique du dépôt'],
];

export const PAGES = NAV.flatMap((g) => g.items.map(([slug, title, summary]) => ({ slug, title, summary, group: g.title })));
