'use client';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { MODULES, project, prepareScript } from '@/lib/project';
import { zip } from '@/lib/zip';

export default function Generator({ t, template }) {
  const [form, setForm] = useState({ name: 'myapp', title: 'My application', titleId: 'BREW12345', modules: ['pad'] });
  const set = (key) => (e) => setForm({ ...form, [key]: key === 'titleId' ? e.target.value.toUpperCase() : e.target.value });
  const toggle = (id) => setForm({ ...form, modules: form.modules.includes(id) ? form.modules.filter((m) => m !== id) : [...form.modules, id] });
  const p = project(form);
  const validId = /^[A-Z]{4}\d{5}$/.test(form.titleId);

  const download = () => {
    const url = URL.createObjectURL(zip([
      [`${p.dir}/Makefile`, p.makefile(template)],
      [`${p.dir}/${p.dir}/main.cpp`, p.main],
      [`${p.dir}/prepare.sh`, prepareScript],
    ]));
    const a = Object.assign(document.createElement('a'), { href: url, download: `${p.dir}.zip` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <div className="form">
        <label>{t.projFolder}<input value={form.name} onChange={set('name')} spellCheck="false" /></label>
        <label>{t.projTitle}<input value={form.title} onChange={set('title')} maxLength="100" /></label>
        <label>Title ID<input value={form.titleId} onChange={set('titleId')} maxLength="9" spellCheck="false" aria-invalid={!validId} /></label>
      </div>
      {!validId && <p className="meta">{t.projBadId}</p>}
      <div className="chips" role="group" aria-label={t.projModules}>
        {MODULES.map((m) => <button type="button" key={m.id} aria-pressed={form.modules.includes(m.id)} onClick={() => toggle(m.id)}>{m.label}</button>)}
      </div>
      <button type="button" className="primary" onClick={download}><Download aria-hidden="true" />{t.projDownload} {p.dir}.zip</button>
      <figure className="code"><figcaption><span>terminal</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{`unzip ${p.dir}.zip\ncd ${p.dir}\nsh prepare.sh\nmake`}</code></pre></figure>
      <p className="meta">{t.projNote}</p>
      <figure className="code"><figcaption><span>{p.dir}/main.cpp</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{p.main}</code></pre></figure>
      <figure className="code"><figcaption><span>Makefile</span><button type="button" data-copy>{t.copy}</button></figcaption><pre><code>{p.makefile(template)}</code></pre></figure>
    </>
  );
}
