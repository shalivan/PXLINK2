'use strict';

const fs = require('node:fs');
const path = require('node:path');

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
