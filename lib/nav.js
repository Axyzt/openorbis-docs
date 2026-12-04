import { LANGS } from './i18n.js';

// [slug, titres fr/en/es/nl, résumé français, fichiers du toolchain liés]
const GROUPS = [
  [['Démarrer', 'Getting started', 'Primeros pasos', 'Aan de slag'], [
    ['introduction', ['Introduction', 'Introduction', 'Introducción', 'Inleiding'], 'Ce qu’est OpenOrbis, ses briques et ses limites', 'README.md'],
    ['installation', ['Installation', 'Installation', 'Instalación', 'Installatie'], 'Windows, Linux, macOS', 'extra/ README.md'],
    ['first-project', ['Premier projet', 'First project', 'Primer proyecto', 'Eerste project'], 'Du dossier vide au paquet', 'samples/hello_world/ extra/setup-project.sh'],
    ['layout', ['Structure et dépendances', 'Layout and dependencies', 'Estructura y dependencias', 'Structuur en afhankelijkheden'], 'Les dossiers et les dépôts liés', 'extra/ src/'],
  ]],
  [['Compiler', 'Building', 'Compilar', 'Bouwen'], [
    ['pipeline', ['Chaîne de build', 'Build pipeline', 'Cadena de compilación', 'Buildketen'], 'Les quatre étapes et leurs options', 'samples/hello_world/ link.x'],
    ['makefile', ['Le Makefile', 'The Makefile', 'El Makefile', 'De Makefile'], 'Variables et règles expliquées', 'samples/hello_world/Makefile'],
    ['windows', ['Windows et Visual Studio', 'Windows and Visual Studio', 'Windows y Visual Studio', 'Windows en Visual Studio'], 'build.bat et modèles', 'samples/hello_world/build.bat src/'],
    ['docker', ['Docker et CI', 'Docker and CI', 'Docker y CI', 'Docker en CI'], 'Compiler sans installer', 'build/ .github/'],
    ['linker-script', ['link.x', 'link.x', 'link.x', 'link.x'], 'La disposition des sections', 'link.x'],
    ['packaging', ['Créer un paquet', 'Create a package', 'Crear un paquete', 'Een pakket maken'], 'param.sfo, GP4, PKG', 'samples/hello_world/sce_sys/ scripts/autobuild.py'],
  ]],
  [['Programmer', 'Programming', 'Programar', 'Programmeren'], [
    ['libc-cpp', ['libc, libc++ et logs', 'libc, libc++ and logs', 'libc, libc++ y logs', 'libc, libc++ en logs'], 'musl, DEBUGLOG, notifications', 'samples/_common/log.h'],
    ['exceptions-threads', ['Exceptions et threads', 'Exceptions and threads', 'Excepciones y hilos', 'Exceptions en threads'], 'C++ moderne sur console', 'samples/exceptions/ samples/threading/'],
    ['video-2d', ['Vidéo 2D', '2D video', 'Vídeo 2D', '2D-video'], 'Framebuffer et Scene2D', 'samples/_common/graphics samples/graphics/ include/orbis/VideoOut.h'],
    ['text-images', ['Texte et images', 'Text and images', 'Texto e imágenes', 'Tekst en beelden'], 'FreeType et stb', 'samples/font/ samples/pngdec/ samples/_common/png'],
    ['controller', ['Manette', 'Controller', 'Mando', 'Controller'], 'DualShock 4', 'samples/input/ include/orbis/Pad.h include/orbis/_types/pad.h'],
    ['keyboard', ['Clavier USB', 'USB keyboard', 'Teclado USB', 'USB-toetsenbord'], 'libSceKeyboard', 'samples/keyboard/ include/orbis/Keyboard.h'],
    ['audio', ['Audio', 'Audio', 'Audio', 'Audio'], 'Sortie PCM', 'samples/audio-wav/ include/orbis/AudioOut.h'],
    ['users-dialogs', ['Utilisateur et dialogues', 'Users and dialogs', 'Usuarios y diálogos', 'Gebruikers en dialogen'], 'Comptes et boîtes système', 'samples/system/ samples/dialogs/ include/orbis/MsgDialog.h'],
    ['network', ['Réseau', 'Network', 'Red', 'Netwerk'], 'Sockets, HTTP, TLS', 'samples/networking/ samples/net_http/ include/orbis/Net.h include/orbis/Http.h'],
    ['trophies', ['Trophées', 'Trophies', 'Trofeos', 'Trofeeën'], 'libSceNpTrophy', 'samples/trophies/ include/orbis/NpTrophy.h'],
    ['modules', ['Modules système', 'System modules', 'Módulos del sistema', 'Systeemmodules'], 'Charger les bibliothèques', 'include/orbis/Sysmodule.h include/orbis/_types/sysmodule.h'],
    ['prx-libraries', ['Bibliothèques PRX', 'PRX libraries', 'Bibliotecas PRX', 'PRX-bibliotheken'], 'Créer et charger', 'samples/library_example/ samples/using_library/ src/crt/'],
    ['opengl-piglet', ['OpenGL ES (Piglet)', 'OpenGL ES (Piglet)', 'OpenGL ES (Piglet)', 'OpenGL ES (Piglet)'], 'Rendu GPU', 'samples/piglet/ include/orbis/Pigletv2VSH.h'],
    ['sdl2', ['SDL2', 'SDL2', 'SDL2', 'SDL2'], 'Le portage inclus', 'samples/SDL2/'],
    ['samples', ['Tous les exemples', 'All samples', 'Todos los ejemplos', 'Alle voorbeelden'], 'Les 18 programmes de samples/', 'samples/'],
  ]],
  [['Bibliothèques', 'Libraries', 'Bibliotecas', 'Bibliotheken'], [
    ['lib-libkernel', ['libkernel', 'libkernel', 'libkernel', 'libkernel'], 'Mémoire, événements, threads', 'include/orbis/libkernel.h docs/MD/libkernel'],
    ['lib-pad', ['Pad', 'Pad', 'Pad', 'Pad'], 'Entrées manette', 'include/orbis/Pad.h include/orbis/_types/pad.h docs/MD/Pad'],
    ['lib-videoout', ['VideoOut', 'VideoOut', 'VideoOut', 'VideoOut'], 'Affichage', 'include/orbis/VideoOut.h include/orbis/_types/video.h docs/MD/VideoOut'],
    ['lib-userservice', ['UserService', 'UserService', 'UserService', 'UserService'], 'Utilisateurs', 'include/orbis/UserService.h include/orbis/_types/user.h docs/MD/UserService'],
  ]],
  [['Outils', 'Tools', 'Herramientas', 'Tools'], [
    ['create-fself', ['create-fself', 'create-fself', 'create-fself', 'create-fself'], 'ELF vers SELF factice', 'src/tools/'],
    ['create-gp4', ['create-gp4', 'create-gp4', 'create-gp4', 'create-gp4'], 'Projet de paquet', 'src/tools/'],
    ['readoelf', ['readoelf', 'readoelf', 'readoelf', 'readoelf'], 'Inspecter un OELF', 'src/tools/'],
    ['scripts', ['Scripts Python', 'Python scripts', 'Scripts de Python', 'Python-scripts'], 'Analyse et utilitaires', 'scripts/'],
    ['orbis-lib-gen', ['orbis-lib-gen', 'orbis-lib-gen', 'orbis-lib-gen', 'orbis-lib-gen'], 'Stubs de bibliothèques', 'include/orbis/'],
    ['build-toolchain', ['Compiler le toolchain', 'Building the toolchain', 'Compilar la cadena', 'De toolchain bouwen'], 'Depuis les sources', 'build/ .github/ src/'],
  ]],
  [['Formats', 'Formats', 'Formatos', 'Formaten'], [
    ['oelf-format', ['Format OELF', 'OELF format', 'Formato OELF', 'OELF-formaat'], 'L’ELF de la PS4', 'docs/Specs/'],
    ['dynlib-nid', ['Liaison dynamique et NID', 'Dynamic linking and NIDs', 'Enlace dinámico y NID', 'Dynamisch linken en NID’s'], 'PT_SCE_DYNLIBDATA', 'docs/Specs/'],
  ]],
  [['Aide et projet', 'Help and project', 'Ayuda y proyecto', 'Hulp en project'], [
    ['troubleshooting', ['Dépannage', 'Troubleshooting', 'Solución de problemas', 'Probleemoplossing'], 'Erreurs courantes', ''],
    ['pitfalls', ['Pièges du dépôt', 'Repository pitfalls', 'Trampas del repositorio', 'Valkuilen in de repo'], 'Écarts constatés', ''],
    ['miralib', ['MiraLib', 'MiraLib', 'MiraLib', 'MiraLib'], 'Pilotage depuis un PC', 'docs/MD/MiraLib'],
    ['contributing', ['Contribuer', 'Contributing', 'Contribuir', 'Bijdragen'], 'Chantiers ouverts', 'include/orbis/'],
    ['credits', ['Crédits et licence', 'Credits and licence', 'Créditos y licencia', 'Credits en licentie'], 'GPLv3', 'README.md LICENSE'],
  ]],
];

export function nav(lang) {
  const i = Math.max(0, LANGS.indexOf(lang));
  return GROUPS.map(([titles, items]) => ({
    title: titles[i],
    items: items.map(([slug, t, summary, paths]) => ({ slug, title: t[i], summary: lang === 'fr' ? summary : '', paths: paths ? paths.split(' ') : [], group: titles[i] })),
  }));
}

export const pages = (lang) => nav(lang).flatMap((g) => g.items);
