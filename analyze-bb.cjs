const fs = require('fs');
const h = fs.readFileSync('D:/bb.html', 'utf8');
const texts = [...h.matchAll(/<h[1-3][^>]*>([^<]{2,80})<\/h[1-3]>/g)].map(m => m[1].trim()).filter(Boolean);
console.log('HEADINGS:', [...new Set(texts)].join(' | '));
const links = [...h.matchAll(/href="(\/[^"#?]{1,40})"/g)].map(m => m[1]);
console.log('LINKS:', [...new Set(links)].join(' '));
// image urls
const imgs = [...h.matchAll(/(?:src|srcset)="([^"]*\.(?:jpg|jpeg|png|webp|avif)[^"]*)"/gi)].map(m => m[1]);
console.log('IMGS count:', imgs.length);
console.log(imgs.slice(0, 30).join('\n'));
