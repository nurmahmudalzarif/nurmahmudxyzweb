const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'out');

/**
 * Calculate the relative prefix from a file to the out/ root.
 * E.g. out/index.html -> "./"
 *     out/about/index.html -> "../"
 *     out/404/index.html -> "../"
 */
function getRelativePrefix(filePath) {
  const relativePath = path.relative(OUT_DIR, filePath);
  const depth = relativePath.split(path.sep).length - 1;
  return depth === 0 ? './' : '../'.repeat(depth);
}

/**
 * Get the relative path from one HTML file to another page.
 * E.g. from out/about/index.html to home -> "../index.html"
 */
function getRelativePageLink(fromFile, toPage) {
  const prefix = getRelativePrefix(fromFile);
  if (toPage === '') {
    return prefix + 'index.html';
  }
  return prefix + toPage + '/index.html';
}

function processHtmlFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  const prefix = getRelativePrefix(filePath);

  // 1. Fix Next.js static assets: /_next/ -> relative _next/
  content = content.replace(/href="\/_next\//g, `href="${prefix}_next/`);
  content = content.replace(/src="\/_next\//g, `src="${prefix}_next/`);

  // 2. Fix public folder assets
  content = content.replace(/href="\/favicon\.png"/g, `href="${prefix}favicon.png"`);
  content = content.replace(/href="\/image\.jpg"/g, `href="${prefix}image.jpg"`);
  content = content.replace(/href="\/image2\.jpg"/g, `href="${prefix}image2.jpg"`);
  content = content.replace(/src="\/image\.jpg"/g, `src="${prefix}image.jpg"`);
  content = content.replace(/src="\/image2\.jpg"/g, `src="${prefix}image2.jpg"`);

  // 3. Fix og:image and twitter:image meta tags (they reference non-existent file but fix anyway)
  content = content.replace(/content="https:\/\/nurmahmud\.xyz\/og-image\.jpg"/g, `content="${prefix}og-image.jpg"`);

  // 4. Fix navigation links in <a> tags
  // Home link "/" -> relative path to index.html
  const homeLink = getRelativePageLink(filePath, '');
  content = content.replace(/<a([^>]*)href="\/"/g, `<a$1href="${homeLink}"`);

  // About link "/about/" -> relative path to about/index.html
  const aboutLink = getRelativePageLink(filePath, 'about');
  content = content.replace(/<a([^>]*)href="\/about\/"/g, `<a$1href="${aboutLink}"`);
  content = content.replace(/<a([^>]*)href="\/about"/g, `<a$1href="${aboutLink}"`);

  // Contact link "/contact/" -> relative path to contact/index.html
  const contactLink = getRelativePageLink(filePath, 'contact');
  content = content.replace(/<a([^>]*)href="\/contact\/"/g, `<a$1href="${contactLink}"`);
  content = content.replace(/<a([^>]*)href="\/contact"/g, `<a$1href="${contactLink}"`);

  // 5. Fix Button asChild links that render as <a>
  // These are already handled by the <a replacements above since they become <a> tags in HTML

  // 6. Fix any remaining absolute root paths for public assets in other attributes
  content = content.replace(/url="\/favicon\.png"/g, `url="${prefix}favicon.png"`);

  fs.writeFileSync(filePath, content);
  console.log(`  Patched: ${path.relative(OUT_DIR, filePath)}`);
}

function processCssFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');

  // CSS files are at out/_next/static/css/*.css
  // To reference out/_next/static/media/*, we need to go up 2 levels: ../../media/
  // But wait, the CSS might also reference other things. Let's be generic:
  // Replace url(/_next/ with url(../../_next/ since css is at _next/static/css/
  // Actually, let's calculate correctly based on the file path.

  const relativeToOut = path.relative(OUT_DIR, filePath);
  const depth = relativeToOut.split(path.sep).length - 1;
  const prefix = '../'.repeat(depth);

  content = content.replace(/url\(\/_next\//g, `url(${prefix}_next/`);

  fs.writeFileSync(filePath, content);
  console.log(`  Patched: ${path.relative(OUT_DIR, filePath)}`);
}

function walkDir(dir, ext, callback) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath, ext, callback);
    } else if (file.endsWith(ext)) {
      callback(fullPath);
    }
  }
}

console.log('Post-build: Fixing relative paths for static file usage...');

// Process all HTML files
console.log('\nHTML files:');
walkDir(OUT_DIR, '.html', processHtmlFile);

// Process all CSS files
console.log('\nCSS files:');
walkDir(OUT_DIR, '.css', processCssFile);

console.log('\nDone! The out/ folder is now ready for static file usage.');
