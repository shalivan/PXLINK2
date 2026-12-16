'use strict';

const fs = require('node:fs');
const path = require('node:path');

// Keep the relative font URLs in the original vendor stylesheets intact.
hexo.extend.generator.register('wiki-assets', () => {
  const files = [];
  function include(pkg, directory, names) {
    for (const name of names) {
      files.push({
        path: directory + name,
        data: fs.readFileSync(path.join(hexo.base_dir, 'node_modules', pkg, name))
      });
    }
  }
  include('@fortawesome/fontawesome-free', 'lib/icons/', [
    'LICENSE.txt', 'css/all.min.css', 'webfonts/fa-brands-400.woff2',
    'webfonts/fa-solid-900.woff2', 'webfonts/fa-regular-400.woff2',
    'webfonts/fa-v4compatibility.woff2'
  ]);
  include('@fontsource/lato', 'lib/lato/', ['LICENSE', '400.css', '700.css']);
  for (const weight of [400, 700]) {
    for (const subset of ['latin', 'latin-ext']) {
      const base = 'files/lato-' + subset + '-' + weight + '-normal';
      include('@fontsource/lato', 'lib/lato/', [base + '.woff2', base + '.woff']);
    }
  }
  return files;
});
