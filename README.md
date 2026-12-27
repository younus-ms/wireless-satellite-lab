# مختبر الإشارات اللاسلكية واتصالات الأقمار الصناعية — Wireless Signals & Satellite Lab

![المشروع يعمل / the lab running](screenshot-home.png)

**ملف HTML واحد يعمل بدون إنترنت.** مئة محطة تفاعلية: كل محطة تحسب الرقم من معادلته الحقيقية وثوابته الفيزيائية، وترسمه على الشاشة، وتشرح ما هو مبسّط فيها.

**One offline HTML file.** A hundred interactive stations: each computes its number from the real formula and physical constants, draws it on screen, and states what is simplified.

---

## عربي

### التشغيل
افتح `Wireless-Satellite-Lab.html` بالدبل كليك في أي متصفح حديث. لا سيرفر، لا إنترنت، لا تثبيت.

### اللغة
عربي وإنجليزي. زر اللغة أعلى الصفحة، والاختيار يُحفظ على الجهاز كلغة افتراضية. لفرض لغة في الرابط: `?lang=ar` أو `?lang=en`.

### اللي جوه
- **100 محطة** موزّعة على تسعة تصنيفات: أساسيات التردد والقدرة، التضمين والإشارة، الهوائيات والانتشار، السعة والضوضاء، الخلوي والواي فاي، الرادار وSDR والطيف، المدارات والأقمار، وصلة القمر الصناعي، الملاحة والمحطات الأرضية.
- **النصف الأول (1–50):** الإشارات اللاسلكية — الطيف، ديسيبل، فقد المسار، التضمين من AM لـ 256-QAM، BER وEVM، OFDM، الهوائيات، فرينل، دوبلر، واي فاي، الخلوي، بلوتوث، LoRa، NFC، SDR، الرادار.
- **النصف الثاني (51–100):** الأقمار الصناعية — المدارات وكبلر، GEO، زوايا النظر، التغطية، النطاقات والمطر، ميزانية الوصلة، G/T، الحمولة، DVB-S2، التأخير، GNSS، المحطات الأرضية، التشغيل.
- كل محطة: لوحة تحكم، رسم محسوب، ثلاث بطاقات أرقام، خلاصة، وسطر «إيه المبسّط هنا» وسطر مصدر.
- **«شرح مبسط» في كل محطة (جديد):** قسم مقفول أسفل المحطة، بالعربي والإنجليزي، فيه أربع فقرات: إيه الحكاية بكلام لغير المتخصص مع تفسير كل مصطلح في نفس الجملة، تشبيه واحد من الحياة اليومية، تتبّع للأرقام اللي على الشاشة من معادلة المحطة نفسها، وسطر عن أهميتها خارج الفصل. النصوص إضافية فقط — مفيش أي رقم أو معادلة أو رسم اتغيّر.

### البناء من المصدر
```
node build.mjs      # يدمج القالب والأنماط والمحرّك والمكتبة والمئة محطة في ملف واحد
```

### هيكل المشروع
- `template.html` — القالب (ثلاثة عناصر نائبة تُستبدل وقت البناء).
- `styles.css` — كل التنسيقات.
- `core.js` — المحرّك: التسجيل، اللغة، التوجيه، المكوّنات، لوحة الرسم.
- `lib.js` — مكتبة الرسم (محاور، منحنيات، أعمدة، I/Q، قطبي، موجة، شريط طيف) ومصنع المحطات `LAB.simple`.
- `station-NNN-*.js` — محطة واحدة لكل ملف، بتعليقات عربية.
- `SOURCES.md` — مرجع كل محطة وملاحظات التبسيط.
- `stations.md` — جدول المئة محطة.
- `docs/CODE-GUIDE.ar.md` و`docs/CODE-GUIDE.en.md` — شرح الكود ملفًا ملفًا.

### حدود الصدق
كل رسم توضيحي وليس صورة أو قياسًا. الأرقام محسوبة من معادلات منشورة، لكن بعض المحطات تستخدم نموذجًا تعليميًا مبسّطًا (مذكور داخل المحطة وفي `SOURCES.md`). هذا المختبر أداة تدريس، وليس بديلًا عن الكتاب أو عن أجهزة القياس.

---

## English

### Run
Double-click `Wireless-Satellite-Lab.html` in any modern browser. No server, no internet, no install.

### Language
Arabic and English. The switch is at the top; the choice is saved on the device as the default language. Force one in the link with `?lang=ar` or `?lang=en`.

### What is inside
- **100 stations** across nine categories: frequency and power, modulation and signals, antennas and propagation, capacity and noise, cellular/Wi-Fi/PAN, radar/SDR/spectrum, orbits and satellites, satellite links, GNSS and ground stations.
- **Stations 1–50** cover wireless: spectrum, dB, path loss, modulation from AM to 256-QAM, BER and EVM, OFDM, antennas, Fresnel, Doppler, Wi-Fi, cellular, Bluetooth, LoRa, NFC, SDR, radar.
- **Stations 51–100** cover satellites: orbits and Kepler, GEO, look angles, coverage, bands and rain, link budget, G/T, payload, DVB-S2, delay, GNSS, ground stations, operations.
- Every station has controls, a computed drawing, three metric tiles, a takeaway, a "what is simplified" line and a source line.
- **"Plain explanation" on every station (new):** a collapsed section under each station, in Arabic and English, with four paragraphs: what it is in plain words with every technical term explained in the same sentence, one everyday analogy, a trace of the numbers on screen from that station's own formula, and a line on why it matters outside the classroom. Text only: no number, formula or drawing was changed.

### Build from source
```
node build.mjs
```

### Layout
`template.html`, `styles.css`, `core.js` (engine), `lib.js` (drawing library and station factory), `station-NNN-*.js` (one station per file, Arabic comments), `SOURCES.md`, `stations.md`, `docs/CODE-GUIDE.{ar,en}.md`.

### Honest limits
Every drawing is a schematic. Numbers come from published formulas, and some stations use a named teaching model, stated inside the station and in `SOURCES.md`. This is a teaching tool, not a textbook and not a measurement instrument.

---

## التشغيل على لينكس · Running on Linux

```bash
./run.sh        # يقدّم الملف على http://localhost:8000 ويطبع الرابط
```
أو افتح `Wireless-Satellite-Lab.html` بالنقر المزدوج: نفس الملف يعمل بدون سيرفر وبدون إنترنت.
الخطوات على ويندوز فوق زي ما هي؛ لينكس محتاج بس `python3` (موجود في أي توزيعة).

![تشغيل المعمل على لينكس · the lab running on Linux](screenshot-linux.png)

### ما تم التحقق منه · What was verified

- بُني الملف واتفتح في Chrome (headless) على لينكس في ٢٧ ديسمبر ٢٠٢٦: الصفحة اترسمت، ومفيش أخطاء JavaScript في الـ console.
- `run.sh` اتجرّب على لينكس وقدّم الصفحة برد 200.
- الصورة أعلاه لقطة من التشغيل الفعلي، مش رسم توضيحي.
- لم يُجرَّب على ويندوز في الجولة دي؛ خطوات ويندوز فوق متوثّقة من قبل.

Verified on Linux on 27 December 2026: the file was built and opened in headless Chrome with no JavaScript
console errors, `run.sh` served the page over HTTP (200), and the screenshot above comes from that run. It was
not re-tested on Windows in this pass; the Windows steps above are the earlier documented ones.
