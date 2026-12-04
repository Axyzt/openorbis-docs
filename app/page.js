import Link from 'next/link';
import Pipeline from '@/components/Pipeline';
import { NAV } from '@/lib/nav';
import { highlight } from '@/lib/md';
import { json } from '@/lib/data';

const STAGES = [
  { file: 'main.cpp', label: 'source', tool: 'éditeur', href: '/docs/premier-projet/', more: 'Créer le premier projet', text: 'Du C ou du C++ ordinaire, avec les headers du dossier orbis.',
    code: '#include <stdio.h>\n#include <orbis/libkernel.h>\n\nint main(void) {\n    printf("Hello world!\\n");\n    for (;;) {}\n}', lang: 'cpp' },
  { file: 'main.o', label: 'compiler', tool: 'clang++', href: '/docs/pipeline/', more: 'Voir chaque option', text: 'Clang vise un FreeBSD x86-64, la base du système de la console.',
    code: 'clang++ --target=x86_64-pc-freebsd12-elf -fPIC -funwind-tables -c \\\n  -isysroot $OO_PS4_TOOLCHAIN -isystem $OO_PS4_TOOLCHAIN/include \\\n  -isystem $OO_PS4_TOOLCHAIN/include/c++/v1 -o main.o main.cpp', lang: 'bash' },
  { file: 'app.elf', label: 'lier', tool: 'ld.lld', href: '/docs/linker-script/', more: 'Comprendre link.x', text: 'Le script link.x dispose les sections, crt1.o fournit le démarrage.',
    code: 'ld.lld -m elf_x86_64 -pie --script $OO_PS4_TOOLCHAIN/link.x \\\n  --eh-frame-hdr -L$OO_PS4_TOOLCHAIN/lib -lc -lkernel -lc++ \\\n  $OO_PS4_TOOLCHAIN/lib/crt1.o main.o -o app.elf', lang: 'bash' },
  { file: 'eboot.bin', label: 'convertir', tool: 'create-fself', href: '/docs/create-fself/', more: 'Toutes les options', text: 'L’ELF passe au format Sony puis devient un SELF factice.',
    code: 'create-fself -in=app.elf -out=app.oelf \\\n  --eboot "eboot.bin" --paid 0x3800000000000011', lang: 'bash' },
  { file: 'app.pkg', label: 'empaqueter', tool: 'create-gp4 + PkgTool', href: '/docs/packaging/', more: 'Préparer sce_sys', text: 'Le paquet s’installe depuis le Debug Menu d’une console jailbreakée.',
    code: 'create-gp4 -out pkg.gp4 --content-id=IV0000-BREW12345_00-MONAPPLICATION00 \\\n  --files "eboot.bin sce_sys/param.sfo sce_sys/icon0.png sce_module/libc.prx sce_module/libSceFios2.prx"\nPkgTool.Core pkg_build pkg.gp4 .', lang: 'bash' },
];

export default function Home() {
  const stats = json('stats');
  const stages = STAGES.map(({ code, lang, ...s }) => ({ ...s, html: highlight(code, lang) }));
  return (
    <div className="home">
      <h1>Du premier .cpp au .pkg installé</h1>
      <p className="lead">La documentation en français du toolchain OpenOrbis : écrire du homebrew PS4 sans le SDK de Sony. Choisis une étape pour voir la commande exacte.</p>
      <Pipeline stages={stages} />
      <div className="tiles">
        <Link href="/api-reference/" className="tile big blue">
          <h2>Référence API</h2>
          <p>{stats.headers} headers, {stats.known.toLocaleString('fr-FR')} fonctions avec prototype, {stats.types} types.</p>
        </Link>
        {NAV.map((g) => (
          <Link key={g.title} href={`/docs/${g.items[0][0]}/`} className={`tile ${g.tint} ${g.title === 'Programmer' ? 'wide' : ''}`}>
            <h2>{g.title}</h2>
            <p>{g.items.slice(0, g.title === 'Programmer' ? 8 : 3).map((i) => i[1]).join(', ')}</p>
          </Link>
        ))}
        <Link href="/outils/nid/" className="tile teal"><h2>Calculateur de NID</h2><p>Retrouve l’identifiant d’un symbole.</p></Link>
        <Link href="/erreurs/" className="tile violet"><h2>Codes d’erreur</h2><p>{stats.errors} valeurs à chercher.</p></Link>
      </div>
      <footer>Documentation non officielle, générée d’après le commit {stats.commit} du {stats.date}. <Link href="/docs/credits/">Crédits et licence</Link></footer>
    </div>
  );
}
