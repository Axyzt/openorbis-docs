import { Marked } from 'marked';
import hljs from 'highlight.js/lib/common';
import dos from 'highlight.js/lib/languages/dos';
import powershell from 'highlight.js/lib/languages/powershell';
import cmake from 'highlight.js/lib/languages/cmake';

hljs.registerLanguage('bat', dos);
hljs.registerLanguage('powershell', powershell);
hljs.registerLanguage('cmake', cmake);

export const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/&#?\w+;/g, ' ').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(code, lang) {
  return lang && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : esc(code);
}

export function renderMarkdown(source) {
  const toc = [];
  const used = {};
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = html.replace(/<[^>]+>/g, '');
        let id = slugify(text) || 'section';
        used[id] = (used[id] || 0) + 1;
        if (used[id] > 1) id += `-${used[id]}`;
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}"><a href="#${id}">${html}</a></h${depth}>`;
      },
      code({ text, lang = '' }) {
        const [language, ...rest] = lang.split(' ');
        const title = rest.join(' ').replace(/^title=/, '') || { text: '', '': '' }[language] || '';
        return `<figure class="code"><figcaption><span>${esc(title || (language === 'text' ? '' : language))}</span><button type="button" data-copy>Copier</button></figcaption><pre><code class="hljs">${highlight(text, language)}</code></pre></figure>`;
      },
      blockquote({ tokens }) {
        let html = this.parser.parse(tokens);
        const m = html.match(/^<p>\[!(WARN|NOTE)\]\s*/);
        if (!m) return `<blockquote>${html}</blockquote>`;
        html = html.replace(m[0], '<p>');
        const warn = m[1] === 'WARN';
        return `<aside class="callout ${warn ? 'warn' : 'note'}"><strong>${warn ? 'Attention' : 'À savoir'}</strong>${html}</aside>`;
      },
      table(token) {
        const cell = (c, tag) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        const head = token.header.map((c) => cell(c, 'th')).join('');
        const body = token.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('');
        return `<div class="table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
      },
    },
  });
  return { html: marked.parse(source), toc };
}
