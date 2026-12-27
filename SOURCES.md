# المصادر وملاحظات الأمانة العلمية / Sources and honesty notes

كل رقم على الشاشة محسوب داخل الصفحة من معادلته وثوابته الفيزيائية القياسية، ومصدر كل محطة مذكور أدناه وفي أسفل صفحتها.
الرسومات كلها توضيحية (schematic) وليست صورًا أو قياسات. وحيثما استُخدم نموذج تعليمي مبسّط، فهو مذكور داخل المحطة نفسها في سطر «إيه المبسّط هنا».

Every number on screen is computed in the page from its formula and standard physical constants; each station's reference is listed below and shown at the foot of its page.
All drawings are schematics, not photographs or measurements. Where a teaching model is used, the station says so in its "what is simplified" line.

## الثوابت المستخدمة / Constants used

- c = 299,792,458 m/s · k = 1.380649e-23 J/K · h = 4.135667696e-15 eV·s
- μ (Earth) = 398,600.4418 km³/s² · R_E = 6,371 km · sidereal day = 86,164 s
- Thermal noise floor at 290 K = −173.98 dBm/Hz

## المحطات / Stations

### 1. الطيف الكهرومغناطيسي: من 10 كيلوهرتز إلى 300 جيجاهرتز — The radio spectrum: 10 kHz to 300 GHz
- Reference: ITU Radio Regulations, Article 2 (frequency bands) · c = 299,792,458 m/s — https://en.wikipedia.org/wiki/Radio_spectrum
- Numbers: computed in `station-001-spectrum.js` from the formula named in the station.

### 2. الطول الموجي هو اللي بيحدد حجم الهوائي — Wavelength decides how big the antenna must be
- Reference: Dipole antenna — half-wave resonance, length ≈ λ/2 — https://en.wikipedia.org/wiki/Dipole_antenna
- Numbers: computed in `station-002-wavelength.js` from the formula named in the station.

### 3. الديسيبل وdBm: ليه بنقيس القدرة باللوغاريتم — Decibels and dBm: why power is measured in logs
- Reference: dBm — power relative to 1 milliwatt, 10·log10(P/1 mW) — https://en.wikipedia.org/wiki/DBm
- Numbers: computed in `station-003-dbm.js` from the formula named in the station.

### 4. سلسلة القدرة: من المُرسِل للهوائي بالجمع مش بالضرب — The power chain: from transmitter to antenna by adding
- Reference: EIRP — Pt + Gt − losses, in decibels — https://en.wikipedia.org/wiki/Equivalent_isotropically_radiated_power
- Numbers: computed in `station-004-chain.js` from the formula named in the station.

### 5. فقد المسار الحر: القدرة بتتبدّد مع مربّع المسافة — Free-space path loss: power spreads with the square of distance
- Reference: Free-space path loss — FSPL(dB) = 20log10(4πd/λ) — https://en.wikipedia.org/wiki/Free-space_path_loss
- Numbers: computed in `station-005-fspl.js` from the formula named in the station.

### 6. أس فقد المسار: ليه المدينة بتاكل الإشارة أسرع من الفضاء — Path-loss exponent: why a city eats signal faster than free space
- Reference: Log-distance path loss model — PL = PL0 + 10n·log10(d/d0) — https://en.wikipedia.org/wiki/Log-distance_path_loss_model
- Numbers: computed in `station-006-exponent.js` from the formula named in the station.

### 7. ثلاثة نماذج للانتشار: الفضاء، انعكاس الأرض، والمدينة — Three propagation models: free space, ground reflection, city
- Reference: Okumura–Hata model · two-ray ground reflection — https://en.wikipedia.org/wiki/Hata_model
- Numbers: computed in `station-007-models.js` from the formula named in the station.

### 8. ميزانية الوصلة: هل الإشارة توصل ولا لأ؟ — The link budget: does the signal arrive or not?
- Reference: Link budget — Pr = Pt + Gt + Gr − L; margin over sensitivity — https://en.wikipedia.org/wiki/Link_budget
- Numbers: computed in `station-008-budget.js` from the formula named in the station.

### 9. الضوضاء الحرارية: أرضية لا يمكن النزول تحتها — Thermal noise: the floor you cannot go below
- Reference: Johnson–Nyquist noise — N = kTB, k = 1.380649×10⁻²³ J/K — https://en.wikipedia.org/wiki/Johnson%E2%80%93Nyquist_noise
- Numbers: computed in `station-009-ktb.js` from the formula named in the station.

### 10. حساسية المستقبل: أقل إشارة تنفع — Receiver sensitivity: the weakest signal that still works
- Reference: Sensitivity — S = −174 + 10log10(B) + NF + SNRmin — https://en.wikipedia.org/wiki/Sensitivity_(electronics)
- Numbers: computed in `station-010-sensitivity.js` from the formula named in the station.

### 11. رقم الضوضاء: المرحلة الأولى هي اللي بتحكم — Noise figure: the first stage rules
- Reference: Friis noise formula for cascaded stages — https://en.wikipedia.org/wiki/Noise_figure
- Numbers: computed in `station-011-nf.js` from the formula named in the station.

### 12. سعة شانون: الحد الأعلى اللي مفيش وصلة تعدّيه — Shannon capacity: the ceiling no link can pass
- Reference: Shannon–Hartley theorem — C = B·log2(1 + S/N) — https://en.wikipedia.org/wiki/Shannon%E2%80%93Hartley_theorem
- Numbers: computed in `station-012-shannon.js` from the formula named in the station.

### 13. الفجوة بين شانون والأنظمة الحقيقية — The gap between Shannon and real systems
- Reference: M-QAM BER approximation · Shannon spectral efficiency — https://en.wikipedia.org/wiki/Quadrature_amplitude_modulation
- Numbers: computed in `station-013-gap.js` from the formula named in the station.

### 14. تضمين السعة AM: حامل وحزبان جانبيان — Amplitude modulation: a carrier and two sidebands
- Reference: Amplitude modulation — power Pt = Pc(1 + m²/2) — https://en.wikipedia.org/wiki/Amplitude_modulation
- Numbers: computed in `station-014-am.js` from the formula named in the station.

### 15. تضمين التردد وقاعدة كارسون: عرض النطاق ثمن النقاء — FM and Carson’s rule: bandwidth is the price of quiet
- Reference: Carson’s bandwidth rule — B ≈ 2(Δf + fm) — https://en.wikipedia.org/wiki/Carson%27s_rule
- Numbers: computed in `station-015-fm.js` from the formula named in the station.

### 16. ASK/OOK: أبسط تضمين رقمي — يوجد أو لا يوجد — ASK/OOK: the simplest digital modulation, on or off
- Reference: On–off keying — main-lobe bandwidth ≈ 2·Rb — https://en.wikipedia.org/wiki/On%E2%80%93off_keying
- Numbers: computed in `station-016-ask.js` from the formula named in the station.

### 17. FSK: بت واحد يعني ترددًا واحدًا — FSK: one bit, one frequency
- Reference: Frequency-shift keying — h = 2Δf/Rb, orthogonal at h = 0.5 — https://en.wikipedia.org/wiki/Frequency-shift_keying
- Numbers: computed in `station-017-fsk.js` from the formula named in the station.

### 18. BPSK وQPSK: الطور بيحمل البتات — BPSK and QPSK: phase carries the bits
- Reference: PSK — BER = Q(√(2Eb/N0)) — https://en.wikipedia.org/wiki/Phase-shift_keying
- Numbers: computed in `station-018-psk.js` from the formula named in the station.

### 19. QAM: 16 و64 و256 نقطة — بتات أكتر ومسافة أقل — QAM: 16, 64 and 256 points — more bits, less distance
- Reference: M-QAM — BER approximation for square constellations — https://en.wikipedia.org/wiki/Quadrature_amplitude_modulation
- Numbers: computed in `station-019-qam.js` from the formula named in the station.

### 20. EVM: جودة التضمين برقم واحد — EVM: modulation quality in one number
- Reference: Error vector magnitude — EVM = 100·√(1/SNR) %; 3GPP limits — https://en.wikipedia.org/wiki/Error_vector_magnitude
- Numbers: computed in `station-020-evm.js` from the formula named in the station.

### 21. مخطط العين: هل الرموز بتتشابك؟ — The eye diagram: are the symbols colliding?
- Reference: Raised-cosine filter — zero ISI at symbol centres — https://en.wikipedia.org/wiki/Raised-cosine_filter
- Numbers: computed in `station-021-eye.js` from the formula named in the station.

### 22. نايكويست: كم رمز يستحمل عرض النطاق؟ — Nyquist: how many symbols fit in a bandwidth?
- Reference: Nyquist ISI criterion — 2 symbols per hertz — https://en.wikipedia.org/wiki/Nyquist_ISI_criterion
- Numbers: computed in `station-022-nyquist.js` from the formula named in the station.

### 23. OFDM: حوامل متعامدة تشارك نفس النطاق — OFDM: orthogonal subcarriers sharing one band
- Reference: OFDM — subcarrier spacing Δf = 1/Tu, orthogonality — https://en.wikipedia.org/wiki/Orthogonal_frequency-division_multiplexing
- Numbers: computed in `station-023-ofdm.js` from the formula named in the station.

### 24. البادئة الدورية: تأمين ضد الامتداد بثمن من السرعة — The cyclic prefix: insurance against delay, paid in speed
- Reference: LTE cyclic prefix — normal 4.7 µs, extended 16.7 µs — https://en.wikipedia.org/wiki/Cyclic_prefix
- Numbers: computed in `station-024-cp.js` from the formula named in the station.

### 25. DSSS: بتبدّد الإشارة عشان تستخبى فيها — DSSS: spread the signal to hide inside the noise
- Reference: Direct-sequence spread spectrum — processing gain — https://en.wikipedia.org/wiki/Direct-sequence_spread_spectrum
- Numbers: computed in `station-025-dsss.js` from the formula named in the station.

### 26. FHSS: القفز أسرع من التشويش — FHSS: hop faster than the jammer
- Reference: Frequency-hopping spread spectrum — Bluetooth 1600 hops/s — https://en.wikipedia.org/wiki/Frequency-hopping_spread_spectrum
- Numbers: computed in `station-026-fhss.js` from the formula named in the station.

### 27. مكتسب الهوائي: الطبق بيحوّل المساحة لمكتسب — Antenna gain: a dish turns area into gain
- Reference: Parabolic antenna gain — G = η(πD/λ)² — https://en.wikipedia.org/wiki/Parabolic_antenna
- Numbers: computed in `station-027-gain.js` from the formula named in the station.

### 28. عرض الحزمة: الطبق بيشاور على قد إيه؟ — Beamwidth: how narrow is the dish pointing?
- Reference: Parabolic antenna — 3 dB beamwidth ≈ 70λ/D — https://en.wikipedia.org/wiki/Parabolic_antenna
- Numbers: computed in `station-028-beamwidth.js` from the formula named in the station.

### 29. مصفوفة الهوائيات: حزمة بتتوجّه بالحساب — Antenna array: a beam steered by arithmetic
- Reference: Phased array — array factor and beam steering — https://en.wikipedia.org/wiki/Phased_array
- Numbers: computed in `station-029-array.js` from the formula named in the station.

### 30. نمط ثنائي القطب: شكل الإشعاع بيتغيّر بطول السلك — Dipole pattern: the wire length reshapes the radiation
- Reference: Dipole antenna — pattern and 2.15 dBi directivity — https://en.wikipedia.org/wiki/Dipole_antenna
- Numbers: computed in `station-030-dipole.js` from the formula named in the station.

### 31. الاستقطاب: 3 dB بتتوه مجانًا لو مش متوافق — Polarization: 3 dB lost for free when mismatched
- Reference: Polarization mismatch — 20log10(cos θ) — https://en.wikipedia.org/wiki/Polarization_(waves)
- Numbers: computed in `station-031-polarization.js` from the formula named in the station.

### 32. منطقة فرينل: المسار مش خط رفيع — The Fresnel zone: the path is not a thin line
- Reference: Fresnel zone clearance — r₁ = 17.32√(d₁d₂/(f·d)) — https://en.wikipedia.org/wiki/Fresnel_zone
- Numbers: computed in `station-032-fresnel.js` from the formula named in the station.

### 33. الانحراف الحاد: العائق بياكل من الإشارة — Knife-edge diffraction: the obstacle takes its cut
- Reference: ITU-R P.526 — diffraction over a single knife edge — https://en.wikipedia.org/wiki/Knife-edge_effect
- Numbers: computed in `station-033-knife.js` from the formula named in the station.

### 34. تلاشي رايلي: ليه الإشارة بتختفي فجأة — Rayleigh fading: why the signal vanishes
- Reference: Rayleigh fading — CDF 1 − exp(−r²/2σ²) — https://en.wikipedia.org/wiki/Rayleigh_fading
- Numbers: computed in `station-034-rayleigh.js` from the formula named in the station.

### 35. دوبلر: الحركة بتغيّر التردد — Doppler: motion shifts the frequency
- Reference: Doppler shift — fd = v·f·cosθ/c — https://en.wikipedia.org/wiki/Doppler_effect
- Numbers: computed in `station-035-doppler.js` from the formula named in the station.

### 36. الامتداد الزمني: القناة بتمطط الرمز — Delay spread: the channel smears the symbol
- Reference: Coherence bandwidth — Bc ≈ 1/(5στ) — https://en.wikipedia.org/wiki/Coherence_bandwidth
- Numbers: computed in `station-036-delay.js` from the formula named in the station.

### 37. قنوات الواي فاي: ليه 1 و6 و11 بس — Wi-Fi channels: why only 1, 6 and 11
- Reference: IEEE 802.11 channel allocation — 2.4 GHz plan — https://en.wikipedia.org/wiki/List_of_WLAN_channels
- Numbers: computed in `station-037-wifich.js` from the formula named in the station.

### 38. معدلات الواي فاي: من 6.5 لـ 3467 ميجابت — Wi-Fi rates: from 6.5 to 3,467 Mbit/s
- Reference: IEEE 802.11ac MCS table — 20 MHz, one spatial stream — https://en.wikipedia.org/wiki/IEEE_802.11ac
- Numbers: computed in `station-038-mcs.js` from the formula named in the station.

### 39. خمسة أجيال: من 2.4 كيلوبت لـ 20 جيجابت — Five generations: 2.4 kbit/s to 20 Gbit/s
- Reference: Cellular generations — peak rates and latency — https://en.wikipedia.org/wiki/Cellular_network
- Numbers: computed in `station-039-gens.js` from the formula named in the station.

### 40. نصف قطر الخلية: المسافة اللي الميزانية تسمح بيها — Cell radius: how far the budget reaches
- Reference: Maximum allowable path loss and cell radius — https://en.wikipedia.org/wiki/Link_budget
- Numbers: computed in `station-040-cellradius.js` from the formula named in the station.

### 41. إعادة استخدام الترددات: سعة مقابل تداخل — Frequency reuse: capacity against interference
- Reference: Cellular frequency reuse — S/I = (√3N)^k / i₀ — https://en.wikipedia.org/wiki/Frequency_reuse
- Numbers: computed in `station-041-reuse.js` from the formula named in the station.

### 42. التسليم: إمتى تسيب الخلية وتنتقل؟ — Handover: when to leave a cell
- Reference: LTE handover — A3 event, hysteresis and time-to-trigger — https://en.wikipedia.org/wiki/Handover
- Numbers: computed in `station-042-handover.js` from the formula named in the station.

### 43. BLE: المعدل والزمن الكامن على ميزان واحد — BLE: throughput and latency on one scale
- Reference: Bluetooth Low Energy — connection interval and throughput — https://en.wikipedia.org/wiki/Bluetooth_Low_Energy
- Numbers: computed in `station-043-ble.js` from the formula named in the station.

### 44. LoRa: كل زيادة في المدى بتكلّف سرعة — LoRa: every extra kilometre is paid in speed
- Reference: LoRa — spreading factor, symbol time and data rate — https://en.wikipedia.org/wiki/LoRa
- Numbers: computed in `station-044-lora.js` from the formula named in the station.

### 45. NFC: مدى بالسنتيمتر لأن المجال بيضعف بسرعة — NFC: centimetres of range because the field dies fast
- Reference: ISO/IEC 14443 · NFC 13.56 MHz inductive coupling — https://en.wikipedia.org/wiki/Near-field_communication
- Numbers: computed in `station-045-nfc.js` from the formula named in the station.

### 46. الطي: إشارة عالية بتظهر كأنها منخفضة — Aliasing: a high frequency that pretends to be low
- Reference: Nyquist–Shannon sampling theorem · aliasing — https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem
- Numbers: computed in `station-046-sampling.js` from the formula named in the station.

### 47. محوّل ADC: كل بت إضافي = 6 dB — The ADC: every extra bit buys 6 dB
- Reference: ADC signal-to-noise ratio — SNR = 6.02N + 1.76 dB — https://en.wikipedia.org/wiki/Signal-to-noise_ratio
- Numbers: computed in `station-047-adc.js` from the formula named in the station.

### 48. التداخل: إشارة قوية جوه النطاق بتخنق الضعيفة — Interference: a strong signal in band strangles a weak one
- Reference: Co-channel and adjacent-channel interference · C/I, SINR — https://en.wikipedia.org/wiki/Co-channel_interference
- Numbers: computed in `station-048-interference.js` from the formula named in the station.

### 49. معادلة الرادار: القدرة بترجع بقوة رابعة — The radar equation: power returns as the fourth power
- Reference: Radar equation — Rmax ∝ (Pt G² λ² σ / Pmin)^¼ — https://en.wikipedia.org/wiki/Radar_equation
- Numbers: computed in `station-049-radar.js` from the formula named in the station.

### 50. المجال القريب والبعيد: الهوائي مش بيشع من أول سنتيمتر — Near and far field: an antenna does not radiate from the first centimetre
- Reference: Near and far field — Fraunhofer distance 2D²/λ — https://en.wikipedia.org/wiki/Near_and_far_field
- Numbers: computed in `station-050-nearfield.js` from the formula named in the station.

### 51. فئات المدارات: من 400 كم للثابت — Orbit classes: from 400 km to geostationary
- Reference: Orbital regimes — LEO/MEO/GEO/HEO altitudes and periods — https://en.wikipedia.org/wiki/Orbit
- Numbers: computed in `station-051-orbits.js` from the formula named in the station.

### 52. كبلر: الدورة بتتحدد بنصف المحور الكبير — Kepler: the period follows the semi-major axis
- Reference: Kepler’s third law — T² = 4π²a³/μ, μ = 398,600 km³/s² — https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion
- Numbers: computed in `station-052-kepler.js` from the formula named in the station.

### 53. السرعة المدارية: 7.7 كم/ث في LEO و3.07 في GEO — Orbital velocity: 7.7 km/s in LEO, 3.07 in GEO
- Reference: Orbital speed — v = √(μ/r) — https://en.wikipedia.org/wiki/Orbital_speed
- Numbers: computed in `station-053-velocity.js` from the formula named in the station.

### 54. الإفلات: جذر 2 يفصلك عن الفضاء — Escape: a factor of √2 from orbit to infinity
- Reference: Escape velocity — vesc = √(2μ/r) — https://en.wikipedia.org/wiki/Escape_velocity
- Numbers: computed in `station-054-escape.js` from the formula named in the station.

### 55. اختر الدورة… والارتفاع بيتحدد — Pick a period… and the altitude is decided
- Reference: Orbital period ↔ semi-major axis (Kepler III) — https://en.wikipedia.org/wiki/Orbital_period
- Numbers: computed in `station-055-altperiod.js` from the formula named in the station.

### 56. المدار الثابت: رقم واحد بيحكم صناعة كاملة — Geostationary: one number that rules an industry
- Reference: Geostationary orbit — altitude 35,786 km, sidereal day — https://en.wikipedia.org/wiki/Geostationary_orbit
- Numbers: computed in `station-056-geo.js` from the formula named in the station.

### 57. الميل المداري: شكل المسار على الأرض — Inclination: the shape of the ground track
- Reference: Ground track and orbital inclination — https://en.wikipedia.org/wiki/Ground_track
- Numbers: computed in `station-057-groundtrack.js` from the formula named in the station.

### 58. المدار البيضاوي: الحضيض والأوج — The elliptical orbit: perigee and apogee
- Reference: Orbital eccentricity — perigee a(1−e), apogee a(1+e) — https://en.wikipedia.org/wiki/Orbital_eccentricity
- Numbers: computed in `station-058-eccentricity.js` from the formula named in the station.

### 59. vis-viva: السرعة في أي نقطة من المدار — Vis-viva: speed anywhere on the orbit
- Reference: Vis-viva equation — v² = μ(2/r − 1/a) — https://en.wikipedia.org/wiki/Vis-viva_equation
- Numbers: computed in `station-059-visviva.js` from the formula named in the station.

### 60. عدد اللفات في اليوم: إعادة الزيارة — Revolutions per day: revisit
- Reference: Mean motion and revisit — n = 360/T — https://en.wikipedia.org/wiki/Mean_motion
- Numbers: computed in `station-060-meanmotion.js` from the formula named in the station.

### 61. زوايا النظر: فين أرفع الطبق؟ — Look angles: where do I point the dish?
- Reference: Satellite look angles — elevation and azimuth — https://en.wikipedia.org/wiki/Satellite_ground_station
- Numbers: computed in `station-061-lookangles.js` from the formula named in the station.

### 62. مدة المرور: دقائق معدودة لكل فرصة — Pass duration: a few minutes per chance
- Reference: Satellite pass geometry — central angle and contact time — https://en.wikipedia.org/wiki/Satellite_pass
- Numbers: computed in `station-062-pass.js` from the formula named in the station.

### 63. المسافة المائلة: الأفق أبعد من فوق الرأس — Slant range: the horizon is farther than the zenith
- Reference: Slant range from elevation angle — https://en.wikipedia.org/wiki/Slant_range
- Numbers: computed in `station-063-slant.js` from the formula named in the station.

### 64. بصمة التغطية: قد إيه من الأرض شايف القمر — Footprint: how much of the Earth one satellite sees
- Reference: Satellite footprint — central angle to minimum elevation — https://en.wikipedia.org/wiki/Satellite_footprint
- Numbers: computed in `station-064-footprint.js` from the formula named in the station.

### 65. كم قمر يحتاج العالم؟ — How many satellites does the world need?
- Reference: Satellite constellation sizing from footprint area — https://en.wikipedia.org/wiki/Satellite_constellation
- Numbers: computed in `station-065-constellation.js` from the formula named in the station.

### 66. فقد المسار من الأرض للقمر — Path loss from ground to satellite
- Reference: Free-space loss at geostationary distance — https://en.wikipedia.org/wiki/Free-space_path_loss
- Numbers: computed in `station-066-satfspl.js` from the formula named in the station.

### 67. نطاقات الأقمار: من L للملاحة لـ Ka للإنترنت — Satellite bands: L for navigation, Ka for internet
- Reference: ITU frequency bands for satellite services (L/S/C/X/Ku/Ka) — https://en.wikipedia.org/wiki/Satellite_frequency_bands
- Numbers: computed in `station-067-bands.js` from the formula named in the station.

### 68. المطر: عدو النطاقات العالية — Rain: the enemy of high bands
- Reference: ITU-R P.838 specific rain attenuation γ = k·R^α — https://en.wikipedia.org/wiki/Rain_fade
- Numbers: computed in `station-068-rain.js` from the formula named in the station.

### 69. الغلاف الجوي: نافذتان مفتوحتان فقط — The atmosphere: only a couple of open windows
- Reference: Atmospheric absorption — oxygen 60 GHz, water vapour 22 GHz — https://en.wikipedia.org/wiki/Atmospheric_absorption
- Numbers: computed in `station-069-atmosphere.js` from the formula named in the station.

### 70. ميزانية الوصلة الفضائية: EIRP وG/T — Satellite link budget: EIRP and G/T
- Reference: Satellite link budget — C/N0 = EIRP + G/T − FSPL + 228.6 — https://en.wikipedia.org/wiki/Satellite_link_budget
- Numbers: computed in `station-070-satbudget.js` from the formula named in the station.

### 71. من C/N0 لمعدل الخطأ: الرقم الأخير — From C/N0 to error rate: the final number
- Reference: Eb/N0 and BER — QPSK BER = Q(√(2Eb/N0)) — https://en.wikipedia.org/wiki/Eb/N0
- Numbers: computed in `station-071-ebn0.js` from the formula named in the station.

### 72. G/T: مقياس جودة المحطة — G/T: the figure of merit for a station
- Reference: G/T figure of merit — gain over system noise temperature — https://en.wikipedia.org/wiki/G/T_ratio
- Numbers: computed in `station-072-gt.js` from the formula named in the station.

### 73. التشبع والرجوع: قدرة مقابل تداخل — Saturation and back-off: power against intermodulation
- Reference: TWTA back-off and intermodulation in satellite transponders — https://en.wikipedia.org/wiki/Traveling-wave_tube
- Numbers: computed in `station-073-backoff.js` from the formula named in the station.

### 74. الحزم الموضعية: نفس التردد مكرر عشرات المرات — Spot beams: the same frequency reused dozens of times
- Reference: Spot beam frequency reuse in high-throughput satellites — https://en.wikipedia.org/wiki/High-throughput_satellite
- Numbers: computed in `station-074-spotbeams.js` from the formula named in the station.

### 75. شفاف ولا معالج؟ تراكم الضوضاء — Bent-pipe or regenerative? Noise accumulation
- Reference: Transparent vs regenerative satellite payloads — https://en.wikipedia.org/wiki/Communications_satellite
- Numbers: computed in `station-075-regen.js` from the formula named in the station.

### 76. DVB-S2: 28 تركيبة تضمين وترميز — DVB-S2: twenty-eight modulation and coding sets
- Reference: DVB-S2 MODCOD table — spectral efficiency vs Es/N0 — https://en.wikipedia.org/wiki/DVB-S2
- Numbers: computed in `station-076-modcod.js` from the formula named in the station.

### 77. VSAT وTDMA: كفاءة الإطار — VSAT and TDMA: frame efficiency
- Reference: TDMA frame efficiency and guard time — https://en.wikipedia.org/wiki/Time-division_multiple_access
- Numbers: computed in `station-077-vsat.js` from the formula named in the station.

### 78. دوبلر في LEO: عشرات الكيلوهرتز في المرور — LEO Doppler: tens of kilohertz in one pass
- Reference: Doppler shift in LEO satellite passes — https://en.wikipedia.org/wiki/Doppler_effect
- Numbers: computed in `station-078-leodoppler.js` from the formula named in the station.

### 79. إعادة الزيارة: كل قد إيه تشوف القمر — Revisit: how often the satellite comes back
- Reference: Constellation revisit time — https://en.wikipedia.org/wiki/Satellite_constellation
- Numbers: computed in `station-079-revisit.js` from the formula named in the station.

### 80. التأخير: 240 مللي ثانية من الفضاء — Delay: 240 ms from space
- Reference: Speed of light propagation delay to GEO and LEO — https://en.wikipedia.org/wiki/Geostationary_orbit
- Numbers: computed in `station-080-delay.js` from the formula named in the station.

### 81. TCP والتأخير: النافذة بتحدد السرعة — TCP and delay: the window caps the speed
- Reference: TCP throughput limited by window over RTT — https://en.wikipedia.org/wiki/Bandwidth-delay_product
- Numbers: computed in `station-081-tcp.js` from the formula named in the station.

### 82. GPS: المسافة من الزمن، والموقع من التقاطع — GPS: range from time, position from intersection
- Reference: GNSS pseudorange — one nanosecond is 30 cm — https://en.wikipedia.org/wiki/Global_Positioning_System
- Numbers: computed in `station-082-gnss.js` from the formula named in the station.

### 83. DOP: الهندسة بتضخّم الخطأ — DOP: geometry amplifies error
- Reference: Dilution of precision — https://en.wikipedia.org/wiki/Dilution_of_precision_(navigation)
- Numbers: computed in `station-083-dop.js` from the formula named in the station.

### 84. GPS بيصحح أينشتاين كل يوم — GPS corrects Einstein every day
- Reference: Relativistic effects in GPS — 38 µs per day — https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System
- Numbers: computed in `station-084-relativity.js` from the formula named in the station.

### 85. الأيونوسفير: تأخير بيعتمد على التردد — The ionosphere: a delay that depends on frequency
- Reference: Ionospheric delay — proportional to 1/f² — https://en.wikipedia.org/wiki/Ionosphere
- Numbers: computed in `station-085-ionosphere.js` from the formula named in the station.

### 86. زاوية الارتفاع: ليه المرور المنخفض أسوأ — Elevation: why a low pass is worse
- Reference: Elevation-dependent path loss and air mass — https://en.wikipedia.org/wiki/Satellite_ground_station
- Numbers: computed in `station-086-elevloss.js` from the formula named in the station.

### 87. كم دقيقة اتصال في اليوم؟ — How many minutes of contact per day?
- Reference: Ground station contact time and passes per day — https://en.wikipedia.org/wiki/Ground_station
- Numbers: computed in `station-087-passes.js` from the formula named in the station.

### 88. التلمتري: الهامش بيقرب من الصفر عند الأفق — Telemetry: the margin approaches zero at the horizon
- Reference: Telemetry link margin over elevation — https://en.wikipedia.org/wiki/Telemetry
- Numbers: computed in `station-088-telemetry.js` from the formula named in the station.

### 89. تثبيت الموقع: وقود كل سنة — Station keeping: fuel every year
- Reference: Geostationary station keeping — annual delta-v — https://en.wikipedia.org/wiki/Orbital_station-keeping
- Numbers: computed in `station-089-stationkeeping.js` from the formula named in the station.

### 90. معادلة الصاروخ: الكتلة بتنمو أُسّيًا — The rocket equation: mass grows exponentially
- Reference: Tsiolkovsky rocket equation — https://en.wikipedia.org/wiki/Tsiolkovsky_rocket_equation
- Numbers: computed in `station-090-rocket.js` from the formula named in the station.

### 91. الروابط بين الأقمار: شبكة في السماء — Inter-satellite links: a network in the sky
- Reference: Inter-satellite links in LEO constellations — https://en.wikipedia.org/wiki/Inter-satellite_link
- Numbers: computed in `station-091-isl.js` from the formula named in the station.

### 92. هندسة الأسطول: مستويات وميل وتباعد — Constellation geometry: planes, inclination, spacing
- Reference: Walker constellation geometry — https://en.wikipedia.org/wiki/Satellite_constellation
- Numbers: computed in `station-092-shell.js` from the formula named in the station.

### 93. طاقة القمر: شمس وظل — Satellite power: sun and shadow
- Reference: Satellite solar array sizing and eclipse battery — https://en.wikipedia.org/wiki/Solar_panels_on_spacecraft
- Numbers: computed in `station-093-power.js` from the formula named in the station.

### 94. التوازن الحراري: القمر بيسخن ويبرد — Thermal balance: the satellite heats and cools
- Reference: Stefan–Boltzmann law and spacecraft thermal balance — https://en.wikipedia.org/wiki/Thermal_control_(spacecraft)
- Numbers: computed in `station-094-thermal.js` from the formula named in the station.

### 95. الحطام المداري: كثافة متزايدة — Orbital debris: a thickening shell
- Reference: ESA Space Environment Report — debris population — https://en.wikipedia.org/wiki/Space_debris
- Numbers: computed in `station-095-debris.js` from the formula named in the station.

### 96. انقطاع الشمس: دقائق حول الاعتدالين — Sun outage: minutes around the equinoxes
- Reference: Sun outage — solar conjunction at the equinoxes — https://en.wikipedia.org/wiki/Sun_outage
- Numbers: computed in `station-096-sunoutage.js` from the formula named in the station.

### 97. مواقع المدار الثابت: أرض محدودة — Geostationary slots: a finite ring
- Reference: ITU geostationary orbital slot coordination — https://en.wikipedia.org/wiki/Geostationary_orbit
- Numbers: computed in `station-097-itu.js` from the formula named in the station.

### 98. إشارة GPS ضعيفة جدًا — GPS signals are extremely weak
- Reference: GNSS signal levels and interference — https://en.wikipedia.org/wiki/GNSS_augmentation
- Numbers: computed in `station-098-rnss.js` from the formula named in the station.

### 99. سعة الإنترنت الفضائي لكل مستخدم — Satellite internet capacity per user
- Reference: High-throughput satellite capacity per beam — https://en.wikipedia.org/wiki/High-throughput_satellite
- Numbers: computed in `station-099-capacity.js` from the formula named in the station.

### 100. ورقة الأرقام: ما يقوله المدرب في دقيقة — The numbers sheet: what a trainer quotes in a minute
- Reference: Summary of standard constants used across the lab — https://en.wikipedia.org/wiki/Physical_constant
- Numbers: computed in `station-100-cheatsheet.js` from the formula named in the station.

