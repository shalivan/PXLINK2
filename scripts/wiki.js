'use strict';

const fs = require('node:fs');
const path = require('node:path');

// Tags and categories share a list with descriptions. Keep the NexT archive as-is.
hexo.extend.filter.register('before_generate', () => {
  const list = fs.readFileSync(path.join(hexo.base_dir, 'theme/list.njk'), 'utf8');
  for (const type of ['category', 'tag']) hexo.theme.setView(type + '.njk', list);
});

// Keep NexT's TOC and tabs, but replace its automatic sidebar dismissal.
hexo.extend.filter.register('after_generate', () => {
  hexo.route.set('js/sidebar.js', fs.readFileSync(path.join(hexo.base_dir, 'theme/sidebar.js')));
});

// Keep NexT search usable without a separate CDN request for the search client.
hexo.extend.generator.register('search-client', () => ({
  path: 'js/search-db.js',
  data: fs.readFileSync(require.resolve('hexo-generator-searchdb/dist/search.js'))
}));

// Hexo accepts /reface/ in front matter, but the search generator prepends root.
hexo.extend.filter.register('post_permalink', url => url.replace(/^\/+/, ''), 20);

const notes = new Map();
hexo.extend.filter.register('before_generate', () => {
  notes.clear();
  for (const post of hexo.locals.get('posts').toArray()) {
    const name = path.parse(post.source).name;
    notes.set(name.toLowerCase(), '/' + post.path);
  }
}, 5);

hexo.extend.filter.register('before_post_render', post => {
  // A lone period is a placeholder in a few of the original notes.
  if (post.description === '.') post.description = '';
  post.content = post.content
    .replace(/{%\s*comment\s*%}[\s\S]*?{%\s*endcomment\s*%}/g, '')
    .replace(/!\[\[([^\]|\n]+\.(?:png|jpe?g|svg|gif|webp))(?:\|[^\]\n]*)?\]\]/gi, (_, file) => {
      const src = file.replace(/^src\//i, '').split('/').map(encodeURIComponent).join('/');
      return '![](/src/' + src + ')';
    })
    .replace(/(?<!!)\[\[([^|\]\n]+)(?:\|([^\]\n]*))?\]\]/g, (original, name, alias) => {
      const url = notes.get(name.trim().toLowerCase());
      const label = (alias || name).trim();
      return url ? '[' + label + '](' + url + ')' : label;
    });
  return post;
}, 15);

// Existing Markdown and embedded HTML use site-root paths, including /src/.
hexo.extend.filter.register('after_post_render', post => {
  if (hexo.config.root !== '/') {
    post.content = post.content.replace(/(\b(?:href|src)=["'])\/(?!\/)/gi, '$1' + hexo.config.root);
  }
  return post;
}, 5);
