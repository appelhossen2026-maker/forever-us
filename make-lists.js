// Runs on every deploy: builds videos.json from the "cassi" folder automatically
const fs = require('fs');
const dir = 'cassi';
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
try {
  const base = n => n.replace(/\.[^.]+$/, '');
  const files = fs.readdirSync(dir).filter(f => /\.(mp4|webm|m4v|mov)$/i.test(f))
    .sort((a, b) => base(a).localeCompare(base(b), undefined, { numeric: true }));
  const list = files.map((f, i) => ({ src: dir + '/' + encodeURIComponent(f), title: 'ভিডিও ' + bn(i + 1) + ' / ' + bn(files.length) }));
  fs.writeFileSync('videos.json', JSON.stringify(list));
  console.log('videos.json written:', files.length, 'videos');
} catch (e) { console.log('No cassi folder found, skipped.'); }
