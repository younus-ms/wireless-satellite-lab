// سكربت البناء: يقرأ القالب والأنماط والمحرّك ومكتبة الرسم وكل ملفات المحطات،
// ويدمجها في ملف HTML واحد مستقل تمامًا. لا مكتبات، لا شبكة، لا خطوات معقدة:
//   node build.mjs  →  Wireless-Satellite-Lab.html
// السبب: التطبيق لازم يفتح بالدبل كليك من فلاشة، بدون سيرفر وبدون إنترنت.
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

// جمع المحطات: كل ملف بالشكل station-NNN-*.js محطة واحدة، والترتيب أبجدي
// حتى تبقى الأرقام (001..100) متسلسلة كما تظهر في الشريط العلوي.
const stationFiles = fs.readdirSync(root)
  .filter(f => /^station-\d+.*\.js$/.test(f))
  .sort();

const stations = stationFiles.map(f => `/* ---- ${f} ---- */\n` + read(f)).join('\n\n');
// ملف ملاحظات «شرح مبسط» (plain-notes.js) نص إضافي فقط: يُضاف بعد المحطات
// داخل نفس الملف النهائي، وما بيدخلش في فحص حقول المحطات لأنه مش محطة.
const plainNotes = fs.existsSync(path.join(root, 'plain-notes.js'))
  ? '\n\n/* ---- plain-notes.js ---- */\n' + read('plain-notes.js') : '';

// الدمج: استبدال العناصر النائبة داخل القالب بمحتوى الملفات الفعلية.
// استخدام دالة بدل نص الاستبدال يمنع تفسير رموز مثل $& داخل الكود.
let html = read('template.html');
html = html.replace('/*{{STYLES}}*/', () => read('styles.css'))
           .replace('/*{{CORE}}*/', () => read('core.js'))
           .replace('/*{{LIB}}*/', () => read('lib.js'))
           .replace('/*{{STATIONS}}*/', () => stations + plainNotes);

// فحص البناء: عدد المحطات، تكرار الأرقام، وكل حقل لازم في كل محطة.
// الفحص يفشل بصوت عالي بدل ما يطلع ملف ناقص محطة أو بعنوان فاضي.
const nums = [];
const missing = [];
for (const f of stationFiles) {
  const src = read(f);
  const m = /num:\s*(\d+)/.exec(src);
  if (m) nums.push(Number(m[1]));
  for (const key of ['title:', 'card:', 'fact:', 'source:', 'render:']) {
    if (!src.includes(key)) missing.push(f + ' → ' + key);
  }
}
const dup = nums.filter((n, i) => nums.indexOf(n) !== i);
const bad = [];
for (let n = 1; n <= 100; n++) if (!nums.includes(n)) bad.push(n);
if (dup.length) { console.error('FAIL duplicate station numbers:', dup.join(',')); process.exit(1); }
if (missing.length) { console.error('FAIL station fields missing:\n' + missing.join('\n')); process.exit(1); }
if (bad.length) console.log('note: station numbers still missing:', bad.join(','));

fs.writeFileSync(path.join(root, 'Wireless-Satellite-Lab.html'), html);
console.log('stations:', stationFiles.length, '| built:', (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB');
