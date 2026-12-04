// Repère les appels sce* d'un code et en déduit headers, -l et modules à charger.
const SYSMODULE = {
  SceMsgDialog: 'ORBIS_SYSMODULE_MESSAGE_DIALOG',
  SceKeyboard: 'ORBIS_SYSMODULE_KEYBOARD',
  SceNpTrophy: 'ORBIS_SYSMODULE_NP_TROPHY',
};

export function detect(code, symbols) {
  const clean = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ' ').replace(/"(\\.|[^"\\\n])*"/g, '""');
  const byName = new Map(symbols.map((s) => [s[0], s]));
  const found = [];
  const unknown = [];
  for (const name of new Set(clean.match(/\bsce[A-Z]\w*(?=\s*\()/g) || [])) {
    const s = byName.get(name);
    if (s && s[3]) found.push({ name, header: s[1], known: s[2], lib: s[4] });
    else unknown.push(name);
  }
  const libs = [...new Set(['c', 'kernel', 'c++', ...found.map((f) => f.lib).filter(Boolean)])];
  const headers = [...new Set(found.map((f) => f.header.replace(/^types-/, '_types/')))];
  const modules = libs.map((l) => SYSMODULE[l]).filter(Boolean);
  if (modules.length) {
    if (!libs.includes('SceSysmodule')) libs.push('SceSysmodule');
  }
  return { found: found.sort((a, b) => a.name.localeCompare(b.name)), unknown, libs, headers, modules };
}
