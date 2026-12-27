// المحطة 38: معدلات الواي فاي من MCS — كل درجة بتغيّر التضمين والترميز،
// والمعدل النهائي = معدل الدرجة × (عرض النطاق/20) × عدد المسارات.
LAB.simple({
  num: 38, id: 'mcs', category: 'cellular',
  title: { ar: 'معدلات الواي فاي: من 6.5 لـ 3467 ميجابت', en: 'Wi-Fi rates: from 6.5 to 3,467 Mbit/s' },
  subtitle: { ar: 'الواي فاي', en: 'Wi-Fi' },
  card: { ar: 'MCS9 على 160 ميجاهرتز بأربع مسارات = 3.47 جيجابت، بشرط SNR 29 dB.', en: 'MCS9 at 160 MHz with four streams gives 3.47 Gbit/s, but only at 29 dB SNR.' },
  fact: {
    ar: 'كل درجة MCS بتحدد التضمين وترميز القناة: من BPSK 1/2 (6.5 ميجابت على 20 ميجاهرتز) لـ 256-QAM 5/6 (86.7). المعدل بيتضاعف مع عرض النطاق (40/80/160) ومع عدد المسارات (MIMO)، لكن كل درجة ليها حد أدنى من SNR. الواي فاي بيختار الدرجة تلقائيًا حسب جودة القناة، فالمعدل اللي بيظهر على الجهاز هو الدرجة اللي القناة سامحة بيها في اللحظة دي.',
    en: 'Each MCS index sets modulation and coding, from BPSK 1/2 at 6.5 Mbit/s on 20 MHz to 256-QAM 5/6 at 86.7. Rate scales with bandwidth (40/80/160) and with the number of MIMO streams, but every index has a minimum SNR. Wi-Fi picks the index from channel quality, so the rate you see is what the channel allows at that moment.'
  },
  tryThis: { ar: '<b>جرّب:</b> خلّي 160 ميجاهرتز و4 مسارات على MCS9، بعدين ارجع لـ MCS4.', en: '<b>Try this:</b> 160 MHz and four streams at MCS9, then drop to MCS4.' },
  model: { ar: 'معدلات 802.11ac بفاصل حماية 800 نانوثانية ومسارات مستقلة مثالية؛ معدلات 802.11ax أعلى قليلًا بسبب ترميز ومسافات مختلفة.', en: '802.11ac rates with an 800 ns guard interval and ideal independent streams; 802.11ax rates differ slightly because of coding and subcarrier spacing.' },
  source: { label: 'IEEE 802.11ac MCS table — 20 MHz, one spatial stream', url: 'https://en.wikipedia.org/wiki/IEEE_802.11ac' },
  ratio: 0.54,
  metrics: [
    { key: 'r', label: { ar: 'معدل PHY', en: 'PHY rate' }, unit: 'Mbit/s' },
    { key: 'eff', label: { ar: 'الكفاءة الطيفية', en: 'Spectral efficiency' }, unit: 'bit/s/Hz' },
    { key: 'snr', label: { ar: 'SNR المطلوب', en: 'Required SNR' }, unit: 'dB' }
  ],
  controls: [
    { type: 'slider', key: 'mcs', label: { ar: 'درجة MCS', en: 'MCS index' }, min: 0, max: 9, step: 1, value: 7, format: function (x) { return 'MCS ' + x; } },
    { type: 'seg', key: 'bw', label: { ar: 'عرض النطاق', en: 'Bandwidth' }, value: 80, options: [{ value: 20, label: { ar: '20', en: '20' } }, { value: 40, label: { ar: '40', en: '40' } }, { value: 80, label: { ar: '80', en: '80' } }, { value: 160, label: { ar: '160', en: '160' } }] },
    { type: 'slider', key: 'ss', label: { ar: 'عدد المسارات', en: 'Spatial streams' }, min: 1, max: 4, step: 1, value: 2, format: function (x) { return String(x); } }
  ],
  render: function (v, s, m, api) {
    var base = [6.5, 13, 19.5, 26, 39, 52, 58.5, 65, 78, 86.7];
    var need = [2, 5, 9, 11, 15, 19, 21, 23, 26, 29];
    var names = ['BPSK 1/2', 'QPSK 1/2', 'QPSK 3/4', '16QAM 1/2', '16QAM 3/4', '64QAM 2/3', '64QAM 3/4', '64QAM 5/6', '256QAM 3/4', '256QAM 5/6'];
    var mult = s.bw / 20 * s.ss;
    var vals = base.map(function (b) { return b * mult; });
    v.bars({
      labels: names.map(function (n, i) { return { ar: 'MCS' + i, en: 'MCS' + i }; }),
      values: vals, max: 3600,
      colors: vals.map(function (_, i) { return i === s.mcs ? '#f7b23f' : 'rgba(55,214,194,.55)'; }),
      valueFmt: function (val, i) { return i === s.mcs ? LAB.fmt(val, 0) : ''; }
    });
    v.text(names[s.mcs] + ' · ' + s.bw + ' MHz · ' + s.ss + ' SS', v.W / 2, v.H - 8, { align: 'center', size: 11, color: '#f7b23f' });
    m.r.set(LAB.fmt(vals[s.mcs], 1), 'Mbit/s');
    m.eff.set((vals[s.mcs] / s.bw).toFixed(2), 'bit/s/Hz');
    m.snr.set(String(need[s.mcs]), 'dB');
    api.setTakeaway(api.t(
      '<b>الخلاصة:</b> المعدل = معدل الدرجة × (النطاق/20) × المسارات. الدرجة الأعلى مش أسرع دايمًا: محتاجة SNR أعلى، ولو القناة وحشة النظام بينزل درجة تلقائيًا.',
      '<b>Takeaway:</b> Rate = index rate × (bandwidth/20) × streams. A higher index is not always faster: it needs more SNR, and a poor channel makes the system drop back.'));
  }
});
