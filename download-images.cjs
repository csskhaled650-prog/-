const fs = require('fs');
const https = require('https');
const path = require('path');

const map = {
  'hero-koshari': 'Egyptian food Koshary.jpg',
  'koshari': 'Koshary.jpg',
  'koshari-tahrir': 'Koshari tahrir.jpg',
  'ful': 'Foul Medamas.jpg',
  'mahshi': 'Mahshy 2.jpg',
  'kebda': 'Kebda eskandarani.jpg',
  'kofta': 'Koftet-el-hati.jpg',
  'feteer': 'Egyptian-feteer.jpg',
  'molokhia': 'طاجن ملوخيه - البرنس.JPG',
  'grill': 'الشوي علي الفحم.jpg',
  'shawarma': 'Döner mit Rindfleisch.jpg',
  'umm-ali': 'Om Ali in Khal el Khalili.jpg',
  'knafeh': 'الكنافة النابلسية بالطعم السوري.jpg',
  'sweets': 'Desserts - Sweets from Tanta.jpg',
  'tea': 'EgFoodTee.jpg',
  'coffee': 'EgFoodCoffee.jpg',
  'seafood': 'Alexandria-seafood-spread.jpg',
  'bread': 'Fresh baked bread.jpg',
  'falafel': 'فلافل.jpg',
  'egyptian-plate': 'Egyptian-food-12.jpg',
  'umm-ali2': 'أم علي.jpg',
  'tajin-fun': 'طاجن فنه - البرنس.JPG',
  'tajin-lagom': 'طاجن لجمه - البرنس.JPG',
  'kebda2': 'كبده - البرنس.JPG',
  'sausage': 'سجق محمر - البرنس.JPG',
  'rice-meat': 'الكل هياكل لحمة يفطة.jpg',
  'food-of-egypt': 'Food of Egypt.jpg'
};

const files = Object.entries(map);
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
    next();
  });
}
next();
