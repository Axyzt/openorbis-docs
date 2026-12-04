import { Marked } from 'marked';
import hljs from 'highlight.js/lib/common';
import dos from 'highlight.js/lib/languages/dos';
import powershell from 'highlight.js/lib/languages/powershell';
import cmake from 'highlight.js/lib/languages/cmake';
import { ui } from './i18n.js';

hljs.registerLanguage('bat', dos);
hljs.registerLanguage('powershell', powershell);
hljs.registerLanguage('cmake', cmake);

export const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/&#?\w+;/g, ' ').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function highlight(code, lang) {
  return lang && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : esc(code);
}

// fnUrl (facultatif) transforme `sceXxx` écrit en ligne en lien vers sa fiche.
// resolve (facultatif) signale un document externe : HTML brut et images retirés, liens réécrits.
export function renderMarkdown(source, lang = 'fr', fnUrl, resolve, imageUrl) {
  const t = ui(lang);
  const toc = [];
  const used = {};
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = html.replace(/<a [^>]*>|<\/a>|<[^>]+>/g, '');
        let id = slugify(text) || 'section';
        used[id] = (used[id] || 0) + 1;
        if (used[id] > 1) id += `-${used[id]}`;
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${html}</h${depth}>`;
      },
      link({ href, tokens }) {
        // les liens internes sont écrits sans la langue dans les sources
        const url = href.startsWith('/') ? `/${lang}${href}` : href;
        const inner = this.parser.parseInline(tokens).replace(/<a [^>]*>|<\/a>/g, '');
        return `<a href="${esc(url)}">${inner}</a>`;
      },
      codespan({ text }) {
        const m = fnUrl && text.match(/^(sce[A-Z]\w*)(\(.*\))?$/);
        const url = m && fnUrl(m[1]);
        const code = `<code>${esc(text)}</code>`;
        return url ? `<a class="sym" href="${url}">${code}</a>` : code;
      },
      code({ text, lang: info = '' }) {
        const [language, ...rest] = info.split(' ');
        const title = rest.join(' ').replace(/^title=/, '').replace(/"/g, '');
        return `<figure class="code"><figcaption><span>${esc(title || (language === 'text' ? '' : language))}</span><button type="button" data-copy>${t.copy}</button></figcaption><pre><code class="hljs">${highlight(text, language)}</code></pre></figure>`;
      },
      blockquote({ tokens }) {
        let html = this.parser.parse(tokens);
        const m = html.match(/^<p>\[!(WARN|NOTE)\]\s*/);
        if (!m) return `<blockquote>${html}</blockquote>`;
        html = html.replace(m[0], '<p>');
        const warn = m[1] === 'WARN';
        return `<aside class="callout ${warn ? 'warn' : 'note'}"><strong>${warn ? t.warn : t.note}</strong>${html}</aside>`;
      },
      table(token) {
        const cell = (c, tag) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        const head = token.header.map((c) => cell(c, 'th')).join('');
        const body = token.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('');
        return `<div class="table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
      },
    },
  });
  if (resolve) {
    marked.use({
      walkTokens: (token) => { if (token.type === 'link') token.href = resolve(token.href); },
      renderer: {
        html: ({ text }) => (/^\s*<(!--|\/?(p|img|br|div)\b)/i.test(text) ? '' : esc(text)),
        image: ({ href, text }) => {
          const src = imageUrl(href);
          return src ? `<img src="${esc(src)}" alt="${esc(text)}" loading="lazy">` : '';
        },
      },
    });
  }
  return { html: marked.parse(source), toc };
}
