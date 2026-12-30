const fs = require('fs');
const https = require('https');
const path = require('path');

const map = {
  'mahshi': 'Mahshy 2.jpg',
  'shawarma': 'Döner mit Rindfleisch.jpg',
  'sweets': 'Desserts - Sweets from Tanta.jpg',
  'tea': 'EgFoodTee.jpg',
  'coffee': 'EgFoodCoffee.jpg',
  'seafood': 'Alexandria-seafood-spread.jpg',
  'rice-meat': 'الكل هياكل لحمة يفطة.jpg',
  'rice': 'Rizbihaleeb.JPG',
  'basbousa': 'أرز بالحليب.jpg'
};

const files = Object.entries(map).filter(([slug]) => !fs.existsSync(path.join('public', 'images', slug + '.jpg')));
let done = 0, fail = 0, i = 0;
const H = { 'User-Agent': 'SofraSite/1.0 (local restaurant site)' };

function fetchFile(url, hops, dest, cb) {
  if (hops > 6) return cb(new Error('too many redirects'));
  https.get(url, { headers: H }, res => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      res.resume();
      return fetchFile(res.headers.location, hops + 1, dest, cb);
    }
    if (res.statusCode !== 200) {
      res.resume();
      return cb(new Error('status ' + res.statusCode));
    }
    const ws = fs.createWriteStream(dest);
    res.pipe(ws);
    ws.on('finish', () => cb(null, dest));
    ws.on('error', cb);
  }).on('error', cb);
}

function next() {
  if (i >= files.length) { console.log('DONE ok=' + done + ' fail=' + fail); return; }
  const [slug, title] = files[i++];
  const url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(title) + '?width=1400';
  fetchFile(url, 0, path.join('public', 'images', slug + '.jpg'), (err) => {
    if (err) { fail++; console.log('FAIL', slug, err.message); }
    else { done++; console.log('OK', slug); }
    setTimeout(next, 2500);
  });
}
next();
