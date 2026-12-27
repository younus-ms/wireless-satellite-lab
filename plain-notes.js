// «شرح مبسط» لكل محطة: نص وصفي إضافي (عربي وإنجليزي) مفتاحه رقم المحطة.
// المحرّك (core.js → plainHTML) هو اللي بيرسمه في قسم مقفول أسفل المحطة.
// القاعدة: نصوص فقط. ما بيغيّرش أي رقم محسوب ولا معادلة ولا رسم ولا خلاصة،
// وكل محطة تشرح مصطلحاتها بنفسها وتقول بصراحة لو النموذج فيها تعليمي مبسّط.
LAB.plain = {
 "1": {
  "ar": [
   "المحطة دي بتوريك إن موجة الراديو في الحقيقة اهتزاز في الكهرباء والمغناطيسية بيسافر في الهوا بسرعة الضوء، واللي بيفرّق موجة عن موجة هو عدد الاهتزازات في الثانية، وده اللي بنسميه التردد، ووحدته الهيرتز: اهتزازة واحدة كل ثانية. من التردد بنطلع حاجتين: الطول الموجي، وهو المسافة بين قمة الموجة والقمة اللي بعدها، وطاقة الفوتون، والفوتون هو أصغر شحنة طاقة في الموجة، زي ما المية مكوّنة من قطرات.",
   "تخيّل حبل غسيل مربوط من طرفه وإنت بتهزّه بإيدك. لو هزّيته ببطء هتعمل قمم متباعدة، ولو هزّيته بسرعة القمم هتقرّب من بعض. نفس الحبل ونفس الحركة، الفرق بس في سرعة الهز. وكل هزة بتحمل شوية طاقة من إيدك، وكل ما تهزّ أسرع كل ما الهزة تبقى أحدّ وأقدر على إنها تعمل شغل.",
   "الأرقام اللي على الشاشة محسوبة من معادلتين. الأولى: الطول الموجي = سرعة الضوء ÷ التردد. على 100 ميجاهرتز، ودي محطة FM عادية، الشاشة بتقسم 300 ألف كم/ثانية على 100 مليون اهتزازة في الثانية، فيطلع 3 متر تقريبًا، يعني طول أوضة صغيرة. وعلى 2.4 جيجاهرتز، ودي شبكة الواي فاي بتاعة البيت، يطلع 12.5 سنتيمتر. المعادلة التانية: طاقة الفوتون = ثابت بلانك × التردد، وثابت بلانك 4.14 في 10 أس سالب 15 إلكترون فولت لكل هرتز، فبتطلع 413 نانو إلكترون فولت عند 100 ميجاهرتز. والبطاقة التالتة بتحسب عدد الموجات في المتر الواحد، وهو مقلوب الطول الموجي.",
   "الفكرة دي بتفسّر ليه الراديو والموبايل والواي فاي كل واحد محتاج هوائي بحجم مختلف، وليه الأشعة فوق البنفسجية مؤذية والموجات الراديوية مش كده: مش لأن الراديو أضعف، لكن لأن الفوتون الواحد فيه طاقة صغيرة مش كفاية إنه يكسر جزيء في جسم الإنسان."
  ],
  "en": [
   "This station shows that a radio wave is simply a ripple of electricity and magnetism travelling through the air at the speed of light. What separates one wave from another is how many times it wobbles each second, which is what we call the frequency, measured in hertz: one wobble per second. Two useful quantities come out of the frequency: the wavelength, the distance between one peak and the next, and the photon energy, where a photon is the smallest packet of energy the wave carries, the way water is made of drops.",
   "Picture a long rope tied at one end that you shake with your hand. Shake it slowly and the peaks sit far apart; shake it fast and the peaks crowd together. Same rope, same movement, only the speed of your hand changed. Each shake also carries a little energy from your arm, and the faster you shake the sharper and more forceful each shake becomes.",
   "The numbers on screen come from two equations. The first is wavelength = speed of light divided by frequency. At 100 MHz, an ordinary FM broadcast, the screen divides 300,000 km/s by 100 million wobbles per second and gets about 3 metres, roughly the length of a small room. At 2.4 GHz, the Wi-Fi in a home, it gets 12.5 centimetres. The second is photon energy = Planck constant times frequency, where Planck constant is 4.14 times 10 to the minus 15 electron-volts per hertz, which gives 413 nano electron-volts at 100 MHz. The third tile counts how many waves fit into one metre, the reciprocal of the wavelength.",
   "This is why a radio set, a phone and a Wi-Fi router each need a different antenna size, and why ultraviolet light harms tissue while radio does not: not because radio is weaker, but because a single radio photon carries too little energy to break a molecule in the body."
  ]
 },
 "2": {
  "ar": [
   "الهوائي سلك معدني التيار الكهربائي بيجري فيه رايح جاي. التيار ده بيرنّ، يعني بيقوى ويضعف بشكل منتظم، لما يكون طول السلك قريب من نص الطول الموجي، وده اللي بنسميه رنين. في لحظة الرنين الإلكترونات بتتحرك في تناغم مع الموجة اللي واصلة، فالهوائي بيسحب من الموجة أكتر ما بيسحب وهو مش متناغم معاها.",
   "فكّر في ألواح الزايلوفون: كل لوح له طول معين، ولما تضربه بيطلع نغمة واحدة ثابتة، ولو قصّرت اللوح النغمة بتعلى. الهوائي نفس الحكاية بالمقلوب: طوله هو اللي بيحدد التردد اللي بيرن عنده، ومش بيرد على غيره بكفاءة.",
   "الشاشة بتحسب الطول الموجي من c ÷ التردد، وبعدين تقسمه على 2 للهوائي نص الموجة، وعلى 4 للربع موجة. عند 100 ميجاهرتز الطول الموجي 2.998 متر، فالهوائي 1.499 متر، والربع موجة 749 ملليمتر. وعشان تقرأ الأرقام دي بحجمها الحقيقي، الرسم بيحط جنب الهوائي شخص طوله 1.7 متر بنفس مقياس الرسم، فتشوف بعينك إن هوائي FM أطول من الشخص، وإن هوائي 2.4 جيجاهرتز أصغر من كف الإيد.",
   "ده اللي بيفسّر ليه برج البث فيه هوائيات بأمتار، وليه الموبايل بيشيل هوائيات في حجم الظفر، وليه شبكات 5G السريعة محتاجة أبراج قريبة من الشارع: كل ما تعلّي التردد، الهوائي يصغر والمسافة اللي الموجة بتوصلها تقصر."
  ],
  "en": [
   "An antenna is a metal wire with an alternating current running back and forth in it. That current resonates, meaning it grows and fades in a regular rhythm, when the wire length is close to half a wavelength, and that condition is called resonance. At resonance the electrons move in step with the arriving wave, so the antenna captures far more of the wave than it would when it is off tune.",
   "Think of the bars of a xylophone: each bar has one length, and striking it gives one fixed note, and shortening the bar raises the note. An antenna works the same way in reverse: its length fixes the frequency it resonates at, and it answers other frequencies poorly.",
   "The screen divides the speed of light by the frequency to get the wavelength, then halves it for a half-wave dipole and quarters it for a quarter-wave. At 100 MHz the wavelength is 2.998 m, so the dipole is 1.499 m and the quarter wave 749 mm. To make those sizes readable, the drawing places a 1.7 m person beside the antenna at the same scale, so you can see that an FM antenna is taller than a person while a 2.4 GHz one is smaller than a palm.",
   "This explains why a broadcast tower carries antennas measured in metres, why a phone hides antennas the size of a fingernail, and why fast 5G networks need masts close to the street: raise the frequency and the antenna shrinks while the distance the wave covers shortens."
  ]
 },
 "3": {
  "ar": [
   "القدرة الكهربية بتتغير في الواقع على مدى ضخم: من جزء من تريليون من الوات في مستقبل حساس، لمئات الوات في برج إرسال. لو كتبنا الأرقام دي بالوات العادي هنضيع في أصفار كتير، فالمهندسين بيقيسوا بالنسبة، وده اللي بنسميه الديسيبل: لوغاريتم للنسبة بين قدرتين. والdBm هو نفس الفكرة بس بالنسبة لملي وات واحدة ثابتة، يعني 0 dBm معناها ملي وات واحدة بالظبط.",
   "اللوغاريتم هنا شبه مقياس ريختر للزلازل: الزلزال اللي بدرجة 6 أقوى عشر مرات من اللي بدرجة 5، مش ضعفين، والدرجة الواحدة في المقياس معناها عشرة أضعاف. الديسيبل نفس المنطق، بس بدل الدرجات فيه 3 dB معناها الضعف و10 dB معناها عشرة أضعاف.",
   "الشاشة بتحسب dBm = 10 × لوغاريتم القدرة بالملي وات. عند ملي وات واحدة بيطلع 0 dBm، وعند 100 ملي وات بيطلع 20 dBm، وعند 1000 ملي وات، يعني وات واحد، بيطلع 30 dBm. والبطاقة التالتة بتحسب الديسيبل وات، وده ببساطة dBm ناقص 30، عشان الوات أكبر من الملي وات بألف مرة، وألف في اللوغاريتم = 30. وعلى الطرف التاني من الشريط، سالب 100 dBm معناها 10 أس سالب 10 ملي وات، وده جزء من عشرة بليون من الوات.",
   "كل مواصفات في العالم مكتوبة بالديسيبل: قدرة الراوتر، حساسية الريسيفر، فقد الكابل، مكسب الهوائي. ولما تشوف إشارة الموبايل نزلت شريطين، اللي حصل فعليًا إن القدرة قلت بمقدار معين بالديسيبل، مش إنها بقت النص بالظبط."
  ],
  "en": [
   "Electric power in the real world spans an enormous range: from a trillionth of a watt at a sensitive receiver to hundreds of watts at a broadcast tower. Written in plain watts those numbers drown in zeros, so engineers measure ratios instead, and that ratio on a logarithmic scale is the decibel. The dBm is the same idea pinned to one fixed reference, a single milliwatt, so 0 dBm means exactly one milliwatt.",
   "A logarithm behaves like the Richter scale for earthquakes: a magnitude 6 quake releases about ten times the energy of a magnitude 5, not twice, so one step means ten times. The decibel follows the same logic, except that here 3 dB means double and 10 dB means ten times.",
   "The screen computes dBm as 10 times the logarithm of the power in milliwatts. One milliwatt gives 0 dBm, a hundred milliwatts gives 20 dBm, and a thousand milliwatts, one watt, gives 30 dBm. The third tile shows dBW, which is simply dBm minus 30, because a watt is a thousand milliwatts and a thousand inside a logarithm is 30. At the other end of the slider, minus 100 dBm means 10 to the minus 10 milliwatts, one ten-billionth of a watt.",
   "Almost every datasheet in the world is written in decibels: router output power, receiver sensitivity, cable loss, antenna gain. When your phone signal drops by two bars, the power has fallen by some number of decibels, not by exactly half."
  ]
 },
 "4": {
  "ar": [
   "إشارة الإرسال مش بتطلع من المكبّر على الهوائي على طول: بتعدّي على كابل بياكل جزء، ومكبّر بيضيف، ومقسّم بيوزّع القدرة على أكتر من مسار فبياخد جزء تاني، وأخيرًا الهوائي اللي بيركّز القدرة في اتجاه. المحطة دي بتحسب المحصلة، والرقم النهائي اسمه EIRP، يعني القدرة اللي كان لازم لمبة إرسال مكافئة تشعها في كل الاتجاهات عشان توصل لنفس القوة في اتجاه معين.",
   "الحساب هنا شبه محفظة فلوس في يوم سفر: بتبدأ بمبلغ، تدفع تذكرة، تقبض مكافأة، تدفع أكل، وفي الآخر بتعدّ الكل بالجمع والطرح. مفيش ضرب ولا قسمة، وده بالظبط اللي بيميّز الديسيبل: المكتسبات والفقد بتتجمع جمع عادي.",
   "الشاشة بتبدأ من قدرة المُرسِل، وعند القيم الافتراضية 20 dBm، وبعدين تخصم 3 dB للكابل، وتضيف 20 dB للمكبّر، وتخصم 7 dB للمقسّم، وتضيف 24 dB للهوائي، فيطلع 54 dBm. والبطاقة التانية بتحوّل الرقم ده لوات: 54 dBm يعني 54 ناقص 30 = 24 dBW، والـ24 dBW معناها 10 أس 2.4 وات، يعني حوالي 251 وات. والبطاقة التالتة بتحسب صافي المكتسب، وهو الفرق بين اللي دخل واللي خرج من غير قدرة المُرسِل نفسها، وبيطلع 34 dB.",
   "الفكرة دي مهمة لأن الجهة المنظّمة بتحدد القانون على EIRP مش على قدرة الجهاز: تقدر ترسل بـ20 dBm بهوائي عالي المكسب وتوصل لنفس مدى برج أكبر، بس القانون هيمنعك لو عدّيت الحد. والمكسب ده مش قدرة من الهوا، هو تركيز لنفس القدرة في اتجاه واحد على حساب الاتجاهات التانية."
  ],
  "en": [
   "A transmitted signal does not go straight from amplifier to antenna: it passes a cable that takes a share, an amplifier that adds, a splitter that divides the power between paths and so takes another share, and finally an antenna that concentrates what is left in one direction. This station adds all of that up, and the final figure is the EIRP, the power an equivalent bulb would have to radiate in every direction to be as strong in the chosen direction.",
   "The arithmetic works like a wallet on a travel day: you start with an amount, pay for a ticket, receive a bonus, pay for food, then add it all up. No multiplying or dividing, and that is exactly what decibels buy you: gains and losses simply add.",
   "The screen starts from the transmitter power, 20 dBm at the default settings, subtracts 3 dB for the cable, adds 20 dB for the amplifier, subtracts 7 dB for the splitter and adds 24 dB for the antenna, giving 54 dBm. The second tile converts that to watts: 54 dBm is 54 minus 30, so 24 dBW, and 24 dBW is 10 to the power 2.4 watts, about 251 W. The third tile shows the net gain, 34 dB, the change from input to output without counting the transmitter itself.",
   "This matters because regulators set the legal limit on EIRP, not on box output power. You can transmit 20 dBm into a high-gain antenna and reach as far as a bigger tower, and the law will stop you once you pass the limit. And that gain is not extra power from nowhere: it is the same power squeezed into one direction at the expense of the others."
  ]
 },
 "5": {
  "ar": [
   "لما الإشارة تسيب الهوائي، الطاقة بتتوزّع على سطح كرة بتكبر مع المسافة. نفس كمية الطاقة على مساحة أكبر معناها كثافة أقل، والمساحة بتزيد بمربع نصف القطر، فالقدرة اللي بتوصل للمستقبل بتقل بمربع المسافة. ومعاها بيزيد الفقد لأن الهوائي المستقبل بيبقى أصغر بالنسبة للطول الموجي، وده اللي بيخلّي الفقد يعتمد على التردد كمان. المحطة دي بتحسب الفقد الحر، يعني الفقد في الهوا الفاضي بدون مباني ولا مطر ولا أرض.",
   "تخيّل لمبة في نص أوضة مظلمة: قريب منها النور ساطع، وبعيد عنها خافت، مش لأن اللمبة بتتعب، لكن لأن نفس كمية النور بتتوزع على سطح كرة أكبر. ضاعف المسافة، النور على المتر المربع يبقى الربع. الإشارة اللاسلكية نفس الحكاية.",
   "المعادلة اللي على الشاشة هي فقد المسار الحر بالديسيبل: 32.45 + 20 لوغاريتم المسافة بالكيلومتر + 20 لوغاريتم التردد بالميجاهرتز. عند 10 كم و2.4 جيجاهرتز: 32.45 + 20 + 67.6، يطلع 120.1 dB، وده اللي مكتوب. والبطاقة التانية بتحسب الثمن الثابت لكل مضاعفة مسافة، وطلع 6 dB، لأن 20 لوغاريتم 2 = 6. والبطاقة التالتة بتحسب الفقد عند كيلومتر واحد بنفس التردد، فبيطلع 100.1 dB، يعني كل تعشير مسافة بيضيف 20 dB.",
   "الرقم ده هو أول سطر في أي ميزانية وصلة: بيقولك إن القمر الصناعي على 36 ألف كم بياخد منك حوالي 200 dB قبل ما تحسب أي حاجة تانية، وإن واي فاي البيت بيموت بعد عشرين متر لأن الجدران بتضيف فوق الفقد الحر. وعلشان كده الأطباق الكبيرة مش رفاهية، هي تعويض عن مسافة طويلة."
  ],
  "en": [
   "Once a signal leaves the antenna its energy spreads over the surface of a sphere that grows with distance. The same energy over a larger area means lower density, the area grows with the square of the radius, and so the power reaching the receiver falls with the square of the distance. The loss also grows with frequency, because the receiving antenna is small compared with the wavelength. This station computes the free-space loss: the loss in empty air, with no buildings, rain or ground.",
   "Picture a bulb in the middle of a dark room: bright close up, dim far away, not because the bulb tires but because the same light spreads over a larger sphere. Double the distance and the light per square metre becomes a quarter. A radio signal behaves the same way.",
   "The equation on screen is free-space path loss in decibels: 32.45 plus 20 log of the distance in kilometres plus 20 log of the frequency in megahertz. At 10 km and 2.4 GHz that is 32.45 plus 20 plus 67.6, giving 120.1 dB, which is what the tile shows. The second tile gives the fixed price of each doubling of distance, 6 dB, because 20 log 2 is 6. The third gives the loss at one kilometre on the same frequency, 100.1 dB, so every tenfold increase in distance adds 20 dB.",
   "This is the first line of any link budget: it tells you a satellite at 36,000 km costs you roughly 200 dB before anything else is counted, and it is why home Wi-Fi fades after twenty metres once the walls add their own loss on top. It is also why large dishes are not a luxury but compensation for distance."
  ]
 },
 "6": {
  "ar": [
   "في الشارع الإشارة مش بتنتشر في هوا فاضي: الأرض بتمتص جزء، والمباني بتعكس جزء وتمتص جزء، والشجر والمية بيشفطوا جزء. النتيجة إن القدرة بتقل بأُس أكبر من 2، والأُس ده بنسميه n، وبنقيسه بالتجربة مش بالحساب. المحطة دي بتستخدم معادلة تجريبية: الفقد = الفقد عند متر واحد + 10 × n × لوغاريتم المسافة.",
   "الحكاية شبه المشي في شارع فاضي مقابل سوق مزدحم: نفس المسافة بالمتر، لكن في السوق كل خطوة بتاخد وقت ومجهود أكتر لأن في حاجات في طريقك. المسافة واحدة، والمقاومة في الطريق هي اللي زادت.",
   "الشاشة بتحسب الفقد عند متر واحد من الطول الموجي: 20 لوغاريتم (4π ÷ الطول الموجي)، وده عند 2.4 جيجاهرتز بيطلع حوالي 40 dB. بعدين بتضيف 10 × n × لوغاريتم المسافة. عند 10 متر وn يساوي 3.5، الجزء التاني 10 × 3.5 × 1 = 35 dB، والمجموع 75.1 dB. والبطاقة التانية بتحسب نفس المسافة لو كانت في فضاء حر، يعني n = 2، فبتطلع 60.1 dB. والفرق بينهم 15 dB، يعني القدرة اللي بتوصل في المدينة أقل من الفضاء بحوالي 30 مرة.",
   "الرقم ده هو اللي بيحدد كام راوتر واي فاي تحتاج في مستشفى أو مستودع، وليه 5 جيجاهرتز بيقفل أسرع من 2.4 جيجاهرتز جوه المباني، وليه تقديرات مدى أجهزة إنترنت الأشياء بتطلع متفائلة على الورق ومخيّبة في المصنع."
  ],
  "en": [
   "In a street a signal does not travel through empty air: the ground absorbs some of it, buildings reflect some and absorb some, trees and water take another share. The result is that power falls with an exponent larger than 2. That exponent is called n, and it is measured in the field rather than derived. This station uses the empirical form: loss = loss at one metre + 10 times n times the logarithm of the distance.",
   "It is like walking down an empty street compared with a crowded market: the same distance in metres, but in the market every step costs more time and effort because things are in the way. The distance is identical; the resistance along the way is what changed.",
   "The screen first computes the loss at one metre from the wavelength, 20 log of 4 pi over the wavelength, about 40 dB at 2.4 GHz. It then adds 10 times n times log of the distance. At 10 metres with n equal to 3.5 that second part is 10 times 3.5 times 1, so 35 dB, and the total is 75.1 dB. The second tile repeats the same distance in free space, n equal to 2, giving 60.1 dB. The 15 dB gap between them means roughly thirty times less power arrives in the city than in the open.",
   "This is the number that decides how many access points a hospital or a warehouse needs, why 5 GHz dies sooner than 2.4 GHz indoors, and why range estimates for Internet-of-Things devices look generous on paper and disappointing on a factory floor."
  ]
 },
 "7": {
  "ar": [
   "الإشارة مش بتوصل للمستقبل من طريق واحد. في الفضاء المفتوح فيه مسار مباشر واحد بس، لكن على الأرض فيه مسار مباشر ومسار تاني بيرتد من الأرض أو البحر. المسارين بيوصلوا لنفس النقطة، ولو وصلوا متعاكسين بيلغوا بعض. المحطة دي بتحط تلات نماذج جانب بعض: الفضاء الحر، الانعكاس الأرضي، ونموذج Hata اللي بيحسب المدينة من قياسات حقيقية.",
   "فكّر في واحد بيكلمك من آخر ملعب كرة: بتسمعه مرة مباشرة ومرة تانية بعد ما صوته يرتد من الحديد. قريب منه الصوتين بيوصلوا في نفس الوقت فبيبقى واضح، وبعيد المسافة بينهم بتكبر، وساعات الصوت ينطفي كأنه اختفى لأن الموجة المباشرة والمرتدة بيلغوا بعض.",
   "الشاشة بتحسب تلات أرقام لنفس المسافة. الفضاء الحر عند كيلومتر و900 ميجاهرتز بيطلع 91.5 dB. والانعكاس الأرضي بيطلع نفس الرقم بالظبط عند المسافة دي، والسبب إننا لسه قبل نقطة الانكسار، وهي المسافة اللي بعدها الانعكاس يبدأ يغلب، ومحسوبة من 4π × ارتفاع هوائي المحطة × ارتفاع الموبايل ÷ الطول الموجي. بعد النقطة دي الفقد بيبقى 40 dB لكل تعشير مسافة بدل 20. والنموذج التالت، Hata، بيطلع 125.9 dB، لأن فيه مباني: بيحسب الفقد من التردد وارتفاع الهوائي، والفرق بينه وبين الفضاء الحر حوالي 34 dB، يعني ألفين مرة قدرة أقل.",
   "ده اللي بيفسّر ليه تغطية المدينة محتاجة أبراج أكتر بكتير من الطريق الصحراوي بنفس المسافة، وليه رفع هوائي المحطة بيحسّن التغطية لحد معين وبعدها الفايدة تقل."
  ],
  "en": [
   "A signal rarely reaches a receiver by one path. In open space there is a single direct path, but near the ground there is also a path that bounces off the earth or the sea. The two arrive at the same point, and when they arrive in opposition they cancel. This station puts three models side by side: free space, ground reflection, and the Hata model, which is built from real city measurements.",
   "Think of someone calling to you from the far end of a football pitch: you hear them once directly and once after their voice bounces off the stand. Close by, both arrive together and the voice is clear; farther away the delay grows, and sometimes the sound vanishes because the direct and reflected waves cancel.",
   "The screen computes three numbers for the same distance. Free space at one kilometre and 900 MHz gives 91.5 dB. The ground-reflection model gives exactly the same figure there, because we are still short of the breakpoint, the distance beyond which the reflection dominates, computed as 4 pi times mast height times handset height divided by wavelength. Past it the loss climbs at 40 dB per tenfold distance instead of 20. The third model, Hata, gives 125.9 dB because it assumes buildings, working from frequency and mast height; the 34 dB gap from free space means about two thousand times less power.",
   "This is why a city needs far more masts than an empty highway over the same distance, and why raising the tower height helps coverage up to a point and then stops paying."
  ]
 },
 "8": {
  "ar": [
   "ميزانية الوصلة هي ورقة حساب واحدة بتتكتب قبل ما تشتري أي جهاز: قدرة الإرسال، ناقص الفقد في المسافة، زائد مكسب الهوائيين، يساوي القدرة اللي بتوصل للمستقبل. لو القدرة دي أعلى من أقل إشارة المستقبل بيسمعها، اللي بنسميها الحساسية، يبقى الوصلة شغالة. والفرق بينهم اسمه الهامش، وهو الفلوس الاحتياطية اللي بتعوّض المطر والتلاشي وأي تغيّر في الجو.",
   "الحكاية شبه ميزانية بيت في آخر الشهر: دخل، مصاريف ثابتة، واللي يفضل هو اللي تقدر تصرفه على الطوارئ. لو الفاضي صفر، أي مصروف مفاجئ بيقلب الميزانية، ونفس الكلام في الوصلة: هامش صفر معناه أول مطرة بتقطع الاتصال.",
   "عند القيم الافتراضية الشاشة بتبدأ بـ20 dBm قدرة إرسال، وتضيف مكسب الهوائيين 12 + 12، فيبقى 44، وتخصم الفقد. والمسافة على الشريط بالمتر، والافتراضي 10 متر، وعند 2.4 جيجاهرتز الفقد الحر 60.1 dB، فالقدرة الواصلة 44 − 60.1 = سالب 16.1 dBm، وهو الرقم المكتوب. والهامش = سالب 16.1 ناقص الحساسية سالب 100، يعني 83.9 dB. والبطاقة التالتة بتحسب أقصى مسافة ممكنة بنفس الأرقام، وبتطلع 157.5 كيلومتر، لأنها بتفك نفس المعادلة على المسافة بدل القدرة.",
   "كل وصلة في العالم بتتصمم بالورقة دي: وصلة القمر الصناعي، ومايكروويف الشركة بين مبنيين، وكاميرا المراقبة في الشارع. والهامش هو اللي بيفرّق بين وصلة بتشتغل في الصيف بس ووصلة بتشتغل في المطر."
  ],
  "en": [
   "A link budget is one sheet of arithmetic written before anything is bought: transmitter power, minus the loss over distance, plus the gain of both antennas, equals the power that arrives at the receiver. If that is above the weakest signal the receiver can hear, called its sensitivity, the link works. The difference between the two is the fade margin, the reserve that pays for rain, fading and any change in the air.",
   "It works like a household budget at the end of the month: income, fixed costs, and what is left is what you can spend on surprises. If nothing is left, one unexpected bill breaks the month, and in a link a zero margin means the first rainstorm ends the connection.",
   "At the defaults the screen starts with 20 dBm of transmit power, adds the two antenna gains, 12 plus 12, giving 44, then subtracts the path loss. The distance slider is in metres, 10 m by default, and at 2.4 GHz the free-space loss is 60.1 dB, so the arriving power is 44 minus 60.1, that is minus 16.1 dBm, the figure shown. The margin is minus 16.1 against a sensitivity of minus 100, so 83.9 dB. The third tile solves the same equation for distance instead of power and gives 157.5 kilometres.",
   "Every real link is designed on this sheet: a satellite link, a microwave hop between two company buildings, a street camera. The margin is what separates a link that only works in summer from one that survives the rain."
  ]
 },
 "9": {
  "ar": [
   "أي مقاومة كهربية، وأي دواير في المستقبل، فيها إلكترونات بتتحرك عشوائيًا بسبب الحرارة. الحركة العشوائية دي بتولّد جهد صغير متغير، وده اللي بنسميه الضوضاء الحرارية. قدرتها بتزيد مع درجة الحرارة ومع عرض النطاق، يعني مع المساحة الترددية اللي المستقبل بيفتحها. المعادلة: القدرة = ثابت بولتزمان × درجة الحرارة بالكلفن × عرض النطاق.",
   "تخيّل أوضة هادية جدًا: مهما تسكت، فيه دوشة خفيفة من التكييف والكهرباء مش بتقف. لو فتحت الشباك على الشارع، الدوشة تزيد لأنك بتدخّل هواء أكتر ومعاه صوت أكتر. عرض النطاق هو الشباك: كل ما توسّعه، تدخل ضوضاء أكتر، ودرجة الحرارة هي اللي بتحدد الدوشة الأساسية اللي مش بتقدر تنزل تحتها.",
   "الشاشة بتحسب الأول كثافة الضوضاء لكل هرتز، وهي ثابت بولتزمان × 290 كلفن، وبتطلع 4 في 10 أس سالب 21 وات لكل هرتز، يعني سالب 174 dBm/Hz، والرقم ده ثابت في كل الكتب. بعدين تضربه في عرض النطاق، والافتراضي 10 أس 7.3 هرتز، يعني حوالي 20 ميجاهرتز، فيطلع سالب 101 dBm. والبطاقة التالتة بتحوّل نفس القدرة لجهد على مقاومة 50 أوم، من الجذر التربيعي لـ4 × ثابت بولتزمان × الحرارة × النطاق × المقاومة، فبيطلع 4 ميكرو فولت.",
   "الأرضية دي هي السبب إن كل مستقبل له حد أدنى، وإن حساسية الأجهزة بتتحسن لما نضيّق النطاق، وإن أجهزة الراديو الفلكي بتتبرّد لحد درجات قريبة من الصفر المطلق عشان تقلل الضوضاء نفسها."
  ],
  "en": [
   "Any resistance, and every circuit inside a receiver, contains electrons moving at random because of heat. That random motion produces a small fluctuating voltage, which is thermal noise. Its power rises with temperature and with bandwidth, the slice of spectrum the receiver opens up. The relation is power equals Boltzmann constant times temperature in kelvin times bandwidth.",
   "Think of a very quiet room: however silent you are, there is a faint hum from the air conditioning and the wiring that never stops. Open the window onto the street and the hum grows, because more air and more sound come in. Bandwidth is that window: widen it and more noise enters, while temperature sets the floor you can never go below.",
   "The screen first computes noise density per hertz, Boltzmann constant times 290 kelvin, giving 4 times 10 to the minus 21 watts per hertz, which is minus 174 dBm/Hz, a figure every textbook quotes. It then multiplies by the bandwidth, 10 to the 7.3 hertz at the default, about 20 MHz, giving minus 101 dBm. The third tile converts that power into a voltage across 50 ohms, from the square root of 4 times Boltzmann times temperature times bandwidth times resistance, and gets 4 microvolts.",
   "This floor is why every receiver has a minimum signal, why narrowing the bandwidth improves sensitivity, and why radio telescopes cool their front ends to near absolute zero to cut the noise itself."
  ]
 },
 "10": {
  "ar": [
   "حساسية المستقبل هي أقل إشارة بيقدر يسمعها ويطلّع منها بيانات صحيحة. بتتحسب بجمع تلات حاجات: أرضية الضوضاء الحرارية، ورقم الضوضاء وهو قد إيه دواير المستقبل نفسها بتضيف ضوضاء فوق الضوضاء الجاية من الهوا، ونسبة الإشارة للضوضاء المطلوبة وهي قد إيه الإشارة لازم تبقى أعلى من الضوضاء عشان التضمين يشتغل.",
   "تخيّل إنك بتتكلم في مقهى مزعج: لازم صوتك يبقى أعلى من دوشة المكان بمقدار معين عشان اللي قدامك يفهم. كل ما الدوشة تزيد (نطاق أوسع أو مستقبل أردأ)، لازم تعلّي صوتك أكتر، وكل ما اللي قدامك محتاج تركيز أكتر (تضمين أعلى)، برضه لازم تعلّي أكتر.",
   "الشاشة بتحسب أرضية الضوضاء = سالب 174 + 10 لوغاريتم عرض النطاق، والافتراضي 20 ميجاهرتز، فيطلع سالب 101 dBm. بعدين تضيف رقم الضوضاء 7 dB، ونسبة الإشارة للضوضاء المطلوبة 10 dB، فيطلع سالب 84 dBm، وهو الرقم المكتوب. غيّر رقم الضوضاء من 7 لـ3 dB، الحساسية تتحسن 4 dB، وده الفرق اللي بيفرّق بين ريسيفر رخيص وواحد محترم. وغيّر النطاق لـ200 كيلوهرتز، هتلاقي الحساسية اتحسنت 20 dB، لأن الضوضاء قلت بنفس النسبة.",
   "الأرقام دي هي اللي بتشرح ليه الـGPS بيشتغل بإشارة سالب 130 dBm، وليه LoRa بيوصل لكيلومترات بنطاق ضيق، وليه مشغّل الواي فاي بيختار سرعة أقل لما الإشارة تضعف: بيقلل الترتيب عشان يقلل نسبة الإشارة للضوضاء المطلوبة."
  ],
  "en": [
   "Receiver sensitivity is the weakest signal a receiver can turn into correct data. It is the sum of three things: the thermal noise floor, the noise figure, which is how much the receiver own circuits add on top of the noise arriving from the air, and the signal-to-noise ratio the modulation needs to work.",
   "Picture talking in a noisy cafe: your voice has to sit a certain amount above the background for the other person to follow. The louder the room (wider bandwidth, worse receiver), the louder you must speak, and the more concentration the listener needs (higher-order modulation), the louder again.",
   "The screen computes the noise floor as minus 174 plus 10 log of the bandwidth, 20 MHz by default, giving minus 101 dBm. It adds the noise figure of 7 dB and the required signal-to-noise ratio of 10 dB, arriving at minus 84 dBm, the figure shown. Drop the noise figure from 7 to 3 dB and sensitivity improves by 4 dB, which is the difference between a cheap receiver and a good one. Narrow the bandwidth to 200 kHz and sensitivity improves by 20 dB, because the noise fell by the same factor.",
   "These numbers explain why GPS works at minus 130 dBm, why LoRa reaches kilometres on a narrow channel, and why a Wi-Fi router drops to a lower data rate when the signal weakens: it lowers the modulation order to lower the signal-to-noise ratio it needs."
  ]
 },
 "11": {
  "ar": [
   "المستقبل مش مرحلة واحدة: هو سلسلة، أولها مكبّر ضوضاء منخفضة بياخد الإشارة الضعيفة من الهوائي، وبعدها خلّاط ومكبّرات تانية. رقم الضوضاء بيقيس قد إيه كل مرحلة بتضيف ضوضاء. القاعدة المهمة إن ضوضاء المرحلة التانية بتتقسم على مكسب المرحلة الأولى، فمكسب كبير في الأول بيخنق ضوضاء اللي بعده، ومكسب صغير بيخلي ضوضاء المراحل التالية تطلع على السطح.",
   "تخيّل مترجمين في سلسلة: الأول بيسمع من بعيد، والتاني بينقل كلام الأول. لو الأول سمع كويس وحكى بصوت عالي وواضح، التاني مش هيضيف غلط، ولو الأول سمع غلط، الغلط هيكبر مع كل واحد بعده. عشان كده أهم واحد في السلسلة هو الأول.",
   "المعادلة على الشاشة: رقم الضوضاء الكلي = رقم المرحلة الأولى + (رقم المرحلة التانية ناقص 1) ÷ مكسب المرحلة الأولى، وكلها بالنسب الخطية مش بالديسيبل، عشان كده الشاشة بتحوّل الأول. عند 1 dB و20 dB مكسب و10 dB للمرحلة التانية: المرحلة الأولى 1.26 خطي، والتانية 10 خطي، والمكسب 100 خطي، فالناتج 1.26 + 9 ÷ 100 = 1.35، وده بالديسيبل 1.30 dB. يعني التاني ضاف 0.30 dB بس، وده اللي مكتوب في البطاقة التالتة.",
   "ده اللي بيفسّر ليه طبق القمر الصناعي بيحط المكبّر الأول عند بؤرة الطبق مش في أوضة التحكم: أي كابل طويل قبل المكبّر بياكل من الإشارة وبيضيف ضوضاء قبل ما المكسب يشتغل، والضوضاء دي مش بتتعوّض بعد كده أبدًا."
  ],
  "en": [
   "A receiver is not one stage but a chain: first a low-noise amplifier that takes the weak signal from the antenna, then a mixer and further amplifiers. The noise figure measures how much noise each stage adds. The key rule is that the noise of the second stage is divided by the gain of the first, so a large first gain buries the noise of everything after it, and a small first gain lets the later stages show through.",
   "Think of interpreters in a relay: the first hears from a distance and the second repeats the first. If the first hears clearly and speaks loudly, the second adds no error; if the first mishears, the error grows with every person after. That is why the first link in the chain matters most.",
   "The equation on screen is total noise figure = first stage + (second stage minus 1) divided by first-stage gain, all in linear ratios rather than decibels, which is why the screen converts first. At 1 dB, 20 dB of gain and 10 dB for the second stage: the first is 1.26 linear, the second 10 linear, the gain 100 linear, so the result is 1.26 plus 9 divided by 100, that is 1.35, or 1.30 dB. The second stage added only 0.30 dB, which is the third tile.",
   "This is why a satellite dish puts its first amplifier at the focus of the dish rather than in the control room: any long cable before the amplifier eats signal and adds noise before any gain can help, and that noise is never recovered."
  ]
 },
 "12": {
  "ar": [
   "شانون جاوب سؤال بسيط: لو عندي نطاق ترددي معين وإشارة أقوى من الضوضاء بمقدار معين، أقصى سرعة ممكن أنقل بيها بيانات بدون أخطاء كام؟ الجواب: عرض النطاق × لوغاريتم أساس 2 لـ(1 + نسبة الإشارة للضوضاء). الرقم ده سقف نظري، مش وعد بسرعة، لكنه بيقيس أي نظام حقيقي: بيقولك إنت بعيد عن السقف قد إيه.",
   "تخيّل ماسورة مية: قطرها هو عرض النطاق، ونقاء المية هو نسبة الإشارة للضوضاء. ماسورة أوسع بتمرر أكتر، ومية أنقى بتخليك تقدر تستخدمها في حاجات أدق. لكن لو المية معكّرة جدًا، مهما توسّع الماسورة مش هتقدر تمرر أكتر من حد معين.",
   "الشاشة بتحسب السعة من 20 ميجاهرتز و20 dB نسبة إشارة لضوضاء. الـ20 dB معناها 100 مرة خطي، فالمعادلة بتبقى 20 مليون × لوغاريتم 2 لـ101، واللوغاريتم ده 6.66، فالناتج 133.2 ميجابت في الثانية، والكفاءة الطيفية 6.66 بت لكل هرتز، وده الرقم اللي في البطاقة التانية. والبطاقة التالتة بتحسب نفس الحكاية لو زوّدت 3 dB، فالنسبة تبقى 200، واللوغاريتم 7.65، والسرعة 153 ميجابت. لاحظ إن مضاعفة القدرة زوّدت السرعة 15% بس، وده معنى إن الفايدة من الـSNR لوغاريتمية.",
   "ده اللي بيفسّر ليه شركات المحمول بتدفع مليارات في شراء نطاق ترددي أوسع بدل ما تزوّد قدرة الأبراج، وليه شبكات المليمتر ويف بتوصل لسرعات ضخمة: عندها نطاق واسع جدًا، وهو العامل اللي بيكبر السرعة خطيًا."
  ],
  "en": [
   "Shannon answered a simple question: with a given bandwidth and a signal sitting a given amount above the noise, what is the fastest I can send data with no errors? The answer is bandwidth times log base 2 of 1 plus the signal-to-noise ratio. That number is a theoretical ceiling, not a promised speed, but it measures any real system by showing how far below the ceiling it runs.",
   "Think of a water pipe: its diameter is the bandwidth and the clarity of the water is the signal-to-noise ratio. A wider pipe carries more, and cleaner water lets you do finer work with it. But if the water is very muddy, widening the pipe buys you little beyond a point.",
   "The screen computes capacity from 20 MHz and 20 dB. Twenty decibels means a ratio of 100, so the expression is 20 million times log base 2 of 101, which is 6.66, giving 133.2 Mbit/s, and a spectral efficiency of 6.66 bits per hertz, the second tile. The third tile repeats the sum with 3 dB more, a ratio of 200, a logarithm of 7.65, and 153 Mbit/s. Note that doubling the power bought only 15 percent more speed, which is what a logarithmic gain means.",
   "This is why mobile operators pay billions for wider spectrum instead of more transmit power, and why millimetre-wave networks reach enormous speeds: they own very wide channels, and bandwidth is the factor that grows capacity linearly."
  ]
 },
 "13": {
  "ar": [
   "شانون بيدي حد أعلى نظري، والأنظمة الحقيقية بتشتغل تحته. السبب إن كل ترتيب تضمين، يعني كل عدد بتات في الرمز الواحد، محتاج نسبة إشارة لضوضاء معينة عشان يطلّع معدل خطأ مقبول. QPSK محتاج حوالي 10 dB، و16-QAM حوالي 17، و64-QAM حوالي 23، و256-QAM حوالي 29. المحطة دي بتحسب أعلى ترتيب شغال عند نسبة الإشارة للضوضاء اللي إنت مختارها، وتقارنه بحد شانون.",
   "الفكرة شبه حد السرعة على طريق: القانون بيقول أقصى سرعة، وعربيتك محمّلة، فالسرعة الآمنة أقل من الحد. الفرق مش عيب في العربية، هو ثمن الأمان والحمل. وهنا ثمن الأمان هو إن الرمز لازم يبقى بعيد عن جيرانه بمقدار كافي عشان الضوضاء ما تخلطهمش.",
   "عند 20 dB نسبة إشارة لضوضاء، حد شانون بيطلع 6.66 بت لكل هرتز، وده لوغاريتم 2 لـ101. وأعلى ترتيب يقدر يشتغل عند الـ20 dB هو 64-QAM، لأن الـ256-QAM محتاج 29 dB، والـ64-QAM بيحمل 6 بتات في الرمز. الفجوة بين 6.66 و6 هي 0.66 بت لكل هرتز، وده الرقم اللي في البطاقة التالتة. غيّر الشريط لـ30 dB، هتلاقي 256-QAM بقى شغال والفجوة اتغيّرت، لأن الترتيب بيتغيّر مع الإشارة.",
   "الأنظمة الحقيقية بتعمل الحكاية دي أوتوماتيك: الموبايل بيغيّر الترتيب حسب قوة الإشارة، فقريب من البرج بتشوف سرعات عالية، وبعيد بيقلل الترتيب ويحافظ على الاتصال. والترميز القوي زي LDPC بيقلّص الفجوة 3 لـ6 dB، وده جزء كبير من شغل مهندسين الشبكات."
  ],
  "en": [
   "Shannon gives a theoretical ceiling and real systems run below it, because every modulation order, meaning every number of bits carried per symbol, needs a certain signal-to-noise ratio to reach an acceptable error rate. QPSK needs about 10 dB, 16-QAM about 17, 64-QAM about 23 and 256-QAM about 29. This station works out the highest order that fits the ratio you choose and compares it with Shannon limit.",
   "It is like a speed limit on a road: the law states a maximum, your car is loaded, so your safe speed is lower. The gap is not a flaw in the car, it is the price of safety and cargo. Here the price of safety is keeping each symbol far enough from its neighbours that noise cannot confuse them.",
   "At 20 dB the Shannon limit is 6.66 bits per hertz, log base 2 of 101. The highest order that survives at 20 dB is 64-QAM, because 256-QAM needs 29 dB, and 64-QAM carries 6 bits per symbol. The gap between 6.66 and 6 is 0.66 bits per hertz, the third tile. Move the slider to 30 dB and 256-QAM becomes usable and the gap changes, because the order follows the signal.",
   "Real systems do this automatically: a phone changes modulation with signal strength, so you see high speeds near the mast and a lower order far away that keeps the connection alive. Strong coding such as LDPC closes 3 to 6 dB of the gap, which is much of a network engineer working life."
  ]
 },
 "14": {
  "ar": [
   "تضمين السعة، يعني AM، بيحط المعلومة في ارتفاع الموجة الحاملة. الصوت بيعلّي الموجة ويوطّيها، والنتيجة إنك لما تحلّل الإشارة للترددات اللي جواها تلاقي تلات حاجات: الحامل نفسه في النص، وفوقه وتحته حزبان جانبيان، والاتنين فيهم نفس المعلومة. معامل التضمين m بيقيس نسبة التغيير في السعة، ولو زاد عن 1 الموجة بتتقصّ من فوق ومن تحت فيحصل تشويه.",
   "ده بالظبط اللي بيحصل لما واحد يعلّي ويوطّي صوته وهو بيتكلم عشان يوصل معلومة: هو مش بيغيّر نغمة صوته، هو بيغيّر علوه بس. وثمن الحكاية إن الحامل، وهو أكبر جزء من القدرة، مش شايل أي معلومة، زي واحد بيكلّمك بصوت عالي جدًا عن حاجة بسيطة.",
   "الشاشة بتحسب القدرة الكلية = 1 + m² ÷ 2، وعند m يساوي 1 بتطلع 1.5 مرة قدرة الحامل. والكفاءة = (m² ÷ 2) ÷ (1 + m² ÷ 2)، وبتطلع 33.3%، يعني تلت القدرة بس هي اللي شايلة الكلام، والتلتين الباقيين في الحامل. والبطاقة الأولى بتعرض m نفسه عشان تشوف إمتى بتعدّي 1. والرسم بيحط الحامل على 8 أضعاف تردد الصوت عشان يبان على الشاشة، لكن الحسابات كلها على m وتردد الصوت الحقيقيين.",
   "AM لسه شغال في البث الإذاعي وفي اتصال الطيارين، لأن مستقبله بسيط ورخيص ومش محتاج دايرة معقدة. وعشان كده فيه تقنية اسمها حامل مكبوت وحزبة واحدة بتوفر القدرة دي، وبتشيل الحامل والحزبة الزيادة وتبعت اللي فيه المعلومة بس."
  ],
  "en": [
   "Amplitude modulation, AM, puts the information into the height of the carrier wave. The sound raises and lowers the wave, and analysing the signal by frequency shows three things: the carrier in the middle and two sidebands, one above and one below, each carrying the same information. The modulation index m measures how much the amplitude swings, and above 1 the wave clips at the top and bottom and the sound distorts.",
   "This is exactly what a person does when they raise and lower their voice to get a point across: they do not change their pitch, only the loudness. The price is that the carrier, which holds most of the power, carries no information at all, like someone shouting very loudly about something trivial.",
   "The screen computes total power as 1 plus m squared over 2, which at m equal to 1 gives 1.5 times the carrier power. Efficiency is m squared over 2 divided by that total, giving 33.3 percent, so only a third of the power carries the speech while two thirds sit in the carrier. The first tile shows m itself so you can see when it passes 1. The drawing places the carrier at eight times the audio frequency so it is visible on screen, while the arithmetic uses the real audio frequency.",
   "AM is still used for broadcast radio and for aviation voice, because its receiver is simple, cheap and needs no complicated circuitry. That waste is why suppressed-carrier single-sideband exists: it drops the carrier and one sideband and sends only the part that carries the message."
  ]
 },
 "15": {
  "ar": [
   "تضمين التردد، يعني FM، بيحط المعلومة في مكان التردد نفسه: الصوت بيزحزح التردد لفوق ولوط بدل ما يغيّر ارتفاع الموجة. الميزة إن الضوضاء غالبًا بتغيّر السعة مش التردد، فالمستقبل بيقصّ أي تغيّر في السعة وبيبقى نضيف. التمن إن الإشارة بتحتل نطاق أوسع، وقاعدة كارسون بتحسبه: النطاق ≈ 2 × (الانحراف + أعلى تردد صوتي).",
   "تخيّل واحد بيغني: يقدر يعبّر عن اللحن بتغيير نغمة صوته (وده FM)، أو بتغيير علو صوته (وده AM). اللي بيغيّر النغمة بيحتاج مساحة ترددات أوسع في الأورج اللي بيصاحبه، لكن صوته بيوصل أنقى لأن الدوشة مش بتغيّر النغمة زي ما بتغيّر العلو.",
   "عند انحراف 75 كيلوهرتز وأعلى تردد صوتي 15 كيلوهرتز، النطاق = 2 × (75 + 15) = 180 كيلوهرتز، وهو الرقم المكتوب. ونسبة الانحراف = 75 ÷ 15 = 5، ودي بتقول إن الإشارة نضيفة لأن النسبة أكبر من 2، وده شرط ما بتتكلمش عنه القاعدة. والبطاقة التالتة بتحسب لو كان AM: 2 × 15 = 30 كيلوهرتز بس، يعني ست أضعاف أقل. والفرق ده هو تمن النقاء، ومحطات FM بتحجز 200 كيلوهرتز لكل محطة عشان السبب ده.",
   "ده اللي بيفسّر ليه محطة FM صوتها أنقى من محطة AM على نفس المسافة، وليه اللاسلكي في المطاعم والمصانع بيستخدم FM ضيق النطاق: بياخد نقاء معقول بنطاق صغير، وده اللي يناسب بطارية صغيرة وأجهزة كتير على نفس الترددات."
  ],
  "en": [
   "Frequency modulation, FM, puts the information in the position of the frequency itself: the sound shifts the frequency up and down instead of changing the height of the wave. The advantage is that noise usually changes amplitude, not frequency, so the receiver clips amplitude changes and stays clean. The price is a wider slice of spectrum, and Carson rule computes it: bandwidth is about twice the deviation plus the highest audio frequency.",
   "Think of a singer expressing a melody by changing pitch, which is FM, or by changing loudness, which is AM. The one changing pitch needs more room in the accompanying instrument, but the voice arrives cleaner because room noise shifts loudness far more easily than pitch.",
   "At 75 kHz deviation and 15 kHz of audio, the bandwidth is twice 75 plus 15, so 180 kHz, the figure shown. The deviation ratio is 75 divided by 15, so 5, which is why the signal is clean, since the rule is comfortable only above 2. The third tile computes the AM equivalent, twice 15, just 30 kHz, six times less. That difference is the price of clarity, and it is why FM stations are spaced 200 kHz apart.",
   "This explains why FM sounds cleaner than AM at the same distance, and why walkie-talkies in restaurants and factories use narrowband FM: it buys reasonable clarity in a small slice, which suits a small battery and many radios sharing the band."
  ]
 },
 "16": {
  "ar": [
   "أبسط طريقة لإرسال بتات رقميًا إنك تشغّل الحامل للواحد وتطفيه للصفر، وده اسمه OOK اختصار on-off keying، وهو نوع من ASK اللي بيغيّر السعة. المستقبل بيسأل سؤال واحد: فيه قدرة ولا مفيش؟ لو فيه يبقى 1، ولو مفيش يبقى 0. المشكلة إن القرار ده بيعتمد على مستوى القدرة، وأي ضوضاء قريبة من المستوى بتقلب البت، عشان كده هو أضعف التضمينات في مقاومة الضوضاء.",
   "ده زي التلغراف القديم أو واحد بيبعت رسالة بكشاف: نور لثانية يعني نقطة، ونور أطول يعني شرطة، والنور مقطوع يعني مسافة. بسيط جدًا وواضح، بس لو النور ضعيف أو فيه شمس، الرسالة بتتلخبط.",
   "الشاشة بتحسب زمن البت = 1 ÷ معدل البت، وعند 10 كيلوبت في الثانية بيطلع 100 ميكرو ثانية. والنبضة المستطيلة مش إشارة نقية: طيفها بياخد نطاق واسع، والعرض الرئيسي من الصفر لأول صفر في الطيف بيساوي 2 × المعدل، يعني 20 كيلوهرتز. والكفاءة الطيفية = المعدل ÷ النطاق = 10 ÷ 20 = 0.5 بت لكل هرتز، يعني كل هرتز بيحمل نص بت، وده إهدار كبير مقارنة بالتضمينات الأحدث. والرسم بيحط الحامل على 4 أضعاف المعدل عشان الشكل يبان، لكن الأرقام محسوبة من المعدل الحقيقي.",
   "OOK هو اللي شغال في ريموت التلفزيون بالأشعة تحت الحمراء، وفي RFID، وفي حساسات بسيطة. الاختيار هنا مش عن الكفاءة، هو عن أرخص دايرة ممكنة: مفتاح تشغيل ومستقبل بسيط، والبطارية تكفي سنين."
  ],
  "en": [
   "The simplest way to send digital bits is to switch the carrier on for a one and off for a zero, called on-off keying, a form of ASK that varies amplitude. The receiver asks one question: is there power or not? If there is, it is a one; if not, a zero. The weakness is that the decision depends on a power level, so noise near that level flips bits, which makes it the least noise-resistant modulation.",
   "It is the old telegraph, or a message sent with a torch: a short flash is a dot, a longer one a dash, and darkness is the gap. Very simple and very readable, until the torch is weak or the sun is out and the message scrambles.",
   "The screen computes bit time as 1 divided by the bit rate, which at 10 kbit/s is 100 microseconds. A rectangular pulse is not a pure tone: its spectrum spreads, and the main lobe from zero to the first null is twice the bit rate, 20 kHz. Spectral efficiency is rate divided by bandwidth, 10 over 20, so 0.5 bits per hertz, half a bit for every hertz spent, which is wasteful next to newer schemes. The drawing puts the carrier at four times the bit rate so the shape is visible, while the numbers use the real rate.",
   "OOK runs the infrared remote on your television, RFID tags and simple sensors. The choice there is not efficiency but the cheapest possible circuit: an on-off switch and a simple receiver, with a battery that lasts years."
  ]
 },
 "17": {
  "ar": [
   "في تضمين التردد الرقمي، FSK، البت مش بيتحط في وجود إشارة أو عدمها، هو بيتحط في التردد نفسه: البت 1 بيتبعت على تردد، والبت 0 على تردد تاني. المستقبل بيسأل سؤال مختلف عن ASK: مش فيه قدرة ولا لأ، لكن أنهي تردد أقوى دلوقتي. والسؤال ده أقوى في الضوضاء، لأن الضوضاء بتغيّر المستوى بسهولة، لكن صعب عليها إنها تزوّغ التردد كله.",
   "فكّر في صفارة الحكم: صفيرة واحدة عالية معناها حاجة، وصفيرة تانية واطية معناها حاجة تانية. اللي بيسمع مش محتاج يقيس علو الصفيرة، هو بيميّز النغمة، فلو الصوت واطي شوية أو فيه دوشة في الملعب، لسه بيفهم.",
   "الشاشة بتحسب مؤشر التضمين h = 2 × الانحراف ÷ معدل البت، وعند 5 كيلوهرتز انحراف و10 كيلوبت في الثانية بيطلع 1.00. وده معناه إن المسافة بين النغمتين 10 كيلوهرتز، وهو الرقم اللي في البطاقة التالتة. والنطاق بيتحسب بقاعدة كارسون للتضمين الرقمي: 2 × (الانحراف + نص معدل البت)، فيطلع 2 × (5 + 5) = 20 كيلوهرتز. لاحظ إن h = 0.5 هو الحد الأدنى اللي بيخلّي الإشارتين مستقلتين تمامًا، وأقل من كده النغمتين بيتداخلوا والمستقبل مش هيقدر يفرّق.",
   "FSK هو اللي شغال في البلوتوث بنسخته GMSK، وفي أجهزة النداء والعدادات الذكية. اختياره لأنه رخيص ومقاوم، وبيشتغل ببطارية صغيرة، والتمن إنه بياخد نطاق أوسع من اللازم مقابل نفس السرعة."
  ],
  "en": [
   "In digital frequency shift keying, FSK, the bit is not carried by whether a signal exists but by which frequency it sits on: a one is sent on one frequency and a zero on another. The receiver therefore asks a different question from ASK, not is there power but which tone is stronger. That question survives noise better, because noise shifts levels easily but rarely moves a whole tone.",
   "Think of a referee whistle: one high blast means something and a lower blast means something else. The listener does not measure loudness, they recognise the pitch, so even in a noisy stadium with a weak whistle the meaning comes through.",
   "The screen computes the modulation index h as twice the deviation divided by the bit rate, which at 5 kHz deviation and 10 kbit/s gives 1.00. That means the two tones sit 10 kHz apart, the third tile. Bandwidth follows Carson rule for digital FSK, twice the deviation plus half the bit rate, so twice 5 plus 5, which is 20 kHz. Note that h equal to 0.5 is the minimum for the two tones to stay fully independent; below it they overlap and the receiver cannot separate them.",
   "FSK is what runs inside Bluetooth in its GMSK form, and in pagers and smart meters. It is chosen because it is cheap and robust and runs on a small battery, and the price is a wider slice of spectrum for the same speed."
  ]
 },
 "18": {
  "ar": [
   "في تضمين الطور، PSK، المعلومة في زاوية الموجة مش في ارتفاعها ولا في ترددها. BPSK بيستخدم طورين، صفر و180 درجة، فبيحمل بت واحد في الرمز. QPSK بيستخدم أربعة أطوار، 45 و135 و225 و315، فبيحمل بتين في نفس القدرة ونفس النطاق. على مخطط الإشارة، كل نقطة هي حالة ممكنة، والمسافة بين النقط هي اللي بتحدد قد إيه الضوضاء تقدر تلخبط القرار.",
   "الحكاية شبه إشارة المرور: بدل ما تقول نور شغال أو مقفول، عندك أحمر وأخضر وأصفر وسهم، فأربع رسائل في نفس اللحظة. بس كل ما تزوّد الاحتمالات، لازم تكون المسافة بين الألوان واضحة، وإلا اللي باصص من بعيد يخلط بينهم.",
   "الشاشة بتحسب معدل الخطأ بمعادلة Q للجذر التربيعي لـ2 × Eb/N0، وهي نسبة الطاقة لكل بت إلى كثافة الضوضاء. عند 9 dB نسبة، وده يعني 7.9 خطي، الجذر التربيعي لـ2 × 7.9 بيطلع 3.98، وQ لـ3.98 بيطلع 3.36 في 10 أس سالب 5، وده الرقم المكتوب. والبطاقة التانية بتحسب Es/N0، وهو طاقة الرمز، وبيطلع 12 dB لأن QPSK بيحط بتين في الرمز فبيكسب 3 dB، وده فرق 10 لوغاريتم 2. لاحظ إن منحنى الخطأ لـBPSK وQPSK واحد، لأن QPSK بيقسّم نفس الطاقة على بتين.",
   "PSK هو الأساس في الواي فاي والمحمول والأقمار الصناعية، وأغلب الأنظمة بتبدأ بيه في ظروف الإشارة الضعيفة، لأنها أكفأ طريقة بتحمل بت لكل هرتز بمقاومة ضوضاء معقولة."
  ],
  "en": [
   "In phase shift keying the information sits in the angle of the wave rather than its height or frequency. BPSK uses two phases, zero and 180 degrees, so it carries one bit per symbol. QPSK uses four phases, 45, 135, 225 and 315 degrees, so it carries two bits in the same power and the same bandwidth. On a constellation diagram each point is a possible state, and the distance between points decides how much noise can confuse the decision.",
   "It is like a traffic light: instead of just on or off you have red, green, amber and a turn arrow, four messages at the same moment. But the more states you add, the clearer the separation has to be, or someone watching from far away mixes them up.",
   "The screen computes the bit error rate from the Q function of the square root of twice Eb/N0, the energy per bit over the noise density. At 9 dB, which is 7.9 in linear terms, the square root of twice 7.9 is 3.98, and Q of 3.98 is 3.36 times 10 to the minus 5, the figure shown. The second tile gives Es/N0, the energy per symbol, 12 dB, because QPSK packs two bits into a symbol and so gains 3 dB, which is 10 log of 2. Note that BPSK and QPSK share one error curve, since QPSK splits the same energy across two bits.",
   "PSK underpins Wi-Fi, cellular and satellite links, and most systems fall back to it when the signal is weak, because it is the most efficient way to carry a bit per hertz with reasonable noise immunity."
  ]
 },
 "19": {
  "ar": [
   "QAM بيحط المعلومة في السعة والطور مع بعض، فكل نقطة على المخطط بتحمل أكتر من بت: 16 نقطة بتحمل 4 بتات، و64 نقطة بتحمل 6، و256 نقطة بتحمل 8. القدرة الكلية ثابتة، فكل ما تزوّد النقط، المسافة بينها تقل، والضوضاء تلخبطها أسهل. عشان كده كل ترتيب أعلى محتاج نسبة إشارة لضوضاء أعلى، والفرق بين QPSK و256-QAM حوالي 12 dB عند نفس معدل الخطأ.",
   "ده زي الحروف في ورقة: لو عندك حرفين بس، أي خط بيبان. لو عندك 64 حرف، بتكتب أسرع بكتير في نفس المساحة، لكن لو الخط مش واضح الحروف المتشابهة تتلخبط. اللي بيحدد كل حاجة هو وضوح الخط، يعني نسبة الإشارة للضوضاء.",
   "عند القيم الافتراضية الشاشة على 64-QAM، وده 6 بتات في الرمز. نسبة Es/N0 على الشريط 26 dB، والبطاقة التانية بتحوّلها لـEb/N0 لكل بت: 26 ناقص 10 لوغاريتم 6، يعني 26 ناقص 7.8، تساوي 18.2 dB. من الرقم ده بتحسب معدل الخطأ بالمعادلة التقريبية لـM-QAM، فبيطلع 3.9 في 10 أس سالب 6. والبطاقة التالتة بتحل نفس المعادلة بالمقلوب: إيه أقل Eb/N0 يجيب 10 أس سالب 5، فبتطلع 17.8 dB، يعني إنت أعلى من الحد بـ0.4 dB بس.",
   "كل سرعات الـ4G والـ5G والواي فاي اللي بتشوفها محسوبة بالطريقة دي: الترتيب بيتغيّر مع الإشارة، عشان كده التحميل بيبقى سريع قريب من البرج وأبطأ على الطرف، وده مش عيب في الشبكة، هو تصميم بيحافظ على الاتصال."
  ],
  "en": [
   "QAM carries information in amplitude and phase at once, so each point on the diagram holds more than one bit: 16 points hold 4 bits, 64 hold 6, 256 hold 8. Total power stays the same, so as points multiply the distance between them shrinks and noise confuses them more easily. Every higher order therefore needs a higher signal-to-noise ratio, and the gap between QPSK and 256-QAM is about 12 dB at the same error rate.",
   "It is like letters on a page: with only two letters any handwriting is readable, but with sixty-four you write far faster in the same space and confuse the similar ones when the ink is faint. What decides everything is how clear the ink is, which here is the signal-to-noise ratio.",
   "At the defaults the screen sits on 64-QAM, 6 bits per symbol. Es/N0 is 26 dB on the slider, and the second tile converts it to Eb/N0 per bit: 26 minus 10 log of 6, so 26 minus 7.8, which is 18.2 dB. From that it computes the error rate with the standard M-QAM approximation, giving 3.9 times 10 to the minus 6. The third tile runs the same equation backwards, asking what Eb/N0 delivers one error in a hundred thousand, and gets 17.8 dB, so you are only 0.4 dB above the requirement.",
   "Every 4G, 5G and Wi-Fi speed you see is set this way: the order follows the signal, which is why downloads are fast near a mast and slower at the edge. That is not a fault in the network, it is the design that keeps the connection alive."
  ]
 },
 "20": {
  "ar": [
   "EVM اختصار error vector magnitude، ومعناه ببساطة: كل نقطة المفروض تتبعت في مكان معين على المخطط، لكن المُرسِل بيرسلها بعيد شوية عن المكان ده. المسافة بين النقطة اللي وصلت والنقطة المثالية اسمها متجه الخطأ، وEVM هو طول المتجه ده كنسبة من متوسط حجم الإشارة. الرقم بيقيس جودة المُرسِل نفسه، مش جودة الإشارة الواصلة، عشان كده هو المقياس اللي بيقيسه جهاز الاختبار على الجهاز في المعمل.",
   "تخيّل إنك بتحط نقط على ورق مربعات: القلم المفروض ينزل في نص المربع بالظبط، لكن إيدك بترجف شوية فالنقط بتطلع حوالين المركز. EVM هو مقدار الرجفة كنسبة من المسافة بين المربعات. لو الرجفة كبيرة والمسافة بين النقط صغيرة، النقط هتخلط على بعض.",
   "الشاشة بتحسب EVM = 100 ÷ الجذر التربيعي لنسبة الإشارة للضوضاء. عند 29 dB، النسبة الخطية 794، والجذر التربيعي 28.2، فبيطلع 3.5%. وبعدين بتقارن الرقم ده بحدود كل ترتيب: 3.5% لـ256-QAM، و8% لـ64-QAM، و12.5% لـ16-QAM، و17.5% لـQPSK. هنا تلاقي الشاشة بتقول 64-QAM مش 256-QAM، لأن الحد بتاع 256 هو 3.5% بالظبط، والرقم المحسوب أعلى منه بشعرة صغيرة، فالمقارنة بترفضه.",
   "EVM هو اللي بيحدد ليه المُرسِلات الرخيصة مش بتقدر تشغّل 256-QAM، وليه في اختبارات المصانع لازم يكون أقل من حد معين قبل ما الجهاز يتقبل. وهو كمان اللي بيتدهور لما المكبّر بيشتغل فوق طاقته، فبيقلل السرعة القصوى للجهاز."
  ],
  "en": [
   "EVM stands for error vector magnitude and simply means this: each point is supposed to be transmitted at a particular spot on the diagram, but the transmitter places it slightly off. The distance between the point that arrived and the ideal point is the error vector, and EVM is its length as a fraction of the average signal size. It measures the quality of the transmitter itself rather than the signal that arrives, which is why it is the figure a test set measures on a device in the lab.",
   "Picture plotting dots on squared paper: the pen should land in the middle of each square, but your hand trembles a little so the dots scatter around the centre. EVM is the size of that tremble compared with the spacing of the squares. Big tremble plus tight spacing and the dots merge.",
   "The screen computes EVM as 100 divided by the square root of the signal-to-noise ratio. At 29 dB the linear ratio is 794, its square root is 28.2, so EVM is 3.5 percent. It then compares that with the limit of each order: 3.5 percent for 256-QAM, 8 for 64-QAM, 12.5 for 16-QAM, 17.5 for QPSK. Here the screen answers 64-QAM rather than 256-QAM, because the 256-QAM limit is exactly 3.5 percent and the computed figure sits a hair above it, so the comparison rejects it.",
   "EVM is why cheap transmitters cannot run 256-QAM, why factory tests demand it stays under a limit before a device ships, and why it degrades when an amplifier is pushed past its rating, dragging the device top speed down with it."
  ]
 },
 "21": {
  "ar": [
   "لما تبعت رموز ورا بعض، كل رمز مش بينتهي عند حدّه: النبضة بتفضل شوية في الرمز اللي بعده، وده اللي بنسميه تداخل بين الرموز، ISI. الحل إنك تستخدم شكل نبضة اسمه جيب التمام المرتفع، ومعاها معامل اسمه α بيحدد قد إيه النبضة حادة: كل ما α يصغر النبضة تضيق والنطاق يقل، بس ذيولها تطول وتبقى حساسة للتوقيت. مخطط العين هو تراكب كل الرموز فوق بعض في فترة واحدة، فبتشوف بعينك هل فيه هامش قرار ولا لأ.",
   "مخطط العين شبه رسم القلب: جهاز القلب بيرسم نفس النبضة مرة ورا مرة، فبتطلع شكل متكرر فيه فتحة في النص. لو الفتحة واسعة ونضيفة، النبضة سليمة؛ ولو الفتحة بقت ضيقة أو مسدودة، يبقى فيه خلل. هنا الخلل مش في القلب، هو في الإشارة.",
   "عند α = 0.35، النطاق المطلوب = معدل الرمز × (1 + α) ÷ 2 = 1 × 1.35 ÷ 2 = 0.68، وهو الرقم المكتوب في أول بطاقة، يعني بتاخد 0.68 هرتز لكل رمز في الثانية. وفتحة العين بتبقى 84% من الارتفاع الكامل، يعني لسه فيه هامش 16% للضوضاء. وامتداد الذيل 2.9 مرة زمن الرمز، وده معناه إن النبضة بتأثر على حوالي تلات رموز بعدها، وعشان كده التوقيت لازم يكون دقيق. ولو رجّعت α لصفر، النبضة تبقى مثالية على الورق ومستحيلة التنفيذ في الواقع.",
   "كل مودم في العالم بيتصمم بالشكل ده: اختيار α هو مقايضة بين النطاق وسهولة التنفيذ، والمرشّح اللي بيطبقها هو اللي بيفرّق بين مودم بيشتغل ومودم بيرمي أخطاء على سرعة عالية."
  ],
  "en": [
   "When symbols follow one another, each one does not end neatly at its boundary: the pulse lingers into the next symbol, and that is inter-symbol interference, ISI. The cure is a pulse shape called raised cosine, with a parameter alpha that sets how sharp it is: a small alpha gives a narrow pulse and a narrow spectrum but long tails that are sensitive to timing. The eye diagram overlays every symbol on one period, so you can see whether a decision margin exists.",
   "An eye diagram is like a heart trace: the monitor draws the same beat over and over and a shape with an opening appears. A wide clean opening means a healthy beat; a narrow or closed one means trouble. Here the trouble is in the signal, not the heart.",
   "At alpha 0.35 the required bandwidth is symbol rate times 1 plus alpha over 2, so 1 times 1.35 over 2, which is 0.68, the first tile: 0.68 hertz for each symbol per second. The eye opening stays 84 percent of full height, leaving a 16 percent margin for noise. The tail extends 2.9 symbol periods, meaning a pulse still influences about three symbols after it, which is why timing must be precise. Set alpha to zero and the pulse becomes perfect on paper and impossible to build in practice.",
   "Every modem in the world is designed this way: the choice of alpha trades bandwidth against buildability, and the filter that applies it is what separates a modem that works from one that throws errors at high speed."
  ]
 },
 "22": {
  "ar": [
   "في الإرسال الرقمي فيه سؤال أساسي: كم رمز في الثانية يقدر نطاق معين يستحمل بدون ما الرموز تتداخل؟ نظرية نايكويست بتقول أقصى معدل 2 × عرض النطاق، يعني رمزين لكل هرتز، لكن بشرط نبضة مثالية اسمها sinc مستحيلة التنفيذ لأنها لا نهائية الطول. عشان كده الأنظمة الحقيقية بتستخدم النبضة العملية، والنطاق المطلوب بيبقى عرض النطاق × (1 + α) ÷ 2.",
   "تخيّل ممر في مطار: عدد الناس اللي بيعدّوا في الثانية بيتحدد بعرض الممر. لو حاولت تمرر أكتر، الكتفين بيتخبطوا، وده بالظبط التداخل بين الرموز. المعامل α هو عرض شريط إضافي على جنب الممر عشان الناس تمشي مرتاحة.",
   "عند 20 ميجاهرتز وα = 0.2، الشاشة بتحسب معدل الرمز = 2 × 20 ÷ 1.2 = 33.3 مليون رمز في الثانية، والكفاءة 1.67 رمز لكل هرتز، يعني إنت خسرت 20% من الحد النظري مقابل نبضة قابلة للتنفيذ. والبطاقة التالتة بتضرب معدل الرمز في 6، لأن 64-QAM بيحمل 6 بتات في الرمز، فبتطلع 200 ميجابت في الثانية. لاحظ الفرق: معدل الرمز 33.3، ومعدل البت 200، والفرق ده هو اللي بيلخبط الناس لما بيتكلموا عن سرعات.",
   "الفكرة دي هي اللي بتحدد كام قناة تقدر تحطها في نطاق معين، وليه شبكات 5G بتستخدم قنوات 100 ميجاهرتز عشان توصل لسرعات جيجا، وليه كل زيادة في السرعة بتحتاج نطاق أوسع أو ترتيب تضمين أعلى."
  ],
  "en": [
   "Digital transmission starts with a basic question: how many symbols per second can a given bandwidth carry before the symbols run into each other? The Nyquist theorem says at most twice the bandwidth, two symbols per hertz, but only with an ideal pulse called sinc, which cannot be built because it is infinitely long. Real systems use a practical pulse, and the bandwidth they need becomes the symbol rate times 1 plus alpha over 2.",
   "Picture an airport corridor: how many people pass each second is set by its width. Push more through and shoulders collide, which is exactly inter-symbol interference. The parameter alpha is a little extra lane at the side so people walk comfortably.",
   "At 20 MHz with alpha 0.2 the screen computes the symbol rate as twice 20 divided by 1.2, so 33.3 million symbols per second, and an efficiency of 1.67 symbols per hertz, meaning 20 percent of the theoretical ceiling is spent to get a pulse you can actually build. The third tile multiplies the symbol rate by 6, because 64-QAM carries 6 bits per symbol, giving 200 Mbit/s. Note the difference between a symbol rate of 33.3 and a bit rate of 200: that gap is what confuses people when speeds are quoted.",
   "This is what decides how many channels fit into a slice of spectrum, why 5G uses 100 MHz channels to reach gigabit speeds, and why every speed increase needs either more bandwidth or a higher modulation order."
  ]
 },
 "23": {
  "ar": [
   "OFDM بيقسّم النطاق الواسع لعشرات أو مئات الحوامل الضيقة، كل واحد بيحمل رموز بطيئة، والرموز البطيئة أسهل في مقاومة الامتداد اللي بتعمله المباني. الحوامل متباعدة بمسافة = 1 ÷ زمن الرمز المفيد، والمسافة دي بالظبط بتخلّي طيف كل حامل يعدي بصفر عند مركز الحوامل اللي جنبه. ده معنى كلمة متعامدة: الحوامل مش متباعدة في الفراغ، لكن عند لحظة القياس كل واحد مش شايف التاني.",
   "تخيّل أوركسترا: كل آلة بتعزف نغمة مختلفة في نفس الوقت، ومحدش بيغطي على التاني لأن كل نغمة ليها مكان محدد في السلم الموسيقي. لو أي آلة نشزت عن مكانها شوية، النغمات تتداخل ويبقى فيه نشاز، وده اللي بيحصل في OFDM لما التردد يزيح.",
   "عند زمن رمز مفيد 66.7 ميكروثانية، التباعد = 1 ÷ 66.7 ميكرو = 15 كيلوهرتز، وهو نفس الرقم اللي في شبكات LTE. والبطاقة الأولى بتقيس تداخل الحوامل: عند إزاحة صفر بتطلع سالب ما لا نهاية، يعني مفيش تداخل خالص لأن الطيف بيعدي بصفر عند الجيران. حرّك الإزاحة لـ0.1 من التباعد، هتلاقي التداخل طلع رقم حقيقي، وده اللي بيخلي المستقبل يغلط. والرسم بيوضح 8 حوامل بس للعرض، لكن المبدأ نفسه في 1200 حامل في الشبكة الحقيقية.",
   "OFDM هو اللي شغال في الواي فاي والـ4G والـ5G والبث التلفزيوني الرقمي، لأن حسابات القناة فيه بتبقى بسيطة على الرغم من إنه معقّد على الورق. وعيبه الأساسي إنه بيحتاج تزامن تردد وتوقيت دقيق جدًا، وأي انحراف بيطلع على شكل تداخل بين الحوامل."
  ],
  "en": [
   "OFDM splits a wide channel into tens or hundreds of narrow carriers, each carrying slow symbols, and slow symbols resist the smearing that buildings cause. The carriers are spaced one over the useful symbol time apart, and that spacing makes each carrier spectrum pass through zero exactly at the centre of its neighbours. That is what orthogonal means here: the carriers are not far apart in space, but at the sampling instant none of them sees the others.",
   "Think of an orchestra: every instrument plays a different note at the same time and none drowns the others, because each note owns a fixed place in the scale. Let one instrument drift slightly off its place and the notes clash, which is exactly what happens in OFDM when the frequency shifts.",
   "At a useful symbol time of 66.7 microseconds the spacing is one over that, 15 kHz, the same figure LTE uses. The first tile measures inter-carrier interference: at zero offset it reads minus infinity, no interference at all, because each spectrum crosses zero at its neighbours. Move the offset to 0.1 of the spacing and a real interference figure appears, which is what makes a receiver misread. The drawing shows only eight carriers for clarity, while a real network runs twelve hundred.",
   "OFDM is what Wi-Fi, 4G, 5G and digital television use, because it makes the channel arithmetic simple in spite of the complexity on paper. Its weakness is a demand for very accurate frequency and timing synchronisation, and any drift shows up as interference between carriers."
  ]
 },
 "24": {
  "ar": [
   "قبل كل رمز في OFDM، بيتكرر جزء من آخره في بدايته، والجزء ده اسمه البادئة الدورية. وظيفته إنه يمتص امتداد القناة: الرمز اللي قبله بيوصل متأخر شوية بسبب انعكاسات المباني، فالجزء المكرر هو اللي بيستقبل التأخير ده بدل الرمز نفسه، وبكده الحوامل تفضل متعامدة. طول البادئة لازم يكون أكبر من أقصى تأخير في البيئة، وإلا الامتداد يدخل في الرمز ويبوّظ التعامد.",
   "ده زي مكالمة تليفون فيها تأخير: قبل ما تبدأ الجملة الجديدة، بتعيد آخر كلمة من الجملة القديمة عشان اللي بيسمع يظبط نفسه ويعرف إن الجملة خلصت. بتضيّع وقت في التكرار، بس بتضمن إن الكلام اللي بعده يوصل مفهوم.",
   "الشاشة بتحسب الكفاءة = زمن الرمز المفيد ÷ (زمن الرمز المفيد + البادئة). عند 66.7 ميكروثانية رمز و4.7 ميكروثانية بادئة، النسبة 6.6% من الوقت بيروح في البادئة، والكفاءة 93.4%، ومعدل الرموز 14 ألف رمز في الثانية. والبطاقة الأولى بتعرض نسبة البادئة نفسها عشان تشوف التمن. في المدن الكبيرة بيمدّوا البادئة لـ16.7 ميكروثانية، فالكفاءة تنزل لحوالي 80%، والفرق ده هو تمن تغطية أوسع.",
   "كل شبكة محمول بتوازن بين الاتنين: بادئة قصيرة معناها سرعة أعلى بس خلايا أصغر، وبادئة طويلة معناها تغطية أوسع وسرعة أقل. وعشان كده في LTE فيه إعدادان، واحد عادي للمدن وواحد موسّع للخلايا الكبيرة، وفي 5G بيختاروا حسب نوع الخدمة."
  ],
  "en": [
   "Before every OFDM symbol a copy of its tail is placed at its start, and that copy is the cyclic prefix. Its job is to absorb the channel smear: the previous symbol arrives slightly late because of reflections off buildings, and the repeated tail takes that late energy instead of the symbol itself, so the carriers stay orthogonal. The prefix must be longer than the worst delay in the environment, or the smear lands inside the symbol and breaks the orthogonality.",
   "It is like a phone call with a delay: before starting a new sentence you repeat the last word of the old one so the listener can catch up and hear the break. You spend time on the repeat, but you guarantee the next sentence arrives understood.",
   "The screen computes efficiency as useful symbol time over useful plus prefix. At 66.7 microseconds and a 4.7 microsecond prefix, 6.6 percent of the time goes into the prefix, leaving 93.4 percent efficiency and 14 thousand symbols per second. The first tile shows the prefix share itself so you can see the price. In large cities operators stretch the prefix to 16.7 microseconds, dropping efficiency to about 80 percent, and that gap is what buys wider coverage.",
   "Every cellular network balances the two: a short prefix means more speed but smaller cells, a long prefix means wider coverage and less speed. That is why LTE has two settings, a normal one for cities and an extended one for large cells, and why 5G picks per service."
  ]
 },
 "25": {
  "ar": [
   "في DSSS، كل بت مش بيتبعت كنبضة واحدة، بيتضرب في كود طويل من شرائح سريعة، فالإشارة بتنتشر على نطاق أوسع بكتير من معدل البت. النتيجة إن كثافة القدرة بتنزل تحت أرضية الضوضاء، فاللي مش عارف الكود مش شايف غير ضوضاء، وده اللي بيخليها صعبة الاكتشاف والتشويش. المستقبل بيضرب نفس الكود تاني ويجمع، فإشارته بتكبر والتشويش العريض بيتقلّص.",
   "تخيّل إنك عايز تبعت رسالة في قاعة مليانة ناس بتتكلم: بدل ما تصرخ، توزّع الحروف على نغمات كتير وكل واحد عنده ورقة فيها نفس التوزيع. اللي معاه الورقة بس هو اللي يقدر يجمّع الحروف، وأي حد تاني بيسمع دوشة. الكود هو الورقة.",
   "الشاشة بتحسب كسب المعالجة = 10 لوغاريتم (معدل الشريحة ÷ معدل البت). عند 11 مليون شريحة في الثانية و1000 كيلوبت، النسبة 11، والكسب 10.4 dB، وده معناه إن الإشارة بتكبر 11 مرة بعد فك الكود، وده اللي في البطاقة التالتة. والبطاقة التانية بتحسب هامش التشويش: الكسب ناقص نسبة الإشارة للضوضاء المطلوبة وناقص هامش التنفيذ، فبيطلع 4.4 dB، يعني النظام بيستحمل تشويش أقوى من إشارته بـ4.4 dB قبل ما يقطع.",
   "DSSS هو أصل الـCDMA اللي شغّلت شبكات المحمول التالتة، وهو لسه شغال في الـGPS، لأن إشارة الـGPS بتوصل أضعف من الضوضاء والكود هو اللي بيطلعها. ونفس المبدأ في الواي فاي القديم وفي أجهزة عسكرية بتشتغل وسط تشويش متعمّد."
  ],
  "en": [
   "In DSSS each bit is not sent as a single pulse: it is multiplied by a long code of fast chips, so the signal spreads over a channel far wider than the bit rate. The result is that its power density drops below the noise floor, so anyone without the code sees only noise, which makes the signal hard to detect and hard to jam. The receiver multiplies by the same code and integrates, so its own signal grows while broadband interference shrinks.",
   "Imagine sending a message in a hall full of talkers: instead of shouting, you spread the letters across many tones and everyone holds a sheet with the same pattern. Only the person with the sheet can put the letters back together; everyone else hears a crowd. The code is the sheet.",
   "The screen computes processing gain as 10 log of chip rate over bit rate. At 11 million chips per second and 1000 kbit/s the ratio is 11, so the gain is 10.4 dB, meaning the signal grows elevenfold once the code is undone, the third tile. The second tile gives the jamming margin: the gain minus the required signal-to-noise ratio minus an implementation margin, so 4.4 dB, which is how much stronger than its own signal an interferer can be before the link fails.",
   "DSSS is the origin of the CDMA that ran third-generation cellular, and it still runs GPS, where the signal arrives weaker than the noise and the code is what lifts it out. The same idea sits in early Wi-Fi and in military radios working through deliberate jamming."
  ]
 },
 "26": {
  "ar": [
   "FHSS بيشتغل بطريقة تانية: بدل ما يبثّ على نطاق واسع طول الوقت، بيقفز بين ترددات كتير بترتيب شبه عشوائي، والمُرسِل والمستقبل متفقين على نفس الترتيب مقدّمًا. لو حد شوّش جزء من النطاق، الإشارة بتقع في الجزء المشوّش بنسبة صغيرة من الوقت، والباقي بيعدي سليم. النظام بيفضل شغال لأن الخسارة جزئية ومتوزعة، مش مستمرة على نفس التردد.",
   "فكّر في اتنين بيتكلموا في حفلة مزعجة واتفقوا إن كل شوية يغيّروا المكان اللي واقفين فيه: لو حد رفع صوته في ركن معين، هما سايبينه ومشّوا على ركن تاني. المحادثة كلها مش بتقف، بس بيتنقلوا كتير.",
   "عند 1600 قفزة في الثانية، الشاشة بتحسب زمن القفزة = 625 ميكروثانية، وده الرقم اللي في أول بطاقة، وهو نفس معدل بلوتوث الكلاسيك. وبعدين بتحسب عدد القفزات المصابة في الثانية = معدل القفز × نسبة النطاق المشوّش، وعند 15% بيطلع 240 قفزة مصابة في الثانية. والبطاقة التالتة بتحسب نسبة الرموز السليمة، وهي ببساطة 100% ناقص نسبة التشويش، فبتطلع 85%. لاحظ إن الرقم ده مش بيعتمد على قوة التشويش، هو بيعتمد على المساحة اللي بيغطيها، وده معنى المقاومة في FHSS.",
   "بلوتوث، والتليفونات اللاسلكية القديمة، وأجهزة عسكرية كتير، كلها بتستخدم FHSS لأنه بيشتغل وسط تشويش قوي بدون ما يحتاج قدرة إرسال عالية. والتمن إنه معقّد في التزامن: الاتنين لازم يعرفوا نفس الترتيب والوقت بالمللي ثانية."
  ],
  "en": [
   "FHSS works differently: instead of spreading over a wide channel all the time, it hops between many frequencies in a pseudo-random order that transmitter and receiver agree on in advance. If someone jams part of the band, the signal lands in the jammed part only a small fraction of the time and the rest passes cleanly. The link survives because the damage is partial and spread out rather than continuous on one frequency.",
   "Think of two people talking at a noisy party who agree to move to a different corner every few seconds: if someone starts shouting in one corner they leave it and move on. The conversation never stops, it just keeps relocating.",
   "At 1600 hops per second the screen computes a dwell time of 625 microseconds, the first tile, which is exactly the classic Bluetooth rate. It then computes the number of hit hops per second as hop rate times the jammed fraction, which at 15 percent gives 240 hits per second. The third tile gives the share of symbols that survive, simply 100 percent minus the jammed fraction, so 85 percent. Note that this figure does not depend on how strong the jammer is, only on how much spectrum it covers, which is what resilience means here.",
   "Bluetooth, older cordless phones and many military radios use FHSS because it works through strong interference without needing high transmit power. The price is synchronisation complexity: both ends must share the same sequence and the same clock to the millisecond."
  ]
 },
 "27": {
  "ar": [
   "مكتسب الهوائي كلمة مضلّلة: الهوائي مش بيزوّد القدرة، هو بيوزّعها. القدرة الكلية اللي بتدخل السلك هي هي اللي بتطلع، لكن الطبق بيبعتها في اتجاه واحد بدل ما تتبدّد في كل الاتجاهات، فاللي في الاتجاه ده بياخد قدرة أكتر. المكتسب بيتقاس بالنسبة لهوائي مرجعي، ولما نكتبه بـdBi معناه مقارنة بهوائي مثالي بيشع في كل الاتجاهات بالتساوي.",
   "تخيّل مكبّر صوت في ميدان: الصوت اللي بيطلع منه مش أكتر من اللي بيدخله، لكن لما تحطه في بوق، الصوت اللي في اتجاه البوق بيبقى أعلى بكتير واللي على الجناب بيبقى أضعف. نفس الفكرة: الطبق بوق للموجات.",
   "المعادلة على الشاشة: المكتسب = كفاءة الطبق × (π × القطر ÷ الطول الموجي) مربع. عند قطر 1.2 متر و12 جيجاهرتز، الطول الموجي 3 × 10 أس 8 ÷ 12 مليار = 2.5 سنتيمتر، والنسبة π × 1.2 ÷ 0.025 = 151، ومربعها حوالي 22,700، مضروب في كفاءة 0.6 يطلع 13,600، ولوغاريتمه 41.4 dBi. والبطاقة التانية بتحسب الفتحة الفعّالة، يعني المساحة اللي الطبق بيجمّع منها الموجة، وبتطلع 0.68 متر مربع، والبطاقة التالتة عرض الحزمة 70 × الطول الموجي ÷ القطر = 1.46 درجة.",
   "الفكرة دي بتفسّر ليه طبق الأقمار الصناعية في البيت قطره 60 سنتيمتر، والطبق اللي بيستقبل إشارة ضعيفة جدًا في المحطة الأرضية قطره أمتار: الفتحة الكبيرة بتجمّع موجة ضعيفة جدًا، والمكتسب هو الرقم اللي بيعوّض جزء من الفقد الطويل في المسافة."
  ],
  "en": [
   "Antenna gain is a misleading word: an antenna does not add power, it redistributes it. The total power going into the wire is the power that leaves, but a dish sends it in one direction instead of spreading it everywhere, so whatever sits in that direction receives more. Gain is measured against a reference antenna, and writing it in dBi means comparing it with an ideal antenna that radiates equally in all directions.",
   "Think of a megaphone in a square: the sound leaving it is no more than the sound entering it, but with the horn the sound in front is far louder and to the sides much weaker. A dish is a horn for radio waves.",
   "The equation on screen is gain equals dish efficiency times pi times diameter over wavelength, squared. At 1.2 m and 12 GHz the wavelength is 3 times 10 to the 8 divided by 12 billion, so 2.5 centimetres, and pi times 1.2 over 0.025 is 151, whose square is about 22,700; times an efficiency of 0.6 that gives 13,600, whose logarithm is 41.4 dBi. The second tile computes the effective aperture, the area the dish actually collects from, 0.68 square metres, and the third the beamwidth, 70 times wavelength over diameter, 1.46 degrees.",
   "This explains why the satellite dish on a house is 60 centimetres while a ground station collecting a very faint signal has one several metres across: the large aperture gathers a weak wave, and gain is the figure that pays back part of the long path loss."
  ]
 },
 "28": {
  "ar": [
   "المكتسب العالي مش بييجي لوحده: نفس التركيز اللي بيخلّي الإشارة قوية في اتجاه، بيخلّيها تختفي بره زاوية صغيرة. الزاوية دي اسمها عرض الحزمة، وبتتحسب تقريبًا 70 × الطول الموجي ÷ القطر بالدرجات. يعني طبق أكبر أو تردد أعلى = حزمة أضيق = مكتسب أعلى، والاتنين وجهين لعملة واحدة.",
   "ده زي الكشاف في مسرح: لما تركّز الشعاع في بقعة صغيرة، البقعة تبقى ساطعة جدًا، لكن أي حد واقف بره البقعة مش شايف حاجة. الكشاف العريض بينوّر المكان كله بس بخفوت.",
   "عند قطر 3 متر و12 جيجاهرتز، الشاشة بتحسب الطول الموجي 2.5 سنتيمتر، وتحسب الحزمة 70 × 0.025 ÷ 3 = 0.58 درجة، والمكتسب 49.3 dBi. والبطاقة التانية بتحوّل الزاوية دي لمسافة على مدار الأقمار الثابتة: 0.58 درجة على 35,786 كيلومتر بتغطي بقعة قطرها 364 كيلومتر، وهو الرقم المكتوب. يعني طبق على الأرض بيغطي دولة كاملة، وده اللي بيسمح بتقسيم التغطية لبقع وبيع نفس التردد في كل بقعة لوحدها.",
   "الشبكات الكبيرة بتستخدم الفكرة دي حرفيًا: أقمار بتغطية نقطية بدل تغطية شاملة، ونتيجة إن سعة القمر تتضاعف كذا مرة. والتمن إن دقة التوجيه لازم تكون عالية، لأن 0.1 درجة غلط على مسافة 36 ألف كيلومتر معناها عشرات الكيلومترات على الأرض."
  ],
  "en": [
   "High gain does not come free: the same concentration that makes a signal strong in one direction makes it vanish outside a narrow angle. That angle is the beamwidth, roughly 70 times wavelength over diameter in degrees. A bigger dish or a higher frequency means a narrower beam and a higher gain, two faces of one coin.",
   "It is a spotlight on a stage: squeeze the beam into a small patch and that patch is brilliantly lit, while anyone outside it sees nothing. A wide floodlight lights the whole room, faintly.",
   "At 3 m and 12 GHz the screen computes a wavelength of 2.5 centimetres, a beamwidth of 70 times 0.025 over 3, so 0.58 degrees, and a gain of 49.3 dBi. The second tile turns that angle into a distance at geostationary orbit: 0.58 degrees at 35,786 km covers a spot 364 km across, the figure shown. One dish on the ground therefore covers a whole country, which is what allows coverage to be divided into spots and the same frequencies reused in each.",
   "Large networks use exactly this: satellites with spot beams instead of blanket coverage, multiplying capacity several times over. The price is pointing accuracy, since a tenth of a degree of error at 36,000 km lands tens of kilometres away on the ground."
  ]
 },
 "29": {
  "ar": [
   "المصفوفة هي كذا عنصر إشعاع جنب بعض، وكلهم بيشتغلوا في نفس الوقت. مجالاتهم بتتجمع في اتجاهات وتتلاشى في اتجاهات تانية، والنتيجة حزمة ضيقة ومكتسب بيزيد مع عدد العناصر بمقدار 10 لوغاريتم N. وأهم من ده كله إنك تقدر تغيّر اتجاه الحزمة بمجرد تغيير فرق الطور بين العناصر، يعني توجيه إلكتروني في أجزاء من الثانية بدون أي جزء ميكانيكي متحرك.",
   "تخيّل كورس في ميدان: كل واحد بيغني نفس الأغنية، واللي واقف قدامهم بيسمع صوت عالي جدًا، واللي على الجناب بيسمعهم بيلغوا بعض. ولو اتأخر واحد عن التاني بجزء من الثانية، الصوت العالي بيتنقل ناحية تانية.",
   "عند 16 عنصر بتباعد نص الطول الموجي، الشاشة بتحسب المكتسب 10 لوغاريتم 16 = 12 dBi، وعرض الحزمة من المعادلة 0.886 ÷ (عدد العناصر × التباعد) بالراديان، فبتطلع 6.3 درجة. والبطاقة التالتة بتعرض أعلى فص جانبي، وهو مستوى الإشعاع في الاتجاهات الغلط، وبيطلع سالب 13.2 dB لأن توزيع القدرة على العناصر متساوي، وده أقل رقم ممكن؛ لو وزّعت القدرة على الأطراف بشكل مختلف، الفص الجانبي ينزل أكتر على حساب حزمة أعرض شوية.",
   "الهوائيات دي هي أساس 5G والرادار الحديث: البرج بيوجّه الحزمة لكل مستخدم على حدة بدل ما يبثّ في كل الاتجاهات، والقمر الصناعي بيتبع قمر آخر إلكترونيًا بدون ما يتحرك ولا ملليمتر."
  ],
  "en": [
   "An array is several radiating elements side by side working at once. Their fields add in some directions and cancel in others, producing a narrow beam and a gain that rises with the element count as 10 log N. More important than the gain is that changing the phase difference between elements steers the beam electronically in milliseconds, with no moving parts at all.",
   "Think of a choir in a square: everyone sings the same song, the person standing in front hears a very loud sound, and someone off to the side hears them cancel. Delay one singer by a fraction of a second and the loud direction moves elsewhere.",
   "With 16 elements spaced half a wavelength apart, the screen computes the gain as 10 log of 16, so 12 dBi, and the beamwidth from 0.886 over element count times spacing in radians, giving 6.3 degrees. The third tile shows the highest sidelobe, the radiation level in unwanted directions, minus 13.2 dB, because power is spread evenly across elements, which is the best a uniform array does; tapering the power towards the edges lowers the sidelobe at the cost of a slightly wider beam.",
   "These antennas are the basis of 5G and modern radar: a mast points a beam at each user instead of broadcasting everywhere, and a satellite tracks another satellite electronically without moving a millimetre."
  ]
 },
 "30": {
  "ar": [
   "الثنائي القطب هو أبسط هوائي: سلك في نصه تغذية، وطوله نص موجة. شكله بيحدد نمط الإشعاع: أقوى إشعاع في المستوى العمودي على السلك، وصفر تمامًا في اتجاه السلك نفسه، لأن الإلكترونات بتتحرك على طول السلك فمفيش مكوّن إشعاعي في الاتجاه ده. واتجاهيته 1.64، يعني 2.15 dBi، ودي مرجع كل الهوائيات التانية.",
   "فكّر في رشاش مية في نص الحديقة: بيرش في دايرة حواليه، ومفيش مية طالعة لفوق ولا نازلة لتحت. لو غيّرت شكل الرشاش، شكل الرش يتغيّر. الثنائي القطب نفس الحكاية: الإشعاع على شكل حلقة حوالين السلك.",
   "عند طول نص موجة، الشاشة بتحسب الاتجاهية 2.15 dBi وعرض الحزمة 80 درجة في المستوى الرأسي. وكل ما تطوّل السلك لأكثر من نص موجة، النمط بيتقسّم لفصوص جانبية، والطاقة بتتركّز أكتر في المستوى الأفقي، وده اللي بتستغله هوائيات البث الطويلة: بتحط كذا ثنائي فوق بعض فتبقى اتجاهية أفقيًا وقوية في كل الاتجاهات. لاحظ إن الطول اللي على الشاشة نسبي للطول الموجي، مش بالمتر، عشان الأرقام تفضل مفهومة لأي تردد.",
   "الفكرة دي عملية جدًا: لما تمشي في الشارع واللاسلكي بيقطع، غالبًا الهوائي مش في الوضع الصح. والهوائيات على أبراج البث ممدودة رأسيًا عشان تشع أفقيًا في كل الاتجاهات، مش لفوق في السما."
  ],
  "en": [
   "A dipole is the simplest antenna: a wire fed at its centre, half a wavelength long. Its shape sets the radiation pattern: strongest broadside to the wire and exactly zero along the wire, because the electrons move along it and there is no radiating component in that direction. Its directivity is 1.64, which is 2.15 dBi, the reference every other antenna is measured against.",
   "Picture a sprinkler in the middle of a lawn: it sprays in a ring around itself and nothing straight up or straight down. Change the sprinkler and the spray shape changes. A dipole behaves the same way: radiation in a ring around the wire.",
   "At half a wavelength the screen computes a directivity of 2.15 dBi and a beamwidth of 80 degrees in the vertical plane. Lengthen the wire past half a wavelength and the pattern splits into lobes with the energy pressed towards the horizontal, which is what tall broadcast antennas exploit: stacking several dipoles vertically gives horizontal directivity with strength in every direction. The length shown is in wavelengths rather than metres, so the figures stay meaningful at any frequency.",
   "This is practical: when a walkie-talkie drops out as you walk, the antenna is usually not in the right plane. And the antennas on broadcast towers are vertical so they radiate sideways in every direction rather than up into the sky."
  ]
 },
 "31": {
  "ar": [
   "الموجة الكهرومغناطيسية ليها اتجاه للمجال الكهربي، والاتجاه ده اسمه الاستقطاب. لو المجال بيترنح رأسي، الاستقطاب رأسي؛ لو أفقي، أفقي؛ ولو بيلف حوالين محور الحركة، الاستقطاب دايرة. القاعدة الصارمة: هوائي الإرسال والاستقبال لازم يكونوا متوافقين. رأسي مع أفقي = الإشارة تختفي تمامًا، مش تضعف، لأن المكوّن اللي الهوائي بيحسّه بيبقى صفر.",
   "ده زي الفيشة والمقبس: الفيشة مش هتدخل غير في اتجاه واحد، مهما دفعت بقوة. ولو دخلت بالعافية في اتجاه غلط، مفيش كهرباء بتعدّي.",
   "الشاشة بتحسب الفقد من فرق الزاوية: 20 لوغاريتم جيب تمام الزاوية. عند 30 درجة الفرق، جيب التمام 0.866، ولوغاريتمه المضروب في 20 بيطلع سالب 1.2 dB، وهو الفقد. والبطاقة التالتة بتحسب المكوّن المتعامد، يعني الجزء اللي بيضيع في الاتجاه الغلط، وبيطلع 6 dB عند نفس الزاوية، ومعناها إن 75% من القدرة بيروح هدر. والبطاقة التانية بتعرض الحالة اللي ملهاش حل: دايرة مع خطي دايمًا 3 dB، لأن الدايرة بتتقسم لنصين ومهما لفّيت الهوائي بتاخد نص القدرة.",
   "الـGPS بيستخدم استقطاب دايرة عشان الموبايل مائل في إيدك بأي زاوية، ومحطات FM بتبث رأسي عشان هوائي العربية يبقى بسيط، والأقمار الصناعية بتستخدم استقطابين متعامدين على نفس التردد عشان تنقل ضعف البيانات. ولو لاقيت لاسلكي بيقطع، جرّب تلفّه 90 درجة، يمكن المشكلة استقطاب مش مسافة."
  ],
  "en": [
   "An electromagnetic wave has a direction for its electric field, and that direction is its polarisation. If the field swings vertically the polarisation is vertical, horizontally it is horizontal, and if it rotates around the direction of travel it is circular. The rule is strict: transmit and receive antennas must match. Vertical against horizontal gives no signal at all, not a weak one, because the component the antenna senses is zero.",
   "It is a plug and a socket: the plug only goes in one way round, however hard you push, and forced in sideways nothing flows.",
   "The screen computes the loss from the angle difference as 20 log of the cosine. At 30 degrees the cosine is 0.866, whose logarithm times 20 is minus 1.2 dB, the loss shown. The third tile gives the cross-polar component, the share wasted in the wrong direction, 6 dB at that angle, meaning three quarters of the power is thrown away. The second tile shows the case with no cure: circular against linear is always 3 dB, because a circle splits into two halves and whichever way you rotate the antenna you collect half the power.",
   "GPS uses circular polarisation because a phone is tilted at any angle in your hand, FM stations transmit vertically so a car antenna stays simple, and satellites use two orthogonal polarisations on one frequency to carry twice the data. If a handheld radio keeps dropping, try turning it 90 degrees: the problem may be polarisation, not distance."
  ]
 },
 "32": {
  "ar": [
   "الطاقة بين هوائيين مش بتسافر في خط رفيع زي الليزر، هي بتسافر في شكل بيضاوي منتفخ في النص اسمه منطقة فرينل. أول منطقة هي اللي بتحمل أغلب الطاقة، ونصف قطرها في نص المسافة = 17.32 × جذر (المسافة الأولى × المسافة التانية ÷ (التردد × المسافة الكلية))، بالكيلومتر والجيجاهرتز. القاعدة العملية اللي كل مهندس بيشتغل بيها: لازم 60% من نصف القطر ده يبقى خالي من أي عائق، وإلا الفقد يزيد.",
   "تخيّل إنك بتمرر عربية في نفق: مش محتاج النفق يكون بعرض العربية بالظبط، لكن لازم مساحة حوالين العربية وإلا هتخبط. الموجة محتاجة مساحة حوالين خط النظر بالظبط كده، والشجر والمباني اللي بتدخل في المساحة دي بتاكل من الإشارة.",
   "عند مسافة 2 كيلومتر و2.4 جيجاهرتز، الشاشة بتحسب نصف قطر فرينل 7.9 متر، يعني محتاج 4.7 متر خاليين حوالين الخط. والعائق الافتراضي مرتفع 2 متر فوق الخط، فالخلوص بيطلع سالب 25%، يعني العائق دخل جوّه المنطقة. وبعدها المحطة بتحسب فقد الانحراف من نموذج الحافة الحادة، فبيطلع 9.1 dB عند العائق ده، وبيزيد مع كل متر زيادة: 13.2 dB عند 5 متر، و17.3 dB عند 9 متر. يعني العائق كل ما يدخل أكتر، الفقد يزيد خطوة بخطوة، ونفس الرقم بيتكرر في المحطة اللي بعدها اللي بتحسب المعامل بالتفصيل، فالاثنين متوافقين. النموذج نفسه بيفترض حافة حادة مثالية بدون نباتات أو انعكاسات، وده اللي بيفرّقه عن حساب مسار هندسي كامل.",
   "الفكرة دي هي اللي بتحدد ارتفاع الأبراج وأماكنها: برج عالي مش رفاهية، هو اللي بيخلّي 60% من منطقة فرينل خالية من المباني والشجر. ونفس السبب اللي بيخلّي شجرة واحدة في نص المسار بين مبنيين تقطع وصلة مايكروويف كاملة."
  ],
  "en": [
   "Energy between two antennas does not travel in a thin line like a laser; it travels in a bulging ellipsoid called the Fresnel zone. The first zone carries most of the energy, and its mid-path radius is 17.32 times the square root of the two distances divided by frequency times total distance, in kilometres and gigahertz. The working rule every engineer uses: 60 percent of that radius must be clear of obstructions, or the loss grows.",
   "Think of driving a car through a tunnel: the tunnel does not have to be exactly the width of the car, but there must be clearance around it or you scrape. A wave needs clearance around the line of sight in the same way, and trees and buildings inside that space eat into the signal.",
   "At 2 km and 2.4 GHz the screen computes a Fresnel radius of 7.9 m, so it wants 4.7 m clear around the line. The default obstacle sits 2 m above the line, giving a clearance of minus 25 percent, meaning the obstacle is inside the zone. The station then computes the diffraction loss from the knife-edge model: 9.1 dB for that obstacle, rising with every extra metre, 13.2 dB at 5 m and 17.3 dB at 9 m. So the deeper the intrusion, the more loss, step by step, and the same figures appear in the next station, which computes the parameter in detail, so the two agree. The model itself assumes an ideal sharp edge with no vegetation or reflections, which is what separates it from a full path survey.",
   "This is what sets mast heights and positions: a tall tower is not decoration, it keeps 60 percent of the Fresnel zone clear of buildings and trees. It is also why one tree midway between two buildings can kill a whole microwave link."
  ]
 },
 "33": {
  "ar": [
   "لما حافة حادة تقطع المسار، الموجة بتتلوي حولها شوية وبتوصل، لكن أضعف. المعامل ν بيقيس قد إيه الحافة داخلة في منطقة فرينل: لو الحافة تحت خط النظر، ν سالب والفقد صفر تقريبًا؛ لو الحافة على الخط بالظبط، ν = صفر والفقد 6 dB؛ وكل ما ν يزيد الفقد يزيد. المعادلة المستخدمة هي معادلة ITU-R P.526 القياسية اللي بيعتمد عليها مهندسي الميكروويف في العالم كله.",
   "ده زي الشمس وهي بتغيب ورا حيطة: طول ما الحيطة لسه بعيدة عن خط نظرك، الشمس واضحة؛ وأول ما الحافة تدخل في الخط، النور يقل شوية؛ وكل ما الحيطة تغطي أكتر، اللي وراها يبقى أغمق. الحافة نفسها بتعمل ظل ناعم مش حاد، لأن الضوء بيتلوي حوالين الحافة.",
   "الشاشة بتحسب المعامل من ارتفاع الحافة × جذر (2 ÷ الطول الموجي × (1 ÷ المسافة الأولى + 1 ÷ المسافة التانية))، وعند مسافة 2 كيلومتر و2.4 جيجاهرتز، كل متر ارتفاع بيضيف حوالي 0.18 للـν. عند حافة على الخط بالظبط، ν = صفر، والفقد 6 dB، وده الرقم اللي في البطاقة التانية. والفقد الكلي = الفقد الحر 106.1 dB + 6 = 112.1 dB، وده اللي في البطاقة التالتة، لأن الفقد الحر لوحده مش كفاية لما فيه عائق.",
   "المهندس اللي بيركّب هوائي على سطح عمارة بيشوف الحيطة اللي قدامه بنفس الطريقة: كل متر زيادة في الحافة معناه ديسيبلات ناقصة في الإشارة، وساعات الحل أبسط من تغيير الجهاز: ارفع الهوائي مترين لفوق خط الحافة."
  ],
  "en": [
   "When a sharp edge cuts across the path, the wave bends around it a little and still arrives, but weaker. The parameter nu measures how far the edge has pushed into the Fresnel zone: edge below the line of sight gives negative nu and almost no loss, edge exactly on the line gives nu of zero and 6 dB, and the further it intrudes the more loss. The equation used is the standard ITU-R P.526 model that microwave engineers rely on worldwide.",
   "It is the sun setting behind a wall: while the wall is clear of your line of sight the sun is sharp, the moment its edge crosses the line the light dims, and as the wall covers more the far side goes darker. The edge itself casts a soft shadow, because light bends around it.",
   "The screen computes nu as the edge height times the square root of 2 over wavelength times the reciprocal of each distance, and at 2 km and 2.4 GHz each metre of height adds about 0.18 to nu. With the edge exactly on the line nu is zero, so the loss is 6 dB, the second tile. Total loss is the free-space figure, 106.1 dB, plus 6, giving 112.1 dB, the third tile, because free-space loss alone is not enough once something is in the way.",
   "An engineer mounting an antenna on a roof reads the wall opposite in the same way: every metre of edge height costs decibels, and sometimes the fix is simpler than new equipment, just raising the antenna two metres above the edge line."
  ]
 },
 "34": {
  "ar": [
   "في المدينة من غير خط نظر، الإشارة بتوصل من كذا مسار في نفس الوقت، وبعد ما تترد من المباني، سعاتها بتتجمع أو بيلغوا بعض. المحصلة متغيّر عشوائي، وسعته بتتبع توزيع اسمه رايلي، واللي يميّزه إن الانخفاضات العميقة مش نادرة: 20 dB تحت المتوسط بيحصل 1% من الوقت، و30 dB بيحصل 0.1%. يعني مش عطل، ده سلوك طبيعي للقناة.",
   "جرّب تقف في أوضة فيها سماعة وفيها انعكاسات من الحيطة، وحرّك راسك سنتيمتر واحد: الإشارة ممكن تنطفي تمامًا، وحرّك تاني ترجع. المسافة صغيرة جدًا والتغيير كبير، لأن الموجات المباشرة والمرتدة بتتبادل الإلغاء والتدعيم.",
   "عند هبوط 20 dB تحت المتوسط، الشاشة بتحسب احتمال الانقطاع = 1 ناقص ھ أس (سالب مربع النسبة)، وبتطلع 1.00%. والبطاقة التانية بتحسب نفس الحكاية بنظام تنويع بهوائيين، والقاعدة إن الاتنين لازم يسقطوا في نفس اللحظة، فالاحتمال بيبقى مربع الأول، يعني 0.010%. والبطاقة التالتة بتقسم الاتنين فبتطلع تحسّن 101 مرة، وده اللي في الصورة. لاحظ إن التحسّن ده جاي من الاحتمالات، مش من قوة إضافية.",
   "ده اللي بيفسّر ليه الراوتر فيه هوائيين، وليه الموبايل بيفضل شغال في نص العربية، وليه أنظمة البث بتستخدم كذا مستقبل في أماكن مختلفة. والهامش في ميزانية الوصلة بيتحسب أصلًا عشان يغطي التلاشي ده."
  ],
  "en": [
   "In a city with no line of sight, the signal arrives along many paths at once, and after reflecting off buildings its amplitude adds or cancels. The result is a random variable whose amplitude follows the Rayleigh distribution, and what matters about it is that deep fades are not rare: 20 dB below the average happens 1 percent of the time and 30 dB below happens 0.1 percent. That is not a fault, it is normal channel behaviour.",
   "Try standing in a room with a speaker and reflective walls, then move your head one centimetre: the signal can vanish completely, move again and it returns. The distance is tiny and the change is huge, because direct and reflected waves trade between cancelling and reinforcing.",
   "At 20 dB below the average the screen computes the outage probability as 1 minus e to the minus the squared ratio, giving 1.00 percent. The second tile repeats it with two-antenna diversity, where both branches must fade together, so the probability becomes the square of the first, 0.010 percent. The third tile divides one by the other and shows a 101-fold improvement, as in the picture. That gain comes from probability, not from extra power.",
   "This is why a router carries two antennas, why a phone keeps working in the middle of a car, and why broadcast systems use several receivers in different places. The margin in a link budget exists precisely to cover this fading."
  ]
 },
 "35": {
  "ar": [
   "لما المستقبل يتحرك ناحية المُرسِل، الموجات بتوصل أسرع شوية فترددها بيزيد، ولما يبعد التردد بيقل. الإزاحة = السرعة × التردد × جيب تمام الزاوية ÷ سرعة الضوء. المشكلة الحقيقية مش الإزاحة نفسها، هي سرعة تغيّرها: زمن التماسك هو المدة اللي القناة بتفضل فيها شبه ثابتة، وبيتحسب تقريبًا 0.423 ÷ أقصى إزاحة. لو الرمز الواحد أطول من المدة دي، القناة بتتغيّر جوّه الرمز والمستقبل بيتلخبط.",
   "ده بالظبط صوت الإسعاف: وإنت واقف بتبص على العربية، صوت الصفارة بيبقى أعلى وهي جاية، وأوطى وهي ماشية، والفرق ده في النغمة هو اللي بيقولك إنها بتقرب ولا بتبعد. نفس الحكاية بتحصل في الموجات الراديوية.",
   "عند سرعة 100 كم/ساعة، يعني 27.8 متر في الثانية، و2.6 جيجاهرتز، الشاشة بتحسب الإزاحة = 27.8 × 2.6 مليار ÷ 3 × 10 أس 8 = 241 هرتز، وهو الرقم المكتوب. وزمن التماسك = 0.423 ÷ 241 = 1.76 مللي ثانية، والبطاقة التالتة بتحوّله لأقصى معدل رمز = 0.6 ألف رمز في الثانية، يعني الرمز الواحد ما يبقاش أطول من 1.76 مللي ثانية. ولو العربية بقت 150 كم/ساعة، الزمن يقل أكتر، والمعدل المسموح يقل معاه.",
   "ده اللي بيفسّر ليه الاتصال بيضعف في القطر السريع، وليه شبكات الجيل الخامس على ترددات عالية بتعاني أكتر مع السرعة: الإزاحة بتزيد مع التردد، فزمن التماسك بيقل، والرموز لازم تبقى أقصر. وعشان كده برج المحمول على طريق سريع محتاج تصميم مختلف عن برج في حي ساكن."
  ],
  "en": [
   "When a receiver moves towards the transmitter the waves arrive slightly faster and their frequency rises, and as it moves away the frequency falls. The shift is speed times frequency times the cosine of the angle, over the speed of light. The real problem is not the shift but how fast it changes: the coherence time is how long the channel stays roughly constant, about 0.423 divided by the maximum shift. If one symbol lasts longer than that, the channel changes within the symbol and the receiver is lost.",
   "This is exactly the ambulance siren: standing still while the vehicle approaches, the siren sounds higher, and lower as it passes, and that change in pitch is how you know it is coming or going. Radio waves do the same.",
   "At 100 km/h, which is 27.8 m/s, and 2.6 GHz, the screen computes the shift as 27.8 times 2.6 billion divided by 3 times 10 to the 8, so 241 Hz, the figure shown. Coherence time is 0.423 over 241, which is 1.76 milliseconds, and the third tile converts it to a maximum symbol rate of 0.6 thousand symbols per second, so no symbol may last longer than 1.76 ms. Raise the speed to 150 km/h and the time shrinks and the allowed rate with it.",
   "This is why calls break up on a fast train, and why 5G on high bands suffers more with speed: the shift grows with frequency, coherence time shrinks, and symbols must be shorter. That is why a mast beside a motorway is designed differently from one in a quiet neighbourhood."
  ]
 },
 "36": {
  "ar": [
   "في البيئات اللي فيها انعكاسات، الرمز الواحد بيوصل للمستقبل كذا مرة بأزمنة مختلفة، وده اللي بنسميه الامتداد الزمني. لو زمن الرمز أطول من الامتداد، كل رمز بيستقر قبل اللي بعده ومفيش مشكلة. لو الرمز أقصر، الرمز بيدخل في اللي بعده وده التداخل بين الرموز. عندنا رقم بيوصف القناة من الناحية دي اسمه عرض النطاق المتماسك، وبيتحسب 1 ÷ (5 × الامتداد الزمني).",
   "فكّر في قاعة كبيرة فيها صدى: نفس الكلمة بتوصل مرة مباشرة ومرة بعد ارتداد من الحيطة. لو بتتكلم ببطء، اللي بيسمع بيفرّق بين الكلمتين. لو اتكلمت بسرعة، آخر كلمة بتتلخبط في أول اللي بعدها، والصدى بيبقى مشكلة مش ميزة.",
   "عند امتداد زمني 1 ميكروثانية، الشاشة بتحسب عرض النطاق المتماسك = 1 ÷ (5 × 10 أس سالب 6) = 200 كيلوهرتز، وأقصى معدل رمز = 200 ألف رمز في الثانية، وأقصر زمن رمز = 5 ميكروثانية، والتلاتة أرقام مترابطة: واحد ÷ العرض = الزمن. والرقم ده تقريبي مبني على توزيع أُسّي للامتداد، وهو تعريف شائع، لكنه إحصائي مش قياس لقناة معينة.",
   "الفكرة دي هي سبب وجود مُعادِل في شبكات الجيل التاني، وسيب OFDM في الواي فاي والجيل الرابع: بدل ما تصارع الامتداد برمز سريع، تقسم النطاق لحوامل بطيئة كل واحد فيهم أطول من الامتداد. ولما تلاقي مكان زي مصنع فيه حديد كتير، اعرف إن الامتداد فيه كبير وإن السرعة القصوى محدودة حتى لو الإشارة قوية."
  ],
  "en": [
   "In an environment with reflections the same symbol arrives at the receiver several times at different delays, which is the delay spread. If the symbol is longer than the spread, each one settles before the next and nothing goes wrong. If the symbol is shorter, it runs into the next one, which is inter-symbol interference. One number describes the channel from this angle, the coherence bandwidth, computed as 1 over 5 times the delay spread.",
   "Think of a large hall with an echo: the same word arrives once directly and once after bouncing off a wall. Speak slowly and the listener separates the two; speak fast and the end of one word smears into the start of the next, and the echo becomes a problem rather than an effect.",
   "At a 1 microsecond spread the screen computes a coherence bandwidth of 1 over 5 times 10 to the minus 6, so 200 kHz, a maximum symbol rate of 200 thousand per second, and a shortest symbol of 5 microseconds, three linked figures since one divided by the bandwidth gives the time. The figure is an approximation based on an exponential spread profile, a common definition, and it is statistical rather than a measurement of any particular channel.",
   "This is why second-generation networks carried an equaliser, and why Wi-Fi and 4G use OFDM: instead of fighting the spread with very fast symbols, split the channel into slow carriers each longer than the spread. When you are somewhere with heavy steel, such as a factory, expect a large spread and a limited top speed even when the signal is strong."
  ]
 },
 "37": {
  "ar": [
   "قنوات الواي فاي مش أرقام على سلم زي ما الناس بتفتكر: كل قناة محتاجة مساحة 20 ميجاهرتز، والمسافة بين أرقام القنوات 5 ميجاهرتز بس. يعني القناة 1 بتاخد من 2402 لـ2422، والقناة 2 بتبدأ عند 2407، فبتتراكب مع 1 في 15 ميجاهرتز. عشان كده في نطاق 2.4 جيجاهرتز مفيش غير 1 و6 و11 اللي بيقعدوا جنب بعض بدون تراكب، لأن الفرق بين كل واحد والتاني 25 ميجاهرتز.",
   "فكّر في صف كراسي في سينما: كل واحد محتاج يقعد على أربع كراسي عشان يبقى مرتاح. اللي يقعد على كرسي 1 بياخد 1 و2 و3 و4، فاللي جنبه لازم يبدأ من 5. لو قعد على 2، الاتنين هيتزاحموا. القنوات كده بالظبط، والازدحام هنا تداخل.",
   "عند القناة 1، الشاشة بتحسب التردد 2412 ميجاهرتز، والتداخل مع الجيران 100%، لأن فيه تلات قنوات على الأقل بتتراكب معاها، والقنوات غير المتداخلة 3. ولو نقلت للقناة 6، التداخل ينزل والتلاتة تفضل 3، لأن المساحة الكلية 83.5 ميجاهرتز مش بتكفي لأكتر من تلات قنوات نضيفة. في 5 جيجاهرتز الحكاية أحسن بكتير: النطاق أوسع والقنوات 20 و40 و80 و160، فبتلاقي 20 قناة غير متداخلة تقريبًا.",
   "ده اللي بيفسّر ليه الراوتر في عمارة سكنية بيبقى بطيء وسط الليل: كل شقة على نفس القناة، والتداخل بيوصل من الشقق التانية. واختيار القناة الصح بيعمل أكتر من مضاعفة القدرة، لأن القدرة بتزوّد الإشارة والتداخل مع بعض."
  ],
  "en": [
   "Wi-Fi channels are not ticks on a scale as people imagine: each channel needs 20 MHz of room while channel numbers are only 5 MHz apart. Channel 1 occupies 2402 to 2422, channel 2 starts at 2407, so it overlaps channel 1 over 15 MHz. That is why 2.4 GHz has only channels 1, 6 and 11 that sit side by side without overlapping, since each is 25 MHz from the next.",
   "Think of a row of cinema seats where each person needs four seats to sit comfortably. Whoever takes seat 1 occupies 1 to 4, so the next person must start at 5. Sit down at 2 and both are squeezed. Channels work the same way, with interference as the squeeze.",
   "On channel 1 the screen computes a centre frequency of 2412 MHz, interference with neighbours of 100 percent, because at least three channels overlap it, and three non-overlapping channels in the band. Move to channel 6 and the interference drops while the count of three stays, because the whole 83.5 MHz cannot fit more than three clean channels. At 5 GHz the picture is far better: the band is wider and channels come in 20, 40, 80 and 160 MHz, giving roughly twenty non-overlapping ones.",
   "This is why a router in an apartment block crawls at midnight: every flat sits on the same channel and interference arrives from the neighbours. Choosing the right channel does more than doubling the power, because power raises the signal and the interference together."
  ]
 },
 "38": {
  "ar": [
   "درجة MCS هي رقم بيوصف حزمة من القرارات: أي تضمين هيتستخدم، وأي نسبة ترميز للحماية من الأخطاء، وبالتالي كام بت في الثانية. الدرجة 0 هي BPSK بنسبة ترميز نص، وبتدي 6.5 ميجابت على قناة 20 ميجاهرتز. الدرجة 9 هي 256-QAM بنسبة 5/6، وبتدي 86.7. والقفزة الكبيرة مش من القدرة، هي من عرض النطاق وعدد المسارات: عرض 80 ميجاهرتز بيدّي أربع أضعاف، وكل مسار إضافي بيدّي ضعف تاني.",
   "فكّر في طريق سريع: عرض النطاق هو عدد الحارات، وعدد المسارات هو عدد الأدوار لو الطريق مزدوج الطبقات، ودرجة MCS هي نوع العربية. عربية نقل كبيرة بتنقل أكتر في الرحلة، بس محتاجة طريق نضيف، ولو الطريق وحش لازم ترجع لعربية صغيرة.",
   "عند الدرجة 7، وده 64-QAM بترميز 5/6، الشاشة بتبدأ من 65 ميجابت لكل 20 ميجاهرتز، وتضرب في 4 لأن عرض النطاق 80، وفي 2 لأن فيه مسارين، فبتطلع 520 ميجابت في الثانية. والكفاءة الطيفية = 520 ÷ 80 = 6.5 بت لكل هرتز. والبطاقة التالتة بتعرض الحد الأدنى لنسبة الإشارة للضوضاء، وهو 23 dB للدرجة دي، يعني لو الإشارة أضعف، الجهاز هينزل لدرجة أقل أوتوماتيك.",
   "ده اللي بيفسّر ليه العلبة مكتوب عليها 1200 ميجابت وانت بتحمّل بـ300: الرقم المكتوب أعلى درجة في أحسن ظروف، والجهاز بيختار الدرجة اللي القناة سامحة بيها في اللحظة. وقريب من الراوتر بتشوف الدرجات العالية، وبعيد بترجع لدرجات أقل ومعدل أقل."
  ],
  "en": [
   "An MCS index names a bundle of decisions: which modulation, which coding rate for error protection, and therefore how many bits per second. Index 0 is BPSK at rate one half, giving 6.5 Mbit/s on a 20 MHz channel; index 9 is 256-QAM at five sixths, giving 86.7. The big jumps do not come from power but from bandwidth and streams: an 80 MHz channel multiplies by four, and each extra stream doubles again.",
   "Think of a motorway: bandwidth is the number of lanes, streams are extra decks stacked above, and the MCS index is the vehicle. A big lorry carries more per trip but needs clean road, and on a bad road you fall back to a small van.",
   "At index 7, which is 64-QAM with rate five sixths, the screen starts from 65 Mbit/s per 20 MHz, multiplies by 4 for the 80 MHz channel and by 2 for two streams, giving 520 Mbit/s. Spectral efficiency is 520 over 80, so 6.5 bits per hertz. The third tile gives the minimum signal-to-noise ratio for that index, 23 dB, so a weaker signal makes the device drop to a lower index by itself.",
   "This is why a box says 1200 Mbit/s while you download at 300: the printed figure is the top index under perfect conditions, and the device picks whatever the channel allows right now. Near the router you see high indices; far away they fall and the rate with them."
  ]
 },
 "39": {
  "ar": [
   "كل جيل من أجيال المحمول حل مشكلة الجيل اللي قبله. الأول كان صوت تماثلي بس، والتاني حوّله لرقمي وضاف الرسائل، والتالت خلى البيانات معقولة، والرابع خلّى كل حاجة تمر على بروتوكول الإنترنت، والخامس رفع السرعة وقلّل الزمن الكامن جدًا. والمكسب مش جاي من قدرة الإرسال، هو جاي من التضمين الأعلى، والترميز الأقوى، والهوائيات المتعددة، والنطاقات الأعرض.",
   "الحكاية شبه تطور الطرق: أول طريق ترابي لعربية واحدة، وبعدين أسفلت بحارتين، وبعدين طريق سريع بأربع حارات ومداخل، وبعدها طريق مدفوع بلا إشارات مرور. كل خطوة مش بس أوسع، هي كمان أقل توقف. والزمن الكامن هو الإشارات المرور: هو اللي بيفرّق بين طريق سريع وطريق سريع فعّال.",
   "على الإعداد الافتراضي، والجيل الرابع، الشاشة بتعرض ذروة 1,000 ميجابت في الثانية، وزمن كامن 30 مللي ثانية، وكفاءة طيفية 3.5 بت لكل هرتز. والرسم بيحط الأجيال الخمسة على محور لوغاريتمي لأن الفرق بين 2.4 كيلوبت في الأول و20 جيجابت في الخامس مش فرق خطي، هو حوالي سبعة أضعاف بالأس. والزمن الكامن نزل من 300 مللي ثانية في التاني لـ5 في الخامس، وده اللي فتح تطبيقات زي القيادة الذاتية والتحكم الصناعي عن بعد.",
   "الفكرة دي عملية لما تقارن عروض الشركات: السرعة القصوى رقم إعلاني، لكن الزمن الكامن هو اللي بيحدد إذا كانت المكالمة الفيديو هتقطع ولا لأ، والألعاب هتلاج ولا لأ. عشان كده شبكات الجيل الخامس بتتبني في المصانع والملاعب، مش بس للسرعة."
  ],
  "en": [
   "Each mobile generation solved the previous generation problem. The first carried analogue voice, the second went digital and added messaging, the third made data usable, the fourth put everything over internet protocol, and the fifth raised speed and cut latency sharply. The gain does not come from transmit power but from higher modulation, stronger coding, multiple antennas and wider channels.",
   "It is the evolution of roads: a dirt track for one car, then two lanes of asphalt, then a motorway with four lanes and slip roads, then a toll road with no traffic lights. Each step is not only wider, it also stops less. Latency is the traffic lights: it is what separates a fast road from a fast and usable one.",
   "At the defaults, which is the fourth generation, the screen shows a peak of 1,000 Mbit/s, a latency of 30 milliseconds and a spectral efficiency of 3.5 bits per hertz. The chart puts all five generations on a logarithmic axis because the distance from 2.4 kbit/s to 20 Gbit/s is not a linear step but about seven orders of magnitude. Latency fell from 300 ms in the second generation to 5 in the fifth, which is what enabled autonomous driving and remote industrial control.",
   "This matters when comparing operator offers: peak speed is an advertising number, but latency decides whether a video call freezes and whether a game lags. That is why 5G is built inside factories and stadiums, not only for speed."
  ]
 },
 "40": {
  "ar": [
   "قبل ما تختار مكان برج، بتتحسب أول حاجة أقصى فقد مسموح: قدرة الإرسال + مكسب الهوائيين − حساسية المستقبل − الهوامش. الرقم ده هو كل الفقد اللي تقدر تستحمله في المسافة. بعد كده بتحوّله لمسافة بنموذج فقد المسار، وبتحصل على نصف قطر الخلية. ومن نصف القطر بتحسب مساحة الخلية، ومنها عدد المواقع اللي محتاجها لتغطية مدينة.",
   "ده شبه ما تحسب مدى لمبة إنارة في حوش: قوة اللمبة، وكفاءة العاكس، وحساسية عين اللي بيشوف، والمسافة اللي بعدها النور مش كفاية. اللمبة الأقوى بتنوّر دايرة أكبر، لكن الدايرة مش بتكبر بنفس النسبة لأن النور بيقل بمربع المسافة.",
   "عند 46 dBm قدرة و15 dB مكسب وحساسية سالب 104، الشاشة بتحسب أقصى فقد مسموح = 46 + 30 + 104 − 12 = 168 dB، والـ12 دي هوامش التلاشي وتغلغل المباني. بعدين بتحوّل الرقم لمسافة بأس الفقد 3.5، فبتطلع 5.33 كيلومتر. والبطاقة التالتة بتحسب مساحة الخلية بشكل سداسي، وبتطلع 73.9 كيلومتر مربع، لأن الخلايا بتترسم سداسية عشان تتلاصق بدون فراغات.",
   "الرقم ده هو أساس كل خطة شبكة: 6 dB زيادة في الميزانية بتضاعف نصف القطر في الفضاء الحر، وفي المدينة أقل من كده، لأن الأس 3.5 بيخلّي الزيادة تتحول لمسافة أقل. وعشان كده مضاعفة القدرة مش دايماً أرخص من بناء موقع جديد، وكل الحسابات دي بتتعمل قبل ما يتحرك أي حد."
  ],
  "en": [
   "Before a mast site is chosen, the first figure computed is the maximum allowed path loss: transmit power plus both antenna gains minus receiver sensitivity minus margins. That number is all the loss the link can absorb over distance. It is then converted into a distance with a path-loss model, which gives the cell radius, and from the radius comes the cell area and the number of sites needed to cover a city.",
   "It is like working out how far a garden lamp reaches: the lamp power, the reflector quality, how sensitive the viewer eye is, and the distance at which the light stops being enough. A stronger lamp lights a bigger circle, but the circle does not grow in proportion because light falls with the square of distance.",
   "At 46 dBm of power, 15 dB of gain and a sensitivity of minus 104, the screen computes a maximum allowed loss of 46 plus 30 plus 104 minus 12, so 168 dB, where the 12 dB covers fading and building penetration. It then converts that to a distance with a loss exponent of 3.5, giving 5.33 kilometres. The third tile computes the cell area as a hexagon, 73.9 square kilometres, because cells are drawn hexagonal so they tile without gaps.",
   "This figure is the basis of every network plan: 6 dB more in the budget doubles the radius in free space, and less than that in a city, because an exponent of 3.5 turns the same gain into less distance. That is why doubling power is not always cheaper than building a new site, and why all this arithmetic happens before anything is installed."
  ]
 },
 "41": {
  "ar": [
   "الطيف الترددي محدود، فالشبكة الخلوية بتعيد استخدام نفس الترددات في خلايا بعيدة. حجم مجموعة التكرار N هو عدد الخلايا اللي لازم تعدي قبل ما نفس التردد يتكرر. لو N صغير، كل خلية بتاخد ترددات أكتر يعني سعة أعلى، لكن الخلية اللي بتشاركها التردد بتبقى أقرب، فالتداخل بيزيد. المعادلة: نسبة الإشارة للتداخل = (جذر 3N) أس 4 ÷ عدد الخلايا المتداخلة.",
   "تخيّل فندق بيوزّع قنوات تلفزيون على الغرف: لو حطيت نفس القناة في الغرف المتجاورة، الجيران هيتزعجوا؛ فبتوزّعها على الغرف المتباعدة. كل ما تقلل عدد القنوات المتاحة، الغرف المتشابهة تقرب من بعض والتداخل يزيد. والـN هو عدد الغرف في الدورة.",
   "عند N = 7، الشاشة بتحسب (جذر 21) أس 4 ÷ 6 = 73.5، ولوغاريتمه 18.7 dB، وهو الرقم المكتوب. والبطاقة التالتة بتحسب السعة لكل خلية = 100 ÷ 7 = 14.3%، يعني كل خلية بتاخد سُبع الترددات. ولو نزّلت N لـ3، نسبة الإشارة للتداخل تنزل لحوالي 10 dB، والسعة تطلع لـ33%، وده بالظبط المقايضة: سعة أكتر مقابل تداخل أكتر.",
   "ده اللي بيفسّر ليه الشبكات القديمة التماثلية احتاجت N = 7، وشبكات GSM استخدمت 3 أو 4، والـLTE استخدم N = 1 مع تعويض التداخل بتقنيات متقدمة. كل جيل بيقدر يقلل N لأنه بيعرف يتعامل مع التداخل أحسن، وده اللي بيضاعف السعة بدون ترددات جديدة."
  ],
  "en": [
   "Spectrum is limited, so a cellular network reuses the same frequencies in distant cells. The reuse cluster size N is how many cells you must cross before a frequency repeats. A small N gives each cell more frequencies and therefore more capacity, but the cell sharing them sits closer, so interference rises. The relation is signal-to-interference equal to the fourth power of the square root of 3N, divided by the number of interfering cells.",
   "Picture a hotel distributing television channels across rooms: put the same channel in neighbouring rooms and the guests complain, so you spread it out. Fewer channels to go round means the repeats sit closer and interference grows. N is the size of the cycle.",
   "At N equal to 7 the screen computes the fourth power of the square root of 21 divided by 6, which is 73.5, whose logarithm is 18.7 dB, the figure shown. The third tile gives capacity per cell as 100 over 7, so 14.3 percent, meaning each cell holds a seventh of the frequencies. Drop to N equal to 3 and the ratio falls to about 10 dB while capacity rises to 33 percent, which is exactly the trade: more capacity for more interference.",
   "This explains why analogue networks needed N of 7, why GSM managed 3 or 4, and why LTE runs N of 1 with interference cancellation. Each generation tolerates a smaller N because it handles interference better, which multiplies capacity without any new spectrum."
  ]
 },
 "42": {
  "ar": [
   "وإنت ماشي، الموبايل بيراقب إشارة الخلية اللي إنت عليها وإشارة الجيران كلهم. مش بينتقل أول ما جار يبقى أقوى بشعرة، هو بيستنى الجار يبقى أفضل بفارق معين اسمه الحد التفاضلي، ولمدة معينة اسمها زمن التأكيد. الفارق بيمنع الاهتزاز بين خليتين لما الإشارتين متساويين، والزمن بيمنع القرارات المتسرعة. لكن الزمن الطويل معناه تسليم متأخر وانقطاع، والقصير معناه تسليمات كاذبة وتحميل زيادة على الشبكة.",
   "ده شبه ما تغيّر طابور في سوبر ماركت: لو الطابور التاني أسرع بشخص واحد بس، مش هتسيب مكانك وتتنقل، لأنك ممكن تخسر أكتر مما تكسب. لازم الفرق يبقى واضح ويستمر شوية قبل ما تقرر.",
   "الشاشة بتحاكي مسار 3.2 كيلومتر بسرعة 50 كم/ساعة بين أربعة مواقع، مع تلاشي عشوائي مترابط على 20 متر. عند حد تفاضلي 2 dB وزمن تأكيد 160 مللي ثانية، بتطلع 9 تسليمات، منهم 2 كاذبة، والمسافة بين التسليمات 267 متر في المتوسط. ولو زوّدت الزمن لـ640 مللي ثانية، التسليمات الكاذبة تقل بس ممكن يحصل انقطاع، ولو خفّضته لـ40، التسليمات الكاذبة تزيد.",
   "الفكرة دي بتفرّق بين شبكة كويسة وشبكة مزعجة في القطر أو في الشارع: التسليم المتأخر معناه مكالمة بتقطع، والتسليم الكاذب معناه تحميل إضافي على الشبكة ورسائل إشارة كتير. والقيم اللي بتشوفها في الشبكات الحقيقية، 1 لـ3 dB و40 لـ640 مللي ثانية، جاية من التوازن ده."
  ],
  "en": [
   "While you move, the phone watches the serving cell and every neighbour. It does not switch the instant a neighbour is a hair stronger: it waits until the neighbour is better by a margin called hysteresis and stays that way for a set time called time-to-trigger. The margin prevents flapping between two cells of equal strength and the timer prevents hasty decisions. But a long timer means late handover and a dropped call, while a short one means false handovers and extra load on the network.",
   "It is like changing queue at a supermarket: if the other queue is one person faster you do not abandon your place, because you might lose more than you gain. The difference must be clear and must last a while before you move.",
   "The screen simulates a 3.2 km path at 50 km/h past four sites with correlated random fading over 20 m. With 2 dB of hysteresis and a 160 ms timer it produces 9 handovers, 2 of them false, with 267 m between them on average. Raise the timer to 640 ms and false handovers fall but drops become possible; cut it to 40 ms and false handovers climb.",
   "This is the difference between a good network and an annoying one on a train or in a street: a late handover is a call that drops, a false handover is extra load and a flood of signalling. The values used in real networks, 1 to 3 dB and 40 to 640 ms, come from exactly this balance."
  ]
 },
 "43": {
  "ar": [
   "البلوتوث منخفض الطاقة مش بيبعت باستمرار: الجهاز بينام، وبيصحى كل فترة اسمها فاصل الاتصال، بيتبادل حزمة أو أكتر، وبعدين يرجع ينام. الفاصل الطويل بيخلّي البطارية تدوم شهور، لكنه بيزوّد الزمن الكامن ويقلّل المعدل الفعلي، لأن الجهاز مش بيبعت غير لحظات قصيرة جدًا. والعكس صحيح: فاصل قصير معناه استجابة أسرع واستهلاك أعلى.",
   "فكّر في واحد بيصحى كل 30 ثانية يبص على الموبايل ويرجع ينام: بيوفر طاقة كبيرة، لكن لو حد بعت له رسالة، ممكن يستغرق نص دقيقة عشان يشوفها. لو صحى كل ثانية، الرد فوري بس البطارية تخلص بسرعة.",
   "عند فاصل 30 مللي ثانية وحمولة 244 بايت، الشاشة بتحسب المعدل الفعلي = 244 × 8 ÷ 0.03 = 65.1 كيلوبت في الثانية، لأن الحمولة بتتقسم على الزمن الكلي بين الحزم، مش على زمن الإرسال بس. وزمن الإرسال نفسه = 254 بايت × 8 ÷ 2 ميجابت = 1016 ميكروثانية، وده الرقم اللي في البطاقة التالتة، والـ10 بايت الزيادة هي رأس الحزمة. والزمن الكامن على الشاشة 30 مللي ثانية، يعني نص الفاصل تقريبًا في المتوسط.",
   "الاختيار ده قرار تصميم حقيقي: حساس حرارة بيبعت قراية كل ساعة بيختار فاصل طويل، وسماعة أذن بتشغّل فيديو محتاجة فاصل قصير. والحمولة القصوى 251 بايت في BLE 5 موجودة عشان تقلل عدد الحزم، لأن كل حزمة ليها تكلفة زمن ورأس."
  ],
  "en": [
   "Bluetooth Low Energy does not transmit continuously: the device sleeps, wakes at a set connection interval, exchanges one or more packets and sleeps again. A long interval keeps a battery alive for months but raises latency and lowers the effective rate, because the radio is only on for very short moments. A short interval answers faster and drains faster.",
   "Think of someone who wakes every 30 seconds to glance at their phone and goes back to sleep: huge power saving, but a message may wait half a minute to be seen. Wake every second and replies are instant while the battery empties quickly.",
   "At a 30 ms interval and a 244 byte payload the screen computes the effective rate as 244 times 8 over 0.03, so 65.1 kbit/s, because the payload is divided by the whole interval rather than the transmit time. Transmit time itself is 254 bytes times 8 over 2 Mbit/s, so 1016 microseconds, the third tile, where the extra 10 bytes are the packet header. Latency is shown as 30 ms, about half the interval on average.",
   "That choice is a real design decision: a temperature sensor reporting hourly picks a long interval, an earbud streaming video needs a short one. The 251 byte maximum payload in BLE 5 exists to cut the packet count, since every packet costs time and a header."
  ]
 },
 "44": {
  "ar": [
   "LoRa بيستخدم نوع تشكيل اسمه شرائح، والشرائح دي بتتوسّع أكتر مع كل خطوة في عامل الانتشار SF. زيادة SF بمقدار 1 بتضاعف زمن الرمز، وبتضيف حوالي 3 dB في حساسية المستقبل، يعني ضعف المدى تقريبًا. لكن نفس الزيادة بتنصّف المعدل، لأن الرمز بقى أطول والبتات أقل في الثانية. يعني كل خطوة في المدى بتتم بدفعها من السرعة، مش من القدرة.",
   "ده شبه ما تكلم واحد بعيد جدًا في الصحرا: بتتكلم ببطء وبكلمات أقل وبتكرر، عشان تضمن إنه يفهم. لو قرّبت منه، تقدر تتكلم بسرعة عادي. نفس الصوت ونفس القدرة، الفرق في الإيقاع.",
   "عند SF9 وعرض نطاق 125 كيلوهرتز، الشاشة بتحسب زمن الرمز = 2 أس 9 ÷ 125 ألف = 4.10 مللي ثانية، والمعدل = 9 × 125 ألف ÷ 512 × 0.8 = 1758 بت في الثانية، والـ0.8 هي نسبة الترميز. وزمن إرسال 20 بايت بيطلع 185 مللي ثانية، محسوب من عدد الرموز في الحزمة مضروب في زمن الرمز. ولو رفعت SF لـ12، الزمن يبقى 8 أضعاف والمعدل يبقى ثُمن، والمدى يزيد حوالي 9 dB.",
   "LoRa هو اللي بيشغّل حساسات المية والكهرباء والعدادات الذكية في أماكن مفيش فيها تغطية محمول، والبطارية بتدوم سنين مش لأن القدرة عالية، لأن الإرسال قصير ونادر جدًا. والتمن إن الرسالة الواحدة ممكن تاخد ربع ثانية، وده مش مناسب لفيديو ولا لمكالمة."
  ],
  "en": [
   "LoRa uses a modulation called chirp, and the chirps stretch wider with each step of the spreading factor. Raising SF by one doubles the symbol time and adds about 3 dB of receiver sensitivity, roughly doubling range. The same step halves the data rate, because the symbol is longer and fewer bits pass per second. Every step in range is paid for in speed rather than in power.",
   "It is like talking to someone very far away in the desert: you speak slowly, with fewer words and repetition, to be understood. Move closer and you can talk normally. Same voice, same power, different rhythm.",
   "At SF9 and 125 kHz of bandwidth the screen computes the symbol time as 2 to the 9 over 125 thousand, so 4.10 ms, and the rate as 9 times 125 thousand over 512 times 0.8, which is 1758 bit/s, where 0.8 is the coding rate. A 20 byte payload then takes 185 ms, computed from the packet symbol count times the symbol time. Raise SF to 12 and the time becomes eight times longer, the rate an eighth, and the range about 9 dB better.",
   "LoRa runs water, power and smart meters where there is no cellular coverage, and batteries last years not because the power is high but because transmissions are short and rare. The price is that one message can take a quarter of a second, which rules out video or voice."
  ]
 },
 "45": {
  "ar": [
   "NFC وRFID بيشتغلوا بطريقة مختلفة تمامًا عن الواي فاي: مش بيبعتوا موجات بتنتشر في الفضاء، هما بيشتغلوا في المجال المغناطيسي القريب. القارئ بيعمل مجال مغناطيسي متغير بتردد 13.56 ميجاهرتز، والبطاقة بتحوّل جزء من المجال ده لكهرباء تشغّل الشريحة بتاعتها، وبترد بالتعديل على نفس المجال. مفيش بطارية في البطاقة، عشان كده المدى سنتيمترات: شدة المجال بتقل مع مكعب المسافة، والقدرة مع الأس السادس.",
   "ده زي ما تقرّب مغناطيس من مشبك ورق: وهو بعيد مفيش أي تأثير، وأول ما يقرب كفاية المشبك يتحرك. التأثير مش بيتوزّع في المكان، هو موجود بقوة عند التلامس ويختفي بسرعة رهيبة مع البعد.",
   "عند هوائي قطر 4 سنتيمتر وقدرة 1 وات وحساسية بطاقة سالب 10 dBm، الشاشة بتحسب أقصى مدى 8.6 سنتيمتر، والقدرة عند 4 سنتيمتر 10 dBm، والمعدل 424 كيلوبت في الثانية. لاحظ إن المدى بيتحسب من معادلة اقتران مغناطيسي فيها الأس 6، عشان كده مضاعفة قطر الهوائي بتزيد المدى بنسبة صغيرة، ومضاعفة القدرة بتزيده أقل من كده بكتير.",
   "الفكرة دي هي سبب إنك لازم تحط الموبايل على الجهاز بالظبط عشان تدفع، وإن بطاقة الفندق لازم تلمس القارئ. والميزة إن القرب نفسه هو الأمان: حد بعيد مش قادر يقرأ بطاقتك من الشارع، والبطاقة مش محتاجة بطارية فبتفضل شغالة سنين."
  ],
  "en": [
   "NFC and RFID work quite differently from Wi-Fi: they do not radiate waves through space, they work in the near magnetic field. The reader drives a changing magnetic field at 13.56 MHz, the tag converts part of that field into the power that runs its chip, and answers by modulating the same field. There is no battery in the tag, and that is why the range is centimetres: field strength falls with the cube of distance and power with the sixth power.",
   "It is like bringing a magnet near a paper clip: far away nothing happens, and once it is close enough the clip moves. The effect is not spread through space, it is strong at contact and vanishes astonishingly fast with distance.",
   "With a 4 cm coil, 1 W of reader power and a tag sensitivity of minus 10 dBm, the screen computes a maximum range of 8.6 cm, a received power of 10 dBm at 4 cm, and 424 kbit/s. Note that range comes from a magnetic coupling equation carrying the sixth power, which is why doubling the coil diameter buys only a little range and doubling power buys much less.",
   "This is why you must lay the phone exactly on the terminal to pay and why a hotel card has to touch the reader. The short range is also the security: nobody across the street can read your card, and with no battery the tag keeps working for years."
  ]
 },
 "46": {
  "ar": [
   "نظرية أخذ العينات بتقول إنك لازم تاخد عينات بمعدل أكبر من ضعف أعلى تردد في الإشارة، والرقم ده اسمه حد نايكويست. لو الإشارة أعلى من كده، العينات بتطلع شبه إشارة تانية أقل تردد، والإشارة الأصلية بتختفي تمامًا ومش ممكن ترجعها بعد كده. الظاهرة دي اسمها الطي، وهي أخطر مشكلة في الراديو المعرّف بالبرمجيات، لأن أي إشارة قوية بره النطاق بتظهر جوه النطاق كإشارة وهمية.",
   "أشهر مثال هو عجلة العربية في الأفلام: لما كاميرا بتصور 24 صورة في الثانية وعجلة بتلف بسرعة، العجلة بتبان بتلف بالعكس أو واقفة. العين أخدت عينات أقل من اللازم، فشافت حركة مش موجودة. المحوّل نفس الحكاية بالظبط.",
   "عند معدل عينات 40 ميجا عينة في الثانية، حد نايكويست 20 ميجاهرتز. وإشارة على 60 ميجاهرتز: الشاشة بتحسب أقرب مضاعف للمعدل (40)، والفرق 20، فالإشارة بتظهر على 20 ميجاهرتز بالظبط عند الحد، والحالة مطوي، وده اللي مكتوب. ولو غيّرت التردد لـ35، الحالة تبقى سليمة لأن الإشارة أقل من الحد. والبطاقة الأولى بتعرض التردد الظاهر، والتانية الحد، والتالتة الحالة.",
   "الحل في الأجهزة الحقيقية مرشح تمرير منخفض قبل المحوّل بيمنع أي إشارة أعلى من الحد، أو اختيار معدل عينات أذكى بحيث تستفيد من الطي عن قصد وتنزّل إشارة عالية لموقع أقل. ولما تلاقي راديو SDR بيستقبل محطة مش موجودة، اعرف إن أول حاجة تشك فيها هي المرشح، مش البرنامج."
  ],
  "en": [
   "The sampling theorem says you must sample faster than twice the highest frequency in the signal, and that figure is the Nyquist limit. If a signal sits above it, the samples look exactly like a different, lower-frequency signal, and the original is gone for good. The effect is aliasing, and it is the most dangerous problem in software-defined radio, because a strong signal outside the band shows up inside it as a phantom.",
   "The classic example is a car wheel in a film: shoot 24 frames a second and a fast wheel appears to spin backwards or stand still. The eye took too few samples and saw motion that is not there. An analogue-to-digital converter does the same thing.",
   "At 40 million samples per second the Nyquist limit is 20 MHz. For a signal at 60 MHz the screen computes the nearest multiple of the sample rate, 40, takes the 20 MHz difference, and shows the signal landing exactly on 20 MHz, the edge, with the status folded, as displayed. Set the signal to 35 MHz and the status becomes clean because it sits below the limit. The tiles give the apparent frequency, the limit and the status.",
   "Real hardware solves it with a low-pass filter before the converter that blocks anything above the limit, or by choosing a sample rate deliberately so aliasing folds a high signal to a useful low position. When a software radio receives a station that does not exist, suspect the filter before the software."
  ]
 },
 "47": {
  "ar": [
   "المحوّل التناظري الرقمي هو أول حاجة في أي راديو رقمي: بياخد الجهد المتغير باستمرار ويحوّله لأرقام. المدى الكامل للجهد بيتقسّم لدرجات، وعدد الدرجات = 2 أس عدد البتات، فمحوّل 8 بت عنده 256 درجة، و12 بت عنده 4096. الخطأ بين الجهد الحقيقي وأقرب درجة بيتحول لضوضاء، ونسبتها للمدى الكامل = 6.02 × عدد البتات + 1.76 ديسيبل، يعني كل بت إضافي بيدّي 6 dB نطاق ديناميكي أكتر.",
   "ده زي المسطرة: مسطرة بالسنتيمتر بتقيس لحد السنتيمتر، ومسطرة بالملليمتر بتقيس أدق. الفرق إن المسطرة الأدق بتخليك تشوف التفاصيل الصغيرة، لكن لو المسافة أطول من المسطرة نفسها مش هتقدر تقيسها، ولازم تقرّب.",
   "عند 12 بت، الشاشة بتحسب نسبة الإشارة للضوضاء = 6.02 × 12 + 1.76 = 74.0 dB، وهو الرقم المكتوب. وأرضية الضوضاء = المدى الكامل ناقص النسبة، وعند مدى 5 dBm بتطلع سالب 69 dBm، يعني أقل إشارة المحوّل يقدر يميّزها وسط إشارة قوية. والبطاقة التالتة بتعرض المدى الديناميكي، وهو نفسه الرقم 74 dB، ومعناه الفرق بين أقوى إشارة وأضعف إشارة يقدر المحوّل يشيلهم في نفس الوقت.",
   "الرقم ده هو السبب إن راديوهات SDR بتستخدم 12 لـ16 بت: 8 بت معناها 50 dB بس، فأي إشارة قوية قريبة (محطة FM أو برج محمول) بتخنق الإشارة الضعيفة اللي إنت عايز تسمعها. والحل العملي إنك تقلل المكتسب قبل المحوّل، عشان أقوى إشارة ما تملأش المدى كله وتضيّع التفاصيل الصغيرة."
  ],
  "en": [
   "The analogue-to-digital converter is the first block of any digital radio: it takes a continuously changing voltage and turns it into numbers. The full voltage range is divided into steps, and the number of steps is 2 to the power of the bit count, so 8 bits give 256 steps and 12 bits give 4096. The error between the real voltage and the nearest step becomes noise, and its ratio to the full range is 6.02 times the bit count plus 1.76 dB, so every extra bit buys 6 dB of dynamic range.",
   "It is a ruler: a ruler marked in centimetres measures to the centimetre and one marked in millimetres measures finer. The finer ruler lets you see small detail, but if the object is longer than the ruler you cannot measure it at all and must round.",
   "At 12 bits the screen computes signal-to-noise as 6.02 times 12 plus 1.76, so 74.0 dB, the figure shown. The noise floor is the full range minus that ratio, which at 5 dBm gives minus 69 dBm: the weakest signal the converter can tell apart in the presence of a strong one. The third tile shows the dynamic range, the same 74 dB, meaning the span between the strongest and weakest signals it can hold at once.",
   "That is why SDRs use 12 to 16 bits: 8 bits give only 50 dB, so any strong nearby signal, an FM station or a cellular mast, drowns the weak one you want. The practical fix is to lower the gain before the converter so the loudest signal does not fill the whole range and hide the small ones."
  ]
 },
 "48": {
  "ar": [
   "في التحليل الطيفي بتشوف القدرة على محور الترددات: إشارة عايزها، وضوضاء على الأرضية، وإشارات تانية في القنوات المجاورة. المستقبل بيرشّح حول قناته، فالمشوّش اللي جوه النطاق بيدخل كامل، واللي بره بيتخفف بحدود المرشح. النسبة اللي بتهم هي C/I، يعني الإشارة على التداخل، وبعد ما تضيف الضوضاء تحصل على SINR، وهو الرقم اللي بيحدد معدل الخطأ فعلًا.",
   "تخيّل واحد بيتكلم جنبك في نفس الغرفة بصوت عالي: تعلّي صوتك شوية، هو كمان هيعلّي، لأن مفيش حاجة تفصلكم. لكن لو هو في أوضة تانية والباب مقفول، المرشح شغال، وصوته بيوصل خافت. ده الفرق بين مشوّش جوه النطاق ومشوّش بره.",
   "عند إشارة سالب 70 dBm ومشوّش سالب 50 dBm على مسافة 3 ميجاهرتز، والمشوّش جوه نطاق 20 ميجاهرتز، الشاشة بتقول النسبة سالب 20 dB، يعني المشوّش أقوى من الإشارة 100 مرة. وSINR بيطلع نفس الرقم تقريبًا لأن المشوّش غالب على الضوضاء. والبطاقة التالتة بتقول «نعم» المشوّش داخل النطاق. ولو حرّكت الإزاحة لـ15 ميجاهرتز، المشوّش يبقى بره النطاق، والنسبة تقفز لأعلى من 40 dB.",
   "الفكرة دي بتفسّر ليه زيادة القدرة مش بتحل مشكلة مشوّش قريب: الاتنين بيكبروا مع بعض. والحل الحقيقي تغيير القناة، أو تحسين المرشح، أو الابتعاد، أو استخدام هوائي موجّه يبعد عن مصدر التداخل."
  ],
  "en": [
   "A spectrum view shows power against frequency: the signal you want, noise along the floor, and other signals in neighbouring channels. The receiver filters around its own channel, so a jammer inside the band enters whole while one outside is attenuated by the filter skirts. The ratio that matters is C over I, carrier to interference, and once noise is added you get SINR, which is what actually sets the error rate.",
   "Imagine someone talking loudly beside you in the same room: raise your voice a little and they raise theirs, because nothing separates you. Put them in the next room with the door shut and their voice arrives faint: the filter is working. That is the difference between an in-band and an out-of-band interferer.",
   "With a signal at minus 70 dBm and a jammer at minus 50 dBm three megahertz away, inside a 20 MHz receive filter, the screen reports a ratio of minus 20 dB, meaning the jammer is a hundred times stronger than the signal. SINR comes out at almost the same figure because the jammer dominates the noise. The third tile says yes, the jammer is in band. Move the offset to 15 MHz and the jammer falls outside, so the ratio jumps above 40 dB.",
   "This is why more transmit power does not fix a nearby interferer: both grow together. The real cures are changing channel, improving the filter, moving away, or using a directional antenna that points away from the interference."
  ]
 },
 "49": {
  "ar": [
   "الرادار بيبعت نبضة، وجزء صغير منها بيرتد من الهدف، والجزء اللي بيرجع أصغر بكتير لأن الفقد حصل مرتين: مرة في الطريق للهدف ومرة في الرجوع. عشان كده القدرة المرتدة بتتناسب مع 1 ÷ المسافة أس 4، مش أس 2 زي أي وصلة عادية. والنتيجة العملية قاسية: مضاعفة مدى الرادار محتاجة 16 ضعف قدرة إرسال، أو 4 أضعاف في مكتسب الهوائي، لأن المكتسب بيدخل في المعادلة مربّع.",
   "تخيّل إنك بتنده على جبل: صوتك بيروح ويرجع، والصدى أضعف بكتير من صوتك الأصلي، ولو الجبل بعيد ضعف المسافة، الصدى مش بيبقى نص القوة، بيبقى جزء صغير جدًا. الرادار نفس الحكاية، بس بالموجات الكهرومغناطيسية.",
   "عند 100 وات قدرة و35 dB مكتسب ومقطع راداري 1 متر مربع و3 جيجاهرتز، الشاشة بتحسب المدى الأقصى 26.6 كيلومتر من معادلة الرادار: القدرة × المكتسب تربيع × الطول الموجي تربيع × المقطع، مقسومة على (4π) أس 3 × أقل قدرة مكتشفة. والبطاقة التانية بتحسب القدرة الواصلة من هدف على 10 كيلومتر، وبتطلع سالب 93 dBm. والبطاقة التالتة بتعرض تمن مضاعفة المدى، وبيطلع 16 ضعف.",
   "الفكرة دي هي اللي بتفسّر ليه أطباق الرادار كبيرة جدًا وليه مكبّرات القدرة في الرادار غالية: كل زيادة صغيرة في المدى بتتكلف كتير. وعشان كده الرادارات الحديثة بتستخدم مصفوفات هوائيات ضخمة بدل زيادة القدرة، لأن المكتسب بيدخل مربّع."
  ],
  "en": [
   "A radar sends a pulse, a small part of it bounces off the target, and a much smaller part returns, because the loss happened twice: once on the way out and once on the way back. The received power therefore falls with the fourth power of distance rather than the second as in an ordinary link. The practical consequence is brutal: doubling radar range needs sixteen times the power, or four times the antenna gain, because gain enters the equation squared.",
   "Imagine shouting at a mountain: your voice goes out and comes back, the echo is far weaker than your voice, and if the mountain is twice as far the echo is not half as strong but a tiny fraction. A radar behaves the same way with electromagnetic waves.",
   "At 100 W of power, 35 dB of gain, a radar cross-section of one square metre and 3 GHz, the screen computes a maximum range of 26.6 km from the radar equation: power times gain squared times wavelength squared times cross-section, over 4 pi cubed times the minimum detectable power. The second tile gives the power returning from a target at 10 km, minus 93 dBm. The third shows the price of doubling range, sixteen times.",
   "This is why radar dishes are enormous and radar power amplifiers are expensive: every small gain in range costs a great deal. It is also why modern radars use huge antenna arrays instead of more power, since gain enters squared."
  ]
 },
 "50": {
  "ar": [
   "قريب جدًا من الهوائي، اللي بيطلع منه مش موجة منتشرة بالمعنى المعروف، هو مجال مرتبط بالهوائي نفسه، وبعده منطقة انتقالية، وبعد مسافة معينة بس نقدر نتكلم عن نمط إشعاع ثابت ومكتسب معروف. المسافة دي اسمها مسافة فرانهوفر، وبتتحسب 2 × القطر تربيع ÷ الطول الموجي. قبلها، أي قياس للمكتسب أو النمط بيبقى غلط لأنك بتقيس حاجة تانية خالص.",
   "ده شبه ما تبص على لمبة من قريب جدًا: بتحس بالحرارة والنور، لكن مش شايف شكل الإضاءة ولا الدايرة اللي بتنوّرها. لما تبعد كفاية، تبدأ تشوف الدايرة الحقيقية. القرب بيمنعك من رؤية النمط.",
   "عند قطر 1.2 متر و12 جيجاهرتز، الشاشة بتحسب الطول الموجي 2.5 سنتيمتر، ومسافة فرانهوفر = 2 × 1.44 ÷ 0.025 = 115.3 متر، والمجال التفاعلي القريب = 0.62 × جذر (القطر تكعيب ÷ الطول الموجي) = 5.16 متر. والمكتسب 41.4 dBi، وهو نفس رقم محطة المكتسب لأن المعادلة واحدة، لكن هنا الفايدة إنك تعرف إمتى القياس يبقى صحيح.",
   "الفكرة دي عملية في المعامل: قياس طبق كبير محتاج غرفة ضخمة أو موقع في الفضاء الحر، ومحطات الاختبار بتبني أبراج على مسافات عشرات الأمتار. ولما تلاقي أرقام مكتسب غريبة في تقرير قياس، أول حاجة تسأل عنها هي المسافة اللي اتقاس عليها."
  ],
  "en": [
   "Very close to an antenna what leaves it is not a radiating wave in the usual sense but a field bound to the antenna itself, then a transition region, and only beyond a certain distance can you speak of a fixed radiation pattern and a known gain. That distance is the Fraunhofer distance, 2 times diameter squared over wavelength. Measure gain or pattern before it and you are measuring something else entirely.",
   "It is like looking at a lamp from a few centimetres away: you feel the heat and the light but you cannot see the shape of the illumination or the circle it lights. Step back far enough and the real circle appears. Being close prevents you from seeing the pattern.",
   "At 1.2 m and 12 GHz the screen computes a wavelength of 2.5 centimetres, a far-field distance of 2 times 1.44 over 0.025, so 115.3 m, and a reactive near field of 0.62 times the square root of diameter cubed over wavelength, 5.16 m. The gain is 41.4 dBi, the same figure as the gain station because the equation is the same, but here the point is knowing when a measurement is valid.",
   "This matters in the lab: measuring a large dish needs an enormous chamber or an outdoor range, and test facilities build towers tens of metres apart for that reason. When a measurement report shows a strange gain figure, the first question is how far away it was measured."
  ]
 },
 "51": {
  "ar": [
   "فئة المدار بتتحدد بارتفاعه، والارتفاع بيحدد كل حاجة تانية: الجاذبية بتضعف مع البعد، فالسرعة المطلوبة للبقاء في المدار تقل، لكن المسافة أطول فالدورة تزيد. المدار المنخفض من 400 لـ2000 كيلومتر بسرعة حوالي 7.7 كم/ث ودورة من 90 لـ127 دقيقة. المدار المتوسط زي GPS على 20,200 كيلومتر بدورة 12 ساعة. والمدار الثابت على 35,786 كيلومتر بدورة يوم كامل. والمدار البيضاوي الطويل زي مولنيا بيمكث فوق منطقة معينة معظم الوقت.",
   "تخيّل إنك بترمي حجر: لو رميته ببطء بيقع قريب، ولو رميته بسرعة أكبر بيطير أبعد قبل ما يقع. لو رميته بسرعة معينة، مش هيقع خالص، هيبقى بيقع حوالين الأرض وهو دايماً لسه بيسقط. المدار هو السقوط الحر اللي مش بيلحق الأرض.",
   "على الشاشة عند 400 كيلومتر، الدورة 92.4 دقيقة والسرعة 7.67 كم/ث، محسوبة من قانون كبلر الثالث ومن سرعة المدار الدائري. والفرق بين الفئات مش تفصيلة أكاديمية: المدار المنخفض معناه تأخير 5 لـ20 مللي ثانية بس، لكن القمر بيعدي بسرعة فمحتاج مجموعة كبيرة عشان تغطية مستمرة، والمدار الثابت معناه قمر واحد يغطي منطقة بشرط طبق ثابت، بس بتأخير 240 مللي ثانية.",
   "الاختيار بينهم هو اللي بيحدد شكل الخدمة: الإنترنت عبر الأقمار الحديث بيستخدم مدار منخفض عشان التأخير، والبث التلفزيوني بيستخدم المدار الثابت عشان الطبق ما يتحركش، وأقمار الملاحة بتستخدم المتوسط عشان تغطية عالمية بعدد معقول."
  ],
  "en": [
   "An orbit class is set by altitude, and altitude sets everything else: gravity weakens with distance so the speed needed to stay in orbit falls, but the path is longer so the period grows. Low orbit from 400 to 2000 km runs at about 7.7 km/s with a period of 90 to 127 minutes. Medium orbit, such as GPS at 20,200 km, takes 12 hours. Geostationary at 35,786 km takes a full day. A long elliptical orbit such as Molniya loiters over one region for most of its time.",
   "Imagine throwing a stone: throw it slowly and it lands nearby, throw it harder and it flies farther before landing. Throw it at a particular speed and it never lands at all, it keeps falling around the Earth and is always still falling. An orbit is free fall that keeps missing the ground.",
   "At 400 km the screen shows a period of 92.4 minutes and a speed of 7.67 km/s, computed from Kepler third law and the circular orbit speed. The difference between classes is not academic: low orbit means 5 to 20 milliseconds of delay but the satellite crosses quickly and needs a large constellation for continuous coverage, while geostationary means one satellite covering a region with a fixed dish at the cost of 240 ms.",
   "That choice shapes the service: modern satellite internet uses low orbit for latency, television broadcasting uses geostationary so the dish never moves, and navigation satellites use medium orbit for worldwide coverage with a reasonable number of satellites."
  ]
 },
 "52": {
  "ar": [
   "قانون كبلر الثالث بيقول إن مربع زمن الدورة بيتناسب مع مكعب نصف المحور الكبير. يعني مش تقدر تختار أي ارتفاع مع أي دورة: الارتفاع بيحدد الدورة، والدورة بتحدد الارتفاع. المعادلة: الدورة تربيع = 4π تربيع × نصف المحور تكعيب ÷ ثابت الجذب الأرضي. العلاقة دي هي أساس تخطيط كل مجموعة أقمار: عايز دورة 12 ساعة؟ نصف المحور 26,560 كيلومتر. عايز دورة يوم؟ 42,164 كيلومتر.",
   "ده شبه البندول: طول الخيط بيحدد زمن الذبذبة بالظبط، ومش تقدر تغيّر الزمن من غير ما تغيّر الطول. الساعة اللي بتظبط نفسها بالبندول بتعتمد على العلاقة دي، والأقمار كمان.",
   "عند نصف محور 6,770 كيلومتر، الشاشة بتحسب الدورة 92.4 دقيقة والارتفاع 400 كيلومتر، والبطاقة التالتة بتحسب T تربيع ÷ a تكعيب وبتطلع 0.99 × 10 أس سالب 4. الرقم ده ثابت لكل الأقمار حول الأرض، وهو نفسه اللي بيستخدمه مهندسو الأقمار عشان يتحققوا من حساباتهم: أي مدار حوالين الأرض لازم يطلع نفس الرقم، ولو طلع مختلف يبقى فيه غلط في الحساب.",
   "الفكرة دي بتفسّر ليه الأقمار البعيدة بتبان بتتحرك ببطء في السما: دورة أطول معناها حركة زاوية أقل في الثانية. وهي كمان اللي بتحدد كام قمر تحتاج لتغطية الأرض، لأن كل مدار ليه زمن دورته الخاص."
  ],
  "en": [
   "Kepler third law says the square of the orbital period is proportional to the cube of the semi-major axis. You cannot pick any altitude with any period: the altitude fixes the period and the period fixes the altitude. The relation is period squared equals 4 pi squared times semi-major axis cubed over the Earth gravitational constant. It is the basis of every constellation design: want a 12 hour orbit? The semi-major axis is 26,560 km. Want one day? 42,164 km.",
   "It is a pendulum: the length of the string fixes the swing time exactly, and you cannot change the time without changing the length. Pendulum clocks rely on that relation, and so do satellites.",
   "At a semi-major axis of 6,770 km the screen computes a period of 92.4 minutes and an altitude of 400 km, and the third tile computes period squared over axis cubed, giving 0.99 times 10 to the minus 4. That figure is the same for every orbit around the Earth, which is why satellite engineers use it to check their work: any Earth orbit must produce it, and a different value means an arithmetic error.",
   "This explains why distant satellites crawl across the sky: a longer period means less angular motion per second. It also sets how many satellites a constellation needs, because every orbit carries its own period."
  ]
 },
 "53": {
  "ar": [
   "السرعة المدارية هي السرعة اللي عندها قوة الجذب المركزي مساوية لجذب الأرض، يعني القمر بيسقط حوالين الأرض من غير ما يقرب ولا يبعد. المعادلة: السرعة = جذر (ثابت الجذب ÷ نصف القطر). في مدار 400 كيلومتر بتبقى 7.67 كم/ث، يعني حوالي 27,600 كم/ساعة، وفي المدار الثابت بتبقى 3.07 كم/ث لأن نصف القطر أكبر 6.6 مرة.",
   "تخيّل حجر مربوط بخيط وبيلف في دايرة: الخيط الأقصر محتاج لف أسرع عشان يفضل مشدود، والخيط الأطول بيلف ببطء عادي. الجاذبية هنا هي الخيط، والسرعة هي سرعة اللف.",
   "الشاشة بتحسب السرعة من جذر (398,600 ÷ (6,371 + 400)) = 7.67 كم/ث، والدورة من قانون كبلر 92.4 دقيقة، والبطاقة التالتة بتحوّل السرعة لكيلومتر في الساعة، وبتطلع 27,621. لاحظ المفارقة: الوصول لارتفاع أعلى بيحتاج طاقة أكبر بكتير، لكن السرعة في المدار أقل. السبب إن جزء كبير من الطاقة بيروح في رفع القمر نفسه، مش في سرعته.",
   "الفكرة دي بتفسّر ليه محطات الفضاء بتلف حوالين الأرض كل 90 دقيقة، وليه الأقمار المنخفضة بتبان زي نجمة بتتحرك بسرعة في السما، وليه إطلاق قمر للمدار الثابت محتاج صاروخ أكبر بكتير من إطلاق قمر منخفض."
  ],
  "en": [
   "Orbital speed is the speed at which the required centripetal force equals Earth gravity, so the satellite falls around the Earth without approaching or receding. The relation is speed equals the square root of the gravitational constant over the radius. At 400 km that is 7.67 km/s, about 27,600 km/h, and in geostationary orbit it is 3.07 km/s because the radius is 6.6 times larger.",
   "Picture a stone on a string whirled in a circle: the shorter string needs faster whirling to stay taut, the longer one turns slowly. Gravity is the string and the speed is the whirl.",
   "The screen computes speed from the square root of 398,600 over 6371 plus 400, which is 7.67 km/s, the period from Kepler law as 92.4 minutes, and the third tile converts to kilometres per hour, 27,621. Note the paradox: reaching a higher altitude needs far more energy while the orbital speed is lower, because much of the energy goes into lifting the satellite rather than speeding it up.",
   "This is why space stations circle the Earth every 90 minutes, why low satellites cross the sky like a fast-moving star, and why launching to geostationary orbit needs a much larger rocket than launching to low orbit."
  ]
 },
 "54": {
  "ar": [
   "سرعة الإفلات هي السرعة اللي عندها الطاقة الكلية للجسم (الحركية + الجهد) تبقى صفر، فالجسم يفضل ماشي للما لا نهاية بدل ما يرجع. المعادلة: سرعة الإفلات = جذر (2 × ثابت الجذب ÷ نصف القطر)، وهي دايمًا أكبر من السرعة المدارية بنسبة جذر 2، يعني 41% زيادة في السرعة، لكن ضعف الطاقة الحركية لأن الطاقة بتتناسب مع مربع السرعة.",
   "ده زي ما ترمي حجر لفوق: بقوة معينة بيرجع، وبقوة أكبر بيطلع أعلى، وفيه قوة معينة الحجر بيفضل طالع ومش بيرجع أبدًا. الفرق بين السرعة اللي تخليك في مدار والسرعة اللي تخليك تفوت مش كبير زي ما الناس بتتخيل، لكن تكلفة الوقود بتكبر بسرعة مع الطاقة.",
   "عند ارتفاع 400 كيلومتر، الشاشة بتحسب سرعة الإفلات 10.85 كم/ث، والسرعة المدارية 7.67، والفرق 3.18 كم/ث. لاحظ إن الفرق مش مضاعف، هو 41% بس، لكن الطاقة المطلوبة بتتضاعف تقريبًا. وعشان كده المهمة للمريخ بتبدأ من مدار أرضي منخفض: أول ما تطلع بره الغلاف الجوي، الجزء الأكبر من الشغل خلص.",
   "الفكرة دي بتفسّر ليه الإطلاق للمدار هو أغلى خطوة، وليه أي مهمة بين الكواكب بتبدأ من مدار منخفض، وليه سرعة الإفلات من القمر صغيرة (2.4 كم/ث) فممكن ترجع منه بصاروخ صغير جدًا مقارنة بالأرض."
  ],
  "en": [
   "Escape velocity is the speed at which a body total energy, kinetic plus potential, is zero, so it keeps going forever instead of falling back. The relation is escape speed equals the square root of twice the gravitational constant over the radius, always larger than orbital speed by the square root of 2, that is 41 percent more speed but twice the kinetic energy, since energy grows with the square of speed.",
   "It is throwing a stone upwards: at some speed it falls back, faster it rises higher, and at one particular speed it keeps going and never returns. The gap between staying in orbit and leaving is smaller than people imagine, but the fuel cost grows fast with energy.",
   "At 400 km the screen computes an escape speed of 10.85 km/s, an orbital speed of 7.67 and a difference of 3.18 km/s. The difference is not a doubling, only 41 percent, yet the energy required roughly doubles. That is why a mission to Mars begins in low Earth orbit: once above the atmosphere, most of the work is already done.",
   "This explains why launch to orbit is the expensive step, why every interplanetary mission starts from low orbit, and why escape speed from the Moon is only 2.4 km/s, so returning from it needs a rocket tiny compared with Earth departure."
  ]
 },
 "55": {
  "ar": [
   "لو عندك متطلب «القمر يعدي فوق نفس المنطقة كل ساعة» أو «يفضل ثابت في السما»، فالدورة هي القرار الأول، والارتفاع بيتبعها بالضرورة، لأن قانون كبلر بيربط الاتنين. المعادلة: نصف المحور = الجذر التكعيبي لـ(ثابت الجذب × (الدورة ÷ 2π) تربيع). الدورة 90 دقيقة معناها ارتفاع منخفض جدًا وسحب هواء قوي، والدورة 12 ساعة معناها 20,200 كيلومتر وهي مدارات الملاحة، والدورة اليوم الفلكي معناها 35,786 كيلومتر وهي المدار الثابت.",
   "ده شبه ما تحجز قطار: لو عايز توصل كل ساعة، فيه خط واحد بيمشي كل ساعة ومساره محدد. مش تقدر تختار التوقيت والمسار كل واحد لوحده، هما مربوطين ببعض.",
   "عند دورة 92 دقيقة، الشاشة بتحسب نصف المحور 6,751 كيلومتر، والارتفاع 380 كيلومتر، والسرعة 7.68 كم/ث. لاحظ إن 92 دقيقة دي أقل من الحد المريح للمدارات المنخفضة، والارتفاع 380 كيلومتر معناها سحب هواء محسوس يخلي القمر ينزل بمرور الوقت ويحتاج صواريخ تصحيح. ولو طلبت 1,436 دقيقة، تحصل على المدار الثابت، لأن دي قيمة اليوم الفلكي بالدقايق.",
   "الفكرة دي هي أول سؤال في أي تصميم مجموعة أقمار: الدورة بتحدد الارتفاع، والارتفاع بيحدد الإطلاق والتغطية والوقود المطلوب للتصحيح. وعشان كده مجموعات الإنترنت بتستخدم دورات منخفضة قصيرة، وأقمار الملاحة بتستخدم دورات متوسطة، وأقمار البث دورات يومية."
  ],
  "en": [
   "If the requirement is that a satellite passes over the same area every hour, or that it stays fixed in the sky, the period is the first decision and the altitude follows necessarily, because Kepler law ties them together. The relation is semi-major axis equals the cube root of the gravitational constant times the period over 2 pi, squared. A 90 minute period means a very low altitude with heavy air drag, 12 hours means 20,200 km and the navigation orbits, and one sidereal day means 35,786 km and geostationary.",
   "It is like booking a train: if you want to arrive every hour, one line runs hourly and its route is fixed. You cannot choose the timetable and the route independently, they are bound together.",
   "At a 92 minute period the screen computes a semi-major axis of 6,751 km, an altitude of 380 km and a speed of 7.68 km/s. Note that 92 minutes is near the practical floor for low orbits, and 380 km means noticeable air drag that slowly pulls the satellite down and needs correction burns. Ask for 1,436 minutes and you get geostationary, because that is the sidereal day in minutes.",
   "This is the first question in any constellation design: the period sets the altitude, and the altitude sets launch cost, coverage and the fuel needed for station keeping. That is why internet constellations use short low periods, navigation uses medium ones, and broadcasting uses daily ones."
  ]
 },
 "56": {
  "ar": [
   "عشان القمر يبان ثابت في السما، لازم دورته تساوي اليوم الفلكي بالظبط، واليوم الفلكي 86,164 ثانية مش 86,400، لأن الأرض بتلف 360 درجة في يوم فلكي، وفي اليوم العادي بتلف شوية أكتر عشان تعوّض حركتها حول الشمس. الدورة دي بتحدد الارتفاع بدقة، وبيطلع حوالي 35,790 كيلومتر فوق خط الاستواء، والفرق بين الرقم ده والرقم الشهير 35,786 هو نصف قطر الأرض المستخدم في الحساب.",
   "ده شبه ما تكون على كاروسيل كبير وبتمشي في اتجاهه بنفس سرعته: بالنسبة للي واقف على الأرض إنت ثابت في مكانك، مع إنك بتلف. القمر الثابت بيعمل نفس الحكاية، هو بيلف، لكن بيلف بنفس سرعة الأرض.",
   "الشاشة بتحسب نصف المحور من الدورة، وبتطلع السرعة 3.07 كم/ث، ونصف قطر التغطية 7,944 كيلومتر، وهو المسافة على سطح الأرض من نقطة تحت القمر لحد آخر نقطة بيشوفها بزاوية ارتفاع 10 درجات. والبطاقة الأولى بتعرض الارتفاع اللي بيتغير لو غيّرت طول اليوم في الشريط، وده يوضح إن الدقة هنا مسألة كيلومترات مش تقريب.",
   "المدار الثابت هو اللي خلّى البث التلفزيوني ممكن: طبق ثابت على السطح مش محتاج يتتبع. لكن عيوبه حقيقية: تأخير 240 مللي ثانية ذهابًا وعودة، وفقد مسار عالي، وصعوبة تغطية خطوط العرض العالية لأن القمر على خط الاستواء، وعدد المواقع فيه محدود ومحكوم باتفاق دولي."
  ],
  "en": [
   "For a satellite to look fixed in the sky its period must equal the sidereal day exactly, and that day is 86,164 seconds rather than 86,400, because the Earth turns 360 degrees in a sidereal day while in an ordinary day it turns slightly more to account for its motion around the Sun. That period fixes the altitude, which works out at about 35,790 km above the equator; the gap from the famous 35,786 comes from the Earth radius used in the arithmetic.",
   "It is riding a large carousel and walking in its direction at its speed: to someone standing on the ground you are fixed in place even though you are moving. A geostationary satellite does exactly that, it turns, but at the same rate as the Earth.",
   "The screen computes the semi-major axis from the period, giving a speed of 3.07 km/s and a coverage radius of 7,944 km, the distance on the ground from the point below the satellite to the last place that sees it at 10 degrees of elevation. The first tile shows the altitude changing as you move the day length, which makes the point that this is a matter of kilometres, not approximation.",
   "Geostationary orbit is what made television broadcasting possible: a fixed dish on a roof with no tracking. Its drawbacks are real too: 240 ms of delay each way, high path loss, poor coverage of high latitudes because it must sit over the equator, and a limited number of slots governed by international agreement."
  ]
 },
 "57": {
  "ar": [
   "الميل المداري هو الزاوية بين مستوى مدار القمر ومستوى خط الاستواء. لو القمر بيلف فوق خط الاستواء بالظبط، ميله صفر، ولو بيلف من قطب لقطب، ميله 90 درجة. ولما ترسم مسار القمر على خريطة الأرض، بتحصل على خط متعرج شبه موجة، وأقصى خط عرض بيوصله المسار ده هو الميل بالظبط. وده اللي بيحدد أي مناطق القمر بيشوفها.",
   "تخيّل كوباية بتحركها على كرة أرضية: لو حركتها في دايرة فوق الخط اللي في النص، الخط بيفضل على خط الاستواء؛ ولو مايلتها، الخط بيطلع وينزل. القمر بيلف في دايرة في الفضاء، والأرض بتلف تحته، فالخط اللي بيترسم على الأرض هو نتيجة الاتنين مع بعض.",
   "عند ميل 51.6 درجة وارتفاع 420 كيلومتر، الشاشة بتحسب أقصى خط عرض 51.6 درجة، والدورة 92.8 دقيقة. والمسار على الخريطة بيطلع متعرج لأن الأرض بتلف حوالي 23 درجة في كل دورة، فكل لفة بتبدأ من مكان مختلف. والاختيار 51.6 مش عشوائي: هو ميل محطة الفضاء الدولية، لأنه بيخليها تعدي فوق أغلب اليابسة المأهولة، وفي نفس الوقت الإطلاق من قاعدة قريبة من خط عرض معين بيبقى أرخص.",
   "الفكرة دي بتحدد نوع المهمة: مدار استوائي لمشاهدة خط الاستواء بس، ومدار قطبي للتصوير والمسح لأن القمر بيغطي شريط جديد كل لفة مع دوران الأرض، وميل متوسط زي محطة الفضاء للوصول لأغلب الدول. وأقمار البث لازم ميل صفر تقريبًا، وإلا الطبق على السطح محتاج يتتبع."
  ],
  "en": [
   "Inclination is the angle between the orbital plane and the equator. A satellite circling directly above the equator has zero inclination; one going pole to pole has ninety degrees. Draw the satellite track on a map and you get a wavy line, and the highest latitude that line reaches is exactly the inclination. That is what decides which regions the satellite can see.",
   "Imagine moving a glass across a globe: run it in a circle along the middle and the line stays on the equator; tilt it and the line rises and falls. A satellite circles in space while the Earth turns beneath it, so the line drawn on the ground is the result of both together.",
   "At 51.6 degrees of inclination and 420 km, the screen computes a maximum latitude of 51.6 degrees and a period of 92.8 minutes. The track on the map zigzags because the Earth turns about 23 degrees during each orbit, so every pass starts somewhere new. The figure 51.6 is not arbitrary: it is the inclination of the International Space Station, chosen so it overflies most inhabited land while launching cheaply from a site near that latitude.",
   "Inclination therefore sets the mission type: equatorial for watching the equator, polar for imaging and survey because each pass covers a new strip as the Earth turns, mid inclination such as the space station to reach most countries. Broadcasting satellites must sit at almost zero inclination, otherwise a dish on a roof would have to track."
  ]
 },
 "58": {
  "ar": [
   "المدار مش لازم يكون دايرة. الشكل البيضاوي بيتوصف برقمين: نصف المحور الكبير a، وهو متوسط البعد، والانحراف e، وهو مقدار مايل المدار عن الدايرة. أقرب نقطة للأرض اسمها الحضيض وبتبقى a × (1 − e)، وأبعد نقطة اسمها الأوج وبتبقى a × (1 + e)، والأرض بتبقى في إحدى البؤرتين مش في المركز. ولما e يزيد، القمر بيقضي وقت أطول قرب الأوج لأنه بيبقى أبطأ هناك.",
   "ده شبه واحد ماشي على جبل: في القمة المبطوحة بيمشي ببطء وبيفضل فترة طويلة فوق، وفي المنحدر بينزل بسرعة وبيعدي بسرعة. القمر في الأوج بيعمل نفس الحكاية: ببطء، وبيقعد فوق نفس المنطقة وقت أطول.",
   "عند نصف محور 26,600 كيلومتر وانحراف 0.74، الشاشة بتحسب الأوج 46,204 كيلومتر والحضيض 6,904 كيلومتر، والدورة 11.96 ساعة. يعني القمر بيبعد لـ46 ألف كيلومتر وبيرجع يقرب لـ6,900، والفارق بينهم حوالي 39 ألف كيلومتر. وده بالظبط وصف مدار مولنيا، اللي بيستخدمه الروس لتغطية خطوط العرض العالية بثلاثة أقمار بس، لأن القمر بيقعد بطيء فوق نصف الكرة الشمالي معظم دورته.",
   "الفكرة دي بتفسّر ليه مش كل الأقمار دايرية: المدار البيضاوي بيسمح بتغطية منطقة معينة بوقت أطول، بس بيكلّف في التصحيح والمناورة، وبيحتاج محطة أرضية تتعامل مع تغيّر المسافة والقدرة. وأقمار الملاحة والبث بتفضل دايرة لأن الثبات أهم من البقاء فوق منطقة."
  ],
  "en": [
   "An orbit does not have to be a circle. An ellipse is described by two numbers: the semi-major axis, the average distance, and the eccentricity, how far the orbit departs from circular. The closest point is perigee at a times 1 minus e, the farthest is apogee at a times 1 plus e, and the Earth sits at one focus rather than the centre. As eccentricity rises the satellite spends more time near apogee, where it moves slowly.",
   "It is someone walking on a mountain: on a broad summit they walk slowly and linger, on the slope they descend fast and are gone. A satellite at apogee does the same: slowly, and it stays over the same region longer.",
   "At a semi-major axis of 26,600 km and an eccentricity of 0.74 the screen computes an apogee of 46,204 km, a perigee of 6,904 km and a period of 11.96 hours. The satellite climbs to 46,000 km and returns to 6,900, a 39,000 km swing. That is precisely a Molniya orbit, which Russia uses to cover high latitudes with only three satellites, because the satellite loiters slowly over the northern hemisphere for most of its orbit.",
   "This is why not every satellite is circular: an ellipse buys dwell time over a chosen region, at the cost of station keeping and manoeuvres, and it needs a ground station that copes with a changing distance and power. Navigation and broadcasting satellites stay circular because steadiness matters more than dwelling."
  ]
 },
 "59": {
  "ar": [
   "في المدار، الطاقة الميكانيكية للقمر ثابتة: مجموع الطاقة الحركية والطاقة الجهدية ما بيتغيّرش. من الحقيقة دي بنطلع معادلة اسمها vis-viva: مربع السرعة = ثابت الجذب × (2 ÷ المسافة الحالية − 1 ÷ نصف المحور الكبير). معناها إن السرعة مش ثابتة على طول المدار البيضاوي: أقصاها في الحضيض لأن القمر قريب والأرض بتشده بقوة، وأدناها في الأوج.",
   "ده زي عربية على مسار فيه مطبات: بتنزل في الوادي بسرعة كبيرة، وبتطلع التل ببطء، لكن الطاقة الكلية تقريبًا ثابتة. الفرق إن العربية بتفقد طاقة في الاحتكاك، والقمر في الفضاء بلا احتكاك، فالتبادل بين السرعة والارتفاع كامل.",
   "عند نصف محور 26,600 وانحراف 0.74، الشاشة بتحسب سرعة الحضيض 10.02 كم/ث وسرعة الأوج 1.50 كم/ث، وفي منتصف المسافة بينهم السرعة 3.87 كم/ث. لاحظ الفرق الهائل: القمر بيبقى أسرع 6.7 مرة في الحضيض. والمساحة المقطوعة في الزمن ثابتة، وده كبلر التاني، ولهذا القمر بيقضي وقت قصير في الجزء السريع ووقت طويل في الجزء البطيء.",
   "الفكرة دي عملية في كل مناورة فضائية: الحرقة اللي بتعملها في الحضيض بتستفيد من السرعة العالية فبتغيّر المدار بأقل وقود، وده أساس مناورات الانتقال بين المدارات وأساس اختيار نوافذ الإطلاق. ومهندسو الأقمار بيستخدموا المعادلة دي كل يوم عشان يحسبوا كمية الوقود المطلوبة."
  ],
  "en": [
   "In orbit a satellite mechanical energy is constant: kinetic plus potential does not change. From that comes the vis-viva equation: speed squared equals the gravitational constant times 2 over the current distance minus 1 over the semi-major axis. The consequence is that speed is not constant on an ellipse: highest at perigee, where the satellite is close and Earth pulls hard, and lowest at apogee.",
   "It is a car on a hilly track: it descends into the valley fast and climbs the hill slowly, while total energy stays roughly the same. The difference is that a car loses energy to friction, while a satellite in vacuum has none, so the trade between speed and height is complete.",
   "At a semi-major axis of 26,600 and an eccentricity of 0.74 the screen computes a perigee speed of 10.02 km/s, an apogee speed of 1.50 km/s, and 3.87 km/s midway. Note the enormous ratio: the satellite moves 6.7 times faster at perigee. Area swept per unit time is constant, Kepler second law, which is why it spends little time in the fast part and much time in the slow part.",
   "This is practical in every space manoeuvre: a burn at perigee exploits the high speed and changes the orbit for the least fuel, which is the basis of transfer orbits and launch window planning. Satellite engineers use this equation daily to work out how much fuel a manoeuvre costs."
  ]
 },
 "60": {
  "ar": [
   "المعدل المتوسط هو عدد الدرجات اللي القمر بيقطعها في الدقيقة، وبيتحسب ببساطة 360 ÷ زمن الدورة بالدقايق. في المدار المنخفض بيطلع حوالي 4 درجات في الدقيقة، يعني لفة كاملة كل 95 دقيقة، و15 لفة في اليوم. الرقم ده هو اللي بيحدد إعادة الزيارة: كل ما اللفات تزيد، القمر بيرجع لنفس المنطقة أكتر في اليوم، وده أساس اختيار ارتفاع أقمار التصوير والاستطلاع.",
   "تخيّل عقارب ساعة على خريطة: عقرب الساعة بيلف مرة كل 12 ساعة، وعقرب الثواني بيلف مرة كل دقيقة، فكل واحد بيغطي نفس النقاط لكن بإيقاع مختلف. القمر المنخفض عقرب ثواني، والقمر الثابت عقرب ساعات.",
   "عند ارتفاع 550 كيلومتر، الشاشة بتحسب الدورة 95.5 دقيقة، والمعدل 3.77 درجة في الدقيقة، واللفات 15.1 في اليوم. ولاحظ إن الرقم مش صحيح تمامًا، لأن الأرض بتلف تحت القمر فالمسار بيتزحزح، والرقم ده هو عدد اللفات في اليوم الشمسي. وفي المدار الثابت، اللفة واحدة في اليوم بالظبط، وده اللي بيخليه ثابت في السما.",
   "اختيار الارتفاع بيتحدد بالأرقام دي: أقمار التصوير بتختار ارتفاع عشان تمر فوق نفس المكان كل كام يوم، وأقمار الطقس بتحتاج تكرار أعلى، ومجموعات الإنترنت بتختار ارتفاعات مختلفة عشان توزّع المرور. والفرق بين 15 لفة ولفة واحدة هو الفرق بين تغطية متكررة وتغطية ثابتة."
  ],
  "en": [
   "Mean motion is how many degrees a satellite covers per minute, simply 360 divided by the period in minutes. In low orbit that is about 4 degrees a minute, one lap every 95 minutes, and 15 laps a day. That figure sets revisit: more laps means the satellite returns to the same area more often, which is what drives the altitude of imaging and reconnaissance satellites.",
   "Picture clock hands on a map: the hour hand goes round once in twelve hours and the second hand once a minute, so each covers the same points at a different rhythm. A low satellite is the second hand, a geostationary one is the hour hand.",
   "At 550 km the screen computes a period of 95.5 minutes, 3.77 degrees per minute and 15.1 laps a day. Note that the number is not exactly whole, because the Earth turns beneath the satellite and the ground track shifts, and this count is against the solar day. In geostationary orbit it is exactly one lap per day, which is what keeps it fixed in the sky.",
   "Altitude choices come from these figures: imaging satellites pick an altitude so they pass over the same place every few days, weather satellites need more repetition, and internet constellations choose different altitudes to spread traffic. The difference between 15 laps and one lap is the difference between repeated coverage and standing coverage."
  ]
 },
 "61": {
  "ar": [
   "عشان توجّه طبق على قمر، محتاج رقمين: زاوية الارتفاع، وهي الزاوية فوق الأفق، والسمت، وهو الاتجاه من الشمال. الحساب هندسة كروية بسيطة: خط عرض المحطة وفرق خط الطول بينها وبين القمر هما اللي بيحددوا الزاويتين. وكل ما بعدت عن خط طول القمر، زاوية الارتفاع تقل، لحد ما تبقى صفر عند حد التغطية، وبعد كده القمر يبقى تحت الأفق.",
   "ده زي ما توجّه كشاف على حاجة في السما: محتاج تعرف هي عالية قد إيه فوق الأفق، وميلها في أي اتجاه. لو عالية، الكشاف بيبص لفوق؛ ولو على الأفق، بيبقى أفقي، ولو ورا الجبل مش هتشوفها خالص.",
   "عند خط عرض 30 درجة وفرق خط طول صفر، يعني المحطة تحت القمر بالظبط، الشاشة بتحسب زاوية الارتفاع 55 درجة، والسمت 180 لأن القمر في الجنوب من نصف الكرة الشمالي، والمسافة المائلة 36,785 كيلومتر. ولو حرّكت فرق خط الطول لـ60 درجة، زاوية الارتفاع تنزل لحوالي 20 درجة، والمسافة تزيد، ولما تزيد أكتر تنزل تحت الأفق.",
   "الفكرة دي عملية في تركيب الدش وفي التخطيط: محطة في خط عرض عالي بتحتاج زاوية ارتفاع صغيرة جدًا، والطبق بيبص شبه أفقي، وده بيخلي الإشارة تعدي في طبقات جو أكتر وتتعرض لمطر وتضاريس. وعشان كده تغطية خطوط العرض العالية بالمدار الثابت ضعيفة، والأنظمة الحديثة بتستخدم مدارات منخفضة أو بيضاوية."
  ],
  "en": [
   "Pointing a dish at a satellite needs two numbers: elevation, the angle above the horizon, and azimuth, the direction from north. The arithmetic is plain spherical geometry: the station latitude and the longitude difference to the satellite fix both angles. The farther you are from the satellite longitude, the lower the elevation, until it reaches zero at the coverage edge, beyond which the satellite is below the horizon.",
   "It is aiming a torch at something in the sky: you need to know how high above the horizon it sits and which way it lies. High and the torch points up, on the horizon it lies flat, behind a hill you will not see it at all.",
   "At 30 degrees latitude and zero longitude difference, meaning the station sits directly under the satellite, the screen computes an elevation of 55 degrees, an azimuth of 180 because the satellite is to the south from the northern hemisphere, and a slant range of 36,785 km. Move the longitude difference to 60 degrees and elevation falls to about 20 degrees while range grows, and further still it drops below the horizon.",
   "This matters for installing a dish and for planning: a station at a high latitude sees a very low elevation, its dish almost horizontal, so the signal crosses more atmosphere and faces rain and terrain. That is why geostationary coverage of high latitudes is poor, and why newer systems use low or elliptical orbits."
  ]
 },
 "62": {
  "ar": [
   "القمر المنخفض بيعدي بسرعة، والمحطة الأرضية عندها دقائق معدودة بس للاتصال في كل مرور. المدة بتتحسب من الزاوية المركزية اللي القمر بيقطعها وإنت شايفه فوق حد ارتفاع أدنى معين: كل ما الحد الأدنى أعلى، المدة تقل، لأن القمر لازم يبقى عالي في السما عشان يتحسب. والمدة الكلية للدورة 95 دقيقة، لكن المرور نفسه دقائق.",
   "ده زي عربية بتعدي قدام بيتك بسرعة على طريق سريع: الفرصة قصيرة، ولازم تكون جاهز قبلها، لأنها مش هتستنى. القمر الثابت هو العكس: واقف قدامك طول اليوم، فتقدر تتصل وقت ما تحب.",
   "عند ارتفاع 550 كيلومتر وحد ارتفاع أدنى 10 درجات، الشاشة بتحسب الزاوية المركزية 15 درجة، ومدة المرور 7.9 دقيقة، وأقصى مدة ممكنة 12.2 دقيقة لو القمر عدّى فوق الرأس بالظبط. والزاوية المركزية هي الزاوية على مركز الأرض بين المحطة والقمر وقت الظهور والاختفاء، ومضروبة في زمن الدورة على 180 درجة بتدي المدة.",
   "الرقم ده هو اللي بيحدد تصميم شبكات الأقمار: محطة أرضية واحدة بتقدر تخدم قمر منخفض 8 دقايق كل 95 دقيقة، فمحتاج محطات كتير موزعة، أو روابط بين الأقمار نفسها عشان تنقل البيانات. والمدار الثابت بيحل المشكلة دي تمامًا، بس بتمن التأخير والتكلفة."
  ],
  "en": [
   "A low satellite crosses quickly and a ground station gets only a few minutes of contact per pass. The duration comes from the central angle the satellite sweeps while it is above a chosen minimum elevation: raise the minimum and the window shrinks, because the satellite must be high in the sky to count. The whole orbit takes 95 minutes, but the pass itself is minutes.",
   "It is a car passing your house on a motorway: the chance is brief and you must be ready beforehand, because it will not wait. A geostationary satellite is the opposite: it stands in front of you all day, so you can talk whenever you like.",
   "At 550 km with a 10 degree minimum elevation the screen computes a central angle of 15 degrees, a pass of 7.9 minutes, and a maximum of 12.2 minutes if the satellite passes directly overhead. The central angle is the angle at the Earth centre between station and satellite at rise and set, and scaled by the period over 180 degrees it gives the duration.",
   "This figure drives constellation design: one ground station can serve a low satellite for eight minutes every 95, so you need many stations spread out, or inter-satellite links to hand data along. Geostationary orbit solves the problem completely, at the cost of delay and price."
  ]
 },
 "63": {
  "ar": [
   "المسافة بين المحطة والقمر مش ثابتة حتى لو القمر ثابت في السما. أقل قيمة لما القمر فوق الرأس بالظبط، وبتساوي ارتفاع المدار، وأكبر قيمة عند الأفق لأنك بتبص عليه من الجناب. الفرق بيكبر مع انخفاض المدار، وهو اللي بيسبب اختلاف التأخير والقدرة المستقبلة في نفس المرور، وده مهم في أنظمة الملاحة والرادار.",
   "ده زي ما تبص على حاجة فوق راسك مقابل حاجة على الأفق: اللي فوق راسك أقرب بكتير من اللي على بعد كيلومترات على الأفق، مع إن الاتنين على نفس المسافة الأفقية تقريبًا من المكان اللي إنت واقف فيه.",
   "عند ارتفاع 35,750 كيلومتر وزاوية ارتفاع صفر، يعني القمر على الأفق، الشاشة بتحسب المسافة المائلة 41,673 كيلومتر، والتأخير 139 مللي ثانية، والزيادة عن المسافة الرأسية 5,887 كيلومتر. والتأخير محسوب بقسمة المسافة على سرعة الضوء، فكل 300 كيلومتر بتضيف مللي ثانية واحدة. ولو رفعت زاوية الارتفاع لـ90، المسافة تنزل لـ35,750 والتأخير لـ119 مللي ثانية.",
   "الفكرة دي بتفسّر ليه التأخير في نفس الشبكة بيختلف من محطة لمحطة، وليه الوصلة على زاوية ارتفاع منخفضة أضعف: المسافة أطول، وفوق كده الجو أكتر. وعشان كده المحطات بتفضّل زوايا ارتفاع عالية، وبتعتبر أي مرور تحت 5 أو 10 درجات مرور ضعيف أو غير مفيد."
  ],
  "en": [
   "The distance between station and satellite is not constant even when the satellite is fixed in the sky. It is smallest when the satellite is directly overhead, equal to the orbit altitude, and largest at the horizon because you are looking at it from the side. The difference grows as the orbit gets lower, and it causes delay and received power to vary within a single pass, which matters for navigation and radar.",
   "It is looking at something directly above your head against something on the horizon: the overhead object is far closer than one kilometres away on the horizon, even though both are roughly the same horizontal distance from where you stand.",
   "At 35,750 km of altitude and zero elevation, the satellite on the horizon, the screen computes a slant range of 41,673 km, a delay of 139 ms, and an extra 5,887 km over the vertical distance. Delay is the range divided by the speed of light, so every 300 km adds one millisecond. Raise the elevation to 90 degrees and the range falls to 35,750 and the delay to 119 ms.",
   "This explains why delay differs from station to station on the same network, and why a low-elevation link is weaker: the path is longer and it crosses more atmosphere. That is why stations prefer high elevations and treat any pass below 5 or 10 degrees as marginal."
  ]
 },
 "64": {
  "ar": [
   "بصمة التغطية هي المساحة على سطح الأرض اللي القمر شايفها بزاوية ارتفاع كافية. بتتحسب من الزاوية المركزية بين النقطة اللي تحت القمر وحدود الرؤية، ونصف القطر على سطح الأرض = نصف قطر الأرض × الزاوية دي بالراديان. القمر المنخفض شايف مساحة صغيرة، وعشان كده محتاج أسطول كبير، والقمر الثابت شايف حوالي خُمس الأرض، وده اللي بيخليه مفيد جدًا.",
   "تخيّل إنك واقف على سلم: من الأرض بتشوف حواليك مساحة صغيرة، وكل ما تطلع درجة أعلى، المساحة اللي تشوفها بتكبر. القمر بيعمل كده بالظبط، بس السلم بتاعه 35 ألف كيلومتر.",
   "عند ارتفاع 550 كيلومتر وحد ارتفاع 10 درجات، الشاشة بتحسب نصف قطر البصمة 1,664 كيلومتر، ومساحة البصمة 8.7 مليون كيلومتر مربع، ونسبة سطح الأرض 1.7%. يعني محتاج حوالي 77 قمر عشان تغطي كل الأرض مرة واحدة، وده الرقم اللي بتطلع بيه المحطة اللي بعدها. ولو رفعت الارتفاع للمدار الثابت، البصمة تكبر لمساحة ضخمة تغطي حوالي خُمس الكرة الأرضية.",
   "الفكرة دي هي أول رقم في أي تصميم مجموعة أقمار: عدد الأقمار × مساحة البصمة = التغطية، والزيادة في الارتفاع بتكبر البصمة لكن بتزوّد التأخير والتكلفة. وعشان كده مجموعات الإنترنت بتختار ارتفاع منخفض وتتحمل عدد كبير من الأقمار، والبث التلفزيوني بيختار قمر واحد عالي."
  ],
  "en": [
   "The footprint is the area of the Earth a satellite can see above a usable elevation. It comes from the central angle between the point below the satellite and the edge of visibility, with the ground radius equal to the Earth radius times that angle in radians. A low satellite sees a small patch and therefore needs a large fleet; a geostationary one sees about a fifth of the Earth, which is what makes it so useful.",
   "Imagine standing on a ladder: from the ground you see a small area around you, and each step up widens the view. A satellite does exactly that, with a ladder 35,000 kilometres tall.",
   "At 550 km and a 10 degree minimum elevation the screen computes a footprint radius of 1,664 km, an area of 8.7 million square kilometres, and 1.7 percent of the Earth surface. That means about 77 satellites to cover the planet once, the figure the next station produces. Raise the altitude to geostationary and the footprint becomes an enormous cap covering roughly a fifth of the globe.",
   "This is the first number in any constellation design: satellites times footprint equals coverage, and raising altitude enlarges the footprint while adding delay and cost. That is why internet constellations choose low altitude and accept huge satellite counts, while broadcasting chooses one high satellite."
  ]
 },
 "65": {
  "ar": [
   "عدد الأقمار المطلوب لتغطية الأرض = مساحة سطح الأرض ÷ مساحة بصمة القمر، مضروب في معامل حوالي 1.3 لتغطية الحواف والتداخل بين البصمات. الرقم ده هو اللي بيفسّر الفرق بين الأنظمة: المدار الثابت محتاج 3 أقمار بس، لكن بتأخير عالي وتغطية ضعيفة للقطبين، والمدار المنخفض محتاج عشرات الأقمار لكن بتأخير 5 مللي ثانية وبتغطية تشمل القطبين.",
   "ده زي شبكة أبراج المحمول: كل برج بيغطي دايرة، وعدد الأبراج بيتحدد بمساحة البلد مقسومة على مساحة الدايرة، مضروبة في هامش عشان المناطق اللي بين الدواير. الأرض كلها نفس الحكاية بس بمقياس أكبر.",
   "عند ارتفاع 550 كيلومتر وحد ارتفاع 10 درجات، الشاشة بتحسب نصف قطر البصمة 1,664 كيلومتر، ومساحة 8.7 مليون كيلومتر مربع، والعدد 77 قمر. والرقم ده نظري بحت: مش بيحسب السعة ولا الطلب ولا إن الأقمار لازم تبقى في مدارات مختلفة عشان ما تتصادمش. المجموعات الحقيقية بتستخدم مئات أو آلاف لأن كل قمر بيخدم عدد محدود من المستخدمين.",
   "الاختيار بينهم تجاري وهندسي في نفس الوقت: قمر واحد على 36 ألف كيلومتر أرخص في الإطلاق لكن تأخيره 240 مللي ثانية، وعشرات الأقمار المنخفضة أغلى بكتير لكن بتدي إنترنت زي الأرضي. وعشان كده شركات مختلفة بتختار حلول مختلفة لنفس المشكلة."
  ],
  "en": [
   "The number of satellites needed to cover the Earth is the surface area divided by the footprint area, multiplied by about 1.3 to cover edges and overlap. That figure explains the difference between systems: geostationary needs three satellites but brings high delay and poor polar coverage, while low orbit needs dozens but delivers 5 ms and covers the poles.",
   "It is a cellular tower grid: each tower covers a circle, and the count is the country area divided by the circle area, with a margin for the gaps between circles. The whole planet works the same way at a larger scale.",
   "At 550 km and a 10 degree minimum elevation the screen computes a footprint radius of 1,664 km, an area of 8.7 million square kilometres, and 77 satellites. That number is purely geometric: it ignores capacity, demand, and the fact that satellites must occupy different planes to avoid collisions. Real constellations use hundreds or thousands because each satellite serves a limited number of users.",
   "The choice is commercial as much as technical: one satellite at 36,000 km is cheaper to launch but carries 240 ms of delay, while dozens of low satellites cost far more and deliver terrestrial-grade internet. That is why different companies pick different answers to the same problem."
  ]
 },
 "66": {
  "ar": [
   "فقد المسار من الأرض للقمر هو نفس معادلة الفضاء الحر، بس المسافة بتغيّر كل حاجة: 36 ألف كيلومتر لوحدها بتضيف حوالي 150 dB، والتردد بيضيف حوالي 60 dB كمان، فالمجموع بيقرب من 206 dB. وده رقم ضخم: معناه إن القدرة بتتقلص لتريليون جزء تقريبًا، والوصلة لازم تعوّضه بقدرة إرسال عالية ومكتسب هوائي عالي وحساسية مستقبل عالية، والتلاتة مكلفين في القمر.",
   "ده زي ما تصرخ على واحد في آخر الشارع: صوتك بيضعف مرتين، مرة وهو رايح ومرة وهو راجع، والمجموع بيخلي الصوت يكاد يختفي. عشان كده الناس بتستخدم تليفون بدل ما تصرخ.",
   "عند 12 جيجاهرتز وارتفاع 35,750 كيلومتر، المسافة من مركز الأرض 42,157 كيلومتر، والشاشة بتحسب الفقد 206.5 dB، والتأخير 140.6 مللي ثانية في اتجاه واحد. والمعادلة هي 32.45 + 20 لوغاريتم المسافة بالكيلومتر + 20 لوغاريتم التردد بالميجاهرتز. والبطاقة التالتة بتعرض التأخير، وده اللي بيتحس في المكالمات: 280 مللي ثانية ذهابًا وعودة، وهو اللي بيخلي الناس تتكلم فوق بعض في المكالمات الفضائية.",
   "الرقم ده هو اللي بيفسّر ليه أطباق الأقمار كبيرة، وليه القمر بيحتاج طاقة شمسية كبيرة، وليه الترددات المنخفضة بتستخدم في الوصلات الصعبة: التردد الأقل بيدّي فقد أقل. وكل ميزانية وصلة فضائية بتبدأ من الرقم ده قبل أي حاجة تانية."
  ],
  "en": [
   "Satellite path loss uses the same free-space equation, but distance changes everything: 36,000 km alone adds about 150 dB and the frequency adds another 60, so the total approaches 206 dB. That is an enormous number: power shrinks to about a trillionth, and the link must make it up with high transmit power, high antenna gain and high receiver sensitivity, all three expensive on a satellite.",
   "It is shouting at someone at the far end of the street: your voice weakens twice, going and coming back, and together the loss nearly silences it. That is why people use a phone instead of shouting.",
   "At 12 GHz and an altitude of 35,750 km the distance from the Earth centre is 42,157 km, and the screen computes a loss of 206.5 dB with a one-way delay of 140.6 ms. The equation is 32.45 plus 20 log of the distance in kilometres plus 20 log of the frequency in megahertz. The third tile shows the delay, which is what callers feel: 280 ms round trip, which is why people talk over each other on satellite calls.",
   "This number explains why satellite dishes are large, why a satellite needs big solar arrays, and why lower frequencies are used on difficult links: a lower frequency loses less. Every satellite link budget starts from this figure before anything else."
  ]
 },
 "67": {
  "ar": [
   "النطاقات اللي بيشتغل عليها الأقمار مش اختيار عشوائي، هي مقايضة. التردد المنخفض زي L وS بيمر من المطر والسحاب ومن جوه المباني، فبيستخدم في الملاحة والهواتف الفضائية، لكن الطول الموجي الكبير بيحتاج هوائيات كبيرة ومفيش عنده نطاق واسع. التردد العالي زي Ku وKa بيدي نطاقات عريضة وهوائيات صغيرة، لكنه بيعاني من المطر ومن امتصاص الأكسجين وبخار الماء.",
   "ده زي اختيار طريق: الطريق السريع بيوصلك بسرعة بس بيتقفل في المطر، والطريق الجانبي بطيء بس مفتوح في كل الأحوال. مفيش طريق مثالي، فيه طريق مناسب لكل حالة.",
   "على النطاق Ku عند 13 جيجاهرتز، الشاشة بتحسب الطول الموجي 2.3 سنتيمتر، والفقد عند المدار الثابت 206 dB من معادلة الفضاء الحر. ولو غيّرت النطاق لـL عند 1.6 جيجاهرتز، الطول الموجي يبقى حوالي 19 سنتيمتر، والفقد يقل بحوالي 18 dB، لكن عرض النطاق المتاح يبقى صغير جدًا والهوائي يبقى كبير.",
   "الفكرة دي بتفسّر ليه طبق الإنترنت الفضائي في البيت صغير وشغال على Ku أو Ka، وليه تليفون الأقمار الصناعية اللي بيتكلم من الصحرا بيستخدم L-band بهوائي صغير بس سرعة بطيئة جدًا، وليه الأنظمة الحديثة بتستخدم Ka لما تكون عايزة سرعات عالية وبتتحمل هامش مطر أكبر."
  ],
  "en": [
   "Satellite bands are not arbitrary choices, they are trade-offs. A low band such as L or S passes through rain, cloud and even into buildings, which is why it carries navigation and satellite phones, but its long wavelength needs large antennas and it has little bandwidth. A high band such as Ku or Ka offers wide channels and small antennas, at the cost of rain and absorption by oxygen and water vapour.",
   "It is choosing a road: the motorway gets you there fast but closes in bad weather, the side road is slow but open in all conditions. No road is ideal, each suits a case.",
   "In Ku at 13 GHz the screen computes a wavelength of 2.3 centimetres and a loss of 206 dB to geostationary orbit from the free-space equation. Switch to L at 1.6 GHz and the wavelength becomes about 19 centimetres and the loss drops by roughly 18 dB, but the available bandwidth is tiny and the antenna must be large.",
   "This explains why the satellite internet dish on a house is small and runs on Ku or Ka, why a satellite phone working from the desert uses L-band with a small antenna and a slow connection, and why modern systems use Ka when they want high speeds and can afford a bigger rain margin."
  ]
 },
 "68": {
  "ar": [
   "قطرات المطر بتمتص وتشتت الموجات القصيرة، وكل ما التردد يعلى، القطرة تبقى قريبة من حجم الطول الموجي فالتأثير يزيد. الفقد النوعي، يعني الديسيبلات اللي بتتاكل في كل كيلومتر، بيتحسب بمعادلة أسّية: k × شدة المطر أس α، والـk وα بيعتمدوا على التردد والاستقطاب. والفقد الكلي = الفقد النوعي × طول المسار اللي الموجة بتعديه في طبقة المطر.",
   "ده زي ما تمشي في مطر غزير من غير شمسية: كل متر بياخد منك جزء، وكل ما المطر يشتد أو المسافة تطول، توصل مبلول أكتر. المشي في مطر خفيف مسافة طويلة ممكن يكون أرحم من مطر غزير مسافة قصيرة.",
   "عند 20 جيجاهرتز وشدة مطر 50 ملليمتر في الساعة، الشاشة بتحسب الفقد النوعي 5.53 dB لكل كيلومتر. والمسار في المطر = 4 كيلومتر (ارتفاع طبقة المطر) ÷ جيب زاوية الارتفاع 30 درجة × 0.7، فبيطلع 5.6 كيلومتر، والفقد الكلي 31 dB. ولو رفعت التردد لـ30 جيجاهرتز، الفقد النوعي يقرب من الضعف، لأن k بيكبر بسرعة مع التردد.",
   "الرقم ده هو سبب الهوامش الكبيرة في أنظمة Ka: 6 لـ10 dB في المناطق اللي فيها مطر غزير، ووسائل المواجهة معروفة: تنويع موقع بمحطتين متباعدتين، أو قدرة متغيرة ترتفع وقت المطر، أو خطة تشغيل بتقلل السرعة بدل ما تقطع. وفي مصر المطر قليل، فالهامش المطلوب أقل بكتير من مناطق موسم الرياح الموسمية."
  ],
  "en": [
   "Rain drops absorb and scatter short waves, and the higher the frequency the closer a drop comes to the wavelength, so the effect grows. Specific attenuation, the decibels eaten per kilometre, follows a power law: k times rain rate to the power alpha, where k and alpha depend on frequency and polarisation. Total loss is that figure times the length of path the wave crosses inside the rain layer.",
   "It is walking in heavy rain without an umbrella: every metre costs you something, and the harder it rains or the longer you walk the wetter you arrive. A long walk in drizzle can be gentler than a short one in a downpour.",
   "At 20 GHz and 50 millimetres per hour of rain the screen computes 5.53 dB per kilometre. The path through rain is 4 km of rain layer divided by the sine of 30 degrees elevation times 0.7, giving 5.6 km, so the total loss is 31 dB. Raise the frequency to 30 GHz and the specific attenuation nearly doubles, because k climbs quickly with frequency.",
   "That figure is why Ka systems carry large margins, 6 to 10 dB in wet regions, and the countermeasures are known: site diversity with two stations far apart, variable power that rises during rain, or an operating plan that lowers speed instead of losing the link. In Egypt rain is scarce, so the required margin is far smaller than in monsoon regions."
  ]
 },
 "69": {
  "ar": [
   "الغلاف الجوي مش شفاف لكل الترددات. الأكسجين عنده قمة امتصاص حادة عند 60 جيجاهرتز، وبخار الماء عنده قمة عند 22 جيجاهرتز، وفيما بينهم نوافذ شبه شفافة عند 10 و30 و90 جيجاهرتز. الامتصاص بيتقاس على المسار الرأسي، والمسار المائل بيدفع أكتر: الامتصاص = القيمة الرأسية ÷ جيب زاوية الارتفاع، فالقمر المنخفض في السما بيخلي الموجة تعدي في هواء أكتر.",
   "ده زي ما تبص على الشمس: وهي فوق راسك بتبان ساطعة، وعند الغروب بتبان برتقالي وأضعف، لأن أشعتها بتعدي في طبقة هواء أسمك بكتير. الموجات الراديوية نفس الحكاية، بس الهواء بيمتص جزء منها.",
   "عند 20 جيجاهرتز وزاوية ارتفاع 30 درجة، الشاشة بتحسب الامتصاص الرأسي 0.13 dB، والمسار المائل 0.26 dB، وعامل المسار 2.00، لأن 1 ÷ جيب 30 = 2. الأرقام صغيرة هنا لأننا في نافذة بين قمتين، لكن لو حرّكت التردد لـ60 جيجاهرتز، الامتصاص يقفز لعشرات الديسيبل، وده اللي بيخلي التردد ده مستحيل للأقمار ومفيد للاتصال القصير جدًا بين الأجهزة.",
   "الفكرة دي هي السبب إن النطاقات المستخدمة في الأقمار محدودة ومحددة دوليًا، وإن المحطات بتحاول تشتغل بزوايا ارتفاع عالية، وإن التردد 60 جيجاهرتز مستخدم في معايير الاتصال القريب زي WiGig لأن الامتصاص نفسه بيخلي الإشارة تختفي بعد أمتار، فمفيش تداخل مع الجيران."
  ],
  "en": [
   "The atmosphere is not transparent at every frequency. Oxygen has a sharp absorption peak at 60 GHz and water vapour has one at 22 GHz, with semi-transparent windows at 10, 30 and 90 GHz. Absorption is quoted for the vertical path, and a slant path pays more: absorption equals the vertical figure divided by the sine of elevation, so a satellite low in the sky sends the wave through much more air.",
   "It is looking at the Sun: overhead it is brilliant, at sunset it turns orange and weaker because its rays cross a much thicker layer of air. Radio waves behave the same way, except the air absorbs part of them.",
   "At 20 GHz and 30 degrees elevation the screen computes 0.13 dB of vertical absorption, 0.26 dB on the slant path, and a path factor of 2.00, since 1 over the sine of 30 is 2. The figures are small because this sits in a window between two peaks, but move the frequency to 60 GHz and absorption jumps to tens of decibels, which is why that frequency is impossible for satellites and useful for very short-range links between devices.",
   "This is why the bands used by satellites are limited and internationally agreed, why stations try to work at high elevation, and why 60 GHz appears in short-range standards such as WiGig: the absorption itself makes the signal vanish after metres, so it cannot interfere with the neighbours."
  ]
 },
 "70": {
  "ar": [
   "ميزانية الوصلة الفضائية بتتحسب بنفس أسلوب أي وصلة، لكن بأرقامها الخاصة. الطرف المُرسِل بيتلخص في EIRP، وهو القدرة زائد مكتسب الهوائي. والطرف المستقبل بيوصف برقم واحد اسمه G/T، وهو مكتسب الهوائي مقسوم على حرارة نظام المستقبل بالكلفن. الناتج من المعادلة هو C/N0، يعني كثافة الإشارة بالنسبة لكثافة الضوضاء، ووحدته dBHz.",
   "ده شبه ميزانية مايك في قاعة كبيرة: قوة المايك، والمسافة للجمهور، ودوشة القاعة. القاعة الهادية بتخليك توصل بصوت أقل، والقاعة المزعجة بتخليك محتاج مايك أقوى أو صوت أعلى.",
   "عند EIRP 50 dBm وG/T 20 dB/K و12 جيجاهرتز ومدار ثابت، الفقد الحر 206.5 dB، والشاشة بتحسب C/N0 = 50 + 20 − 206.5 + 228.6 − 1.5 = 90.6 dBHz. بعد كده C/N في نطاق 36 ميجاهرتز = 90.6 − 75.6 = 15.0 dB، وEb/N0 لمعدل 20 ميجابت = 90.6 − 73.0 = 17.6 dB. والرقم الأخير ده هو اللي بيحدد أي ترميز وتضمين ينفع، مش الرقم الأول.",
   "الفكرة دي بتفسّر ليه المحطات الكبيرة أطباقها كبيرة: زيادة 3 dB في G/T معناها مضاعفة مساحة الطبق تقريبًا، وأحيانًا تكون أرخص من زيادة قدرة القمر. وكل وصلة فضائية حقيقية بتتصمم بالجدول ده، وبيتحسب فيها هامش المطر والتوجيه قبل ما تتوقع أي سرعة."
  ],
  "en": [
   "A satellite link budget uses the same method as any link but its own figures. The transmitting side collapses into EIRP, power plus antenna gain. The receiving side is described by one number, G/T, the antenna gain divided by the system noise temperature in kelvin. The result of the equation is C/N0, the signal power density against the noise density, in dBHz.",
   "It is a microphone budget in a large hall: the microphone power, the distance to the audience, and the noise of the room. A quiet hall lets you be heard with less, a noisy one forces a stronger microphone or a louder voice.",
   "With EIRP of 50 dBm, G/T of 20 dB/K, 12 GHz and geostationary orbit, the free-space loss is 206.5 dB, and the screen computes C/N0 as 50 plus 20 minus 206.5 plus 228.6 minus 1.5, so 90.6 dBHz. Then C/N over a 36 MHz channel is 90.6 minus 75.6, so 15.0 dB, and Eb/N0 at 20 Mbit/s is 90.6 minus 73.0, so 17.6 dB. That last figure is what decides which coding and modulation will work, not the first.",
   "This is why big stations have big dishes: 3 dB more G/T means roughly doubling the dish area, and it is often cheaper than more satellite power. Every real satellite link is designed on this table, with rain and pointing margins added before any speed is promised."
  ]
 },
 "71": {
  "ar": [
   "C/N0 بيوصف كثافة الإشارة بالنسبة لكثافة الضوضاء، لكن معدل الخطأ مش بيعتمد على الرقم ده لوحده، هو بيعتمد على الطاقة لكل بت واحدة: Eb/N0 = C/N0 − 10 لوغاريتم معدل البت. المعنى العملي إن نفس الـC/N0 بيشتغل بمعدل أعلى لو التضمين بيحمل بتات أكتر في الرمز، لكن بشرط إن التضمين ده محتاج Eb/N0 أعلى، فالمقايضة بتبقى واضحة.",
   "ده زي ما توزّع إبريق عصير على عدد كاسات: نفس كمية العصير، لو الكاسات أكتر كل واحد ياخد أقل. الـC/N0 هو الإبريق، ومعدل البت هو عدد الكاسات، واللي في كل كاس هو Eb/N0.",
   "عند C/N0 يساوي 90 dBHz ومعدل 20 ميجابت في الثانية، الشاشة بتحسب Eb/N0 = 90 − 10 لوغاريتم 20 مليون = 90 − 73.0 = 17.0 dB، ومعدل الخطأ من دالة Q للتضمين QPSK بيطلع 7.62 في 10 أس سالب 24، يعني رقم صغير جدًا لأن 17 dB نسبة كويسة. ولو رفعت المعدل لـ80 ميجابت، Eb/N0 ينزل 6 dB، ومعدل الخطأ يقفز لأرقام عملية جدًا.",
   "الرقم ده هو آخر رقم في ميزانية الوصلة وأول رقم في قرار التصميم: منه بنعرف أي تضمين وترميز نستخدم، وكام هامش لازم نسيبه للمطر والتوجيه. وكل نظام بث فضائي بيغيّر التضمين أوتوماتيك عشان يفضل Eb/N0 فوق الحد المطلوب."
  ],
  "en": [
   "C/N0 describes signal density against noise density, but the error rate does not depend on that alone: it depends on the energy per single bit, Eb/N0 equal to C/N0 minus 10 log of the bit rate. The practical meaning is that the same C/N0 supports a higher rate if the modulation packs more bits per symbol, provided that modulation needs a higher Eb/N0, which is the trade made explicit.",
   "It is pouring one jug of juice into glasses: the same amount of juice, more glasses means less in each. C/N0 is the jug, the bit rate is the number of glasses, and Eb/N0 is what lands in each glass.",
   "At C/N0 of 90 dBHz and 20 Mbit/s the screen computes Eb/N0 as 90 minus 10 log of 20 million, so 90 minus 73.0, which is 17.0 dB, and the error rate from the Q function for QPSK comes out at 7.62 times 10 to the minus 24, a tiny number because 17 dB is a comfortable ratio. Raise the rate to 80 Mbit/s and Eb/N0 falls by 6 dB, and the error rate jumps to figures that matter in practice.",
   "This is the last figure in a link budget and the first in a design decision: from it you pick modulation and coding, and how much margin to leave for rain and pointing. Every broadcast system changes modulation automatically to keep Eb/N0 above the required threshold."
  ]
 },
 "72": {
  "ar": [
   "G/T هو مقياس جودة المحطة المستقبلة: مكتسب الهوائي مقسوم على حرارة نظام الاستقبال بالكلفن، وبيتكتب بالديسيبل لكل كلفن. الرقم ده هو اللي بيفرّق بين محطة كبيرة ومحطة صغيرة بنفس الإشارة الواصلة: الهوائي الكبير بيكسب أكتر، والمستقبل البارد بيضيف ضوضاء أقل. والحرارة الكلية = حرارة الهوائي من الأرض والسماء، حوالي 40 كلفن لطبق كبير، زائد حرارة المكبّر الأول. وحرارة المكبّر = 290 × (رقم الضوضاء الخطي − 1).",
   "ده زي سماعة أذن في مكان مزعج: جودة ما تسمعه = قوة وضوح السماعة مقسومة على دوشة المكان. سماعة أحسن أو مكان أهدى، الاتنين بيحسّنوا النتيجة، وأحيانًا تحسين السماعة أرخص من تغيير المكان.",
   "عند قطر 3.7 متر و12 جيجاهرتز ورقم ضوضاء 1 dB، الشاشة بتحسب المكتسب 51.1 dBi، وحرارة النظام 115 كلفن، فبيطلع G/T = 51.1 − 20.6 = 30.5 dB/K. ولو نزّلت رقم الضوضاء لـ0.8 dB، الحرارة تنزل لحوالي 96 كلفن، وG/T يتحسن بحوالي 0.8 dB، وده أرخص بكتير من تكبير الطبق من 3.7 لـ4 متر.",
   "الفكرة دي هي اللي بتوجّه تصميم المحطات: في البداية بتحسّن المكبّر الأول لأنه أرخص، وبعدين بتكبّر الطبق لما تحتاج أكتر. وعشان كده أول مكبّر في المحطة الفضائية بيتحط عند بؤرة الطبق ومش بيتحط في أوضة التحكم."
  ],
  "en": [
   "G/T is the quality measure of a receiving station: antenna gain divided by the receiving system noise temperature in kelvin, written in decibels per kelvin. It is what separates a large station from a small one at the same incoming signal: a big antenna collects more and a cold receiver adds less noise. Total temperature is the antenna temperature from ground and sky, about 40 K for a large dish, plus the first amplifier, whose contribution is 290 times the linear noise factor minus one.",
   "It is an earpiece in a noisy room: the quality of what you hear is the clarity of the earpiece divided by the noise of the room. A better earpiece or a quieter room both help, and sometimes improving the earpiece is cheaper than moving.",
   "At 3.7 m, 12 GHz and a 1 dB noise figure the screen computes a gain of 51.1 dBi and a system temperature of 115 K, so G/T is 51.1 minus 20.6, which is 30.5 dB/K. Lower the noise figure to 0.8 dB and the temperature drops to about 96 K, improving G/T by about 0.8 dB, far cheaper than growing the dish from 3.7 to 4 m.",
   "This guides station design: improve the first amplifier first because it is cheap, then enlarge the dish when more is needed. That is why the first amplifier of a satellite station sits at the focus of the dish rather than in the control room."
  ]
 },
 "73": {
  "ar": [
   "مكبّر القمر عنده حد تشبع، فوقه الإشارة بتتقصّ وبيتولد تداخل بيني بين الحوامل المختلفة، والتداخل ده بيقع على القنوات المجاورة وبيبوّظها. الحل إن المكبّر يشتغل تحت التشبع بمقدار اسمه الرجوع، يعني قدرة الدخل أقل من حد التشبع بعدة ديسيبل. الرجوع بيقلل القدرة الخارجة، يعني سعة أقل، لكنه بيحسّن نسبة الإشارة للتداخل البيني، والمقايضة دي هي أهم قرار في أي حمولة متعددة الحوامل.",
   "ده زي مكبّر صوت في حفلة: لو رفعت الصوت للآخر، الصوت أعلى بس بيبقى فيه تشويش وتشويه وصفير؛ لو نزّلته شوية، الصوت أنقى والكل بيفهم. الفرق إنك هنا بتختار بين القوة والنقاء بوعي.",
   "عند رجوع دخل 6 dB، الشاشة بتحسب الرجوع الخارج 7.0 dB من نموذج التشبع البسيط، والتداخل البيني سالب 23.9 dBc، وكفاءة القدرة 20%. ومعنى كفاءة القدرة 20% إنك بتستخدم خُمس قدرة المكبّر بس، والباقي بيتحول حرارة وتشويه. ولو رجّعت الرجوع لـ3 dB، القدرة الخارجة تكبر بس التداخل البيني يسوء بحوالي 8 dB.",
   "الفكرة دي هي سبب إن مشغّلي الأقمار بيشتغلوا بمكبّرات كبيرة وبيستخدموها بجزء صغير من قدرتها: الطاقة الزيادة مش مكسب، هي مخزون أمان للتداخل. والقرار ده بيحدد كام قناة تقدر تشيل على نفس الحمولة قبل ما الجيران يزعجوا بعض."
  ],
  "en": [
   "A satellite amplifier has a saturation point, and above it the signal clips and intermodulation products appear between the carriers, landing on neighbouring channels and spoiling them. The cure is to run the amplifier below saturation by a margin called back-off, meaning the input power sits several decibels under the saturation point. Back-off lowers output power, so less capacity, but improves the carrier-to-intermodulation ratio, and that trade is the central decision in any multi-carrier payload.",
   "It is a PA in a party: turn it to maximum and it is louder but distorted, hissing and squealing; back it off a little and it is cleaner and everyone understands. Here you consciously choose between loudness and clarity.",
   "At 6 dB of input back-off the screen computes an output back-off of 7.0 dB from a simple saturation model, intermodulation at minus 23.9 dBc, and a power efficiency of 20 percent, meaning only a fifth of the amplifier rating is used while the rest becomes heat and distortion. Reduce back-off to 3 dB and the output grows but the intermodulation worsens by about 8 dB.",
   "This is why satellite operators carry large amplifiers and use a fraction of their rating: the headroom is not wasted capacity, it is the safety stock against interference. That decision sets how many carriers a payload can hold before they disturb each other."
  ]
 },
 "74": {
  "ar": [
   "القمر التقليدي بيغطي قارة بحزمة واحدة عريضة، فكل القدرة بتتوزع على مساحة ضخمة والسعة محدودة. الحزم الموضعية بتقسّم التغطية لعشرات الحزم الضيقة، وكل حزمة بتستخدم نفس التردد لو كانت بعيدة كفاية عن الحزم اللي بتشاركه. السعة الكلية = عدد الحزم ÷ معامل إعادة الاستخدام × عرض النطاق × الكفاءة الطيفية. والثمن تعقيد الهوائيات وإدارة الحزم، وقدرة أقل لكل حزمة.",
   "ده زي ما تقسّم ملعب كبير لحارات متباعدة، وكل حارة تستخدم نفس القناة اللاسلكية لأنها بعيدة عن التانية. الملعب واحد، لكن عدد اللي بيتكلموا في نفس الوقت بيزيد أضعاف، لأن كل حارة ليها نطاقها الخاص.",
   "عند 60 حزمة ومعامل إعادة استخدام 4 وعرض نطاق 500 ميجاهرتز لكل حزمة، الشاشة بتحسب لكل حزمة 500 × 3 ÷ 4 = 375 ميجابت في الثانية، والسعة الكلية 22.5 جيجابت في الثانية. والبطاقة التالتة بتقارن بحزمة واحدة عريضة بنفس النطاق، فالفرق 15 مرة. ولو قللت معامل إعادة الاستخدام لـ1، السعة تتضاعف نظريًا لكن التداخل بين الحزم يبقى غير محتمل.",
   "الفكرة دي هي اللي غيّرت اقتصاد الإنترنت الفضائي: نفس القمر بنفس القدرة بيدي سعة أكتر بأضعاف لما يستخدم حزم موضعية. والتمن إن الهوائي بيبقى معقد جدًا، ولازم نظام يدير الانتقال بين الحزم وبيانات الطلب، وده اللي بتعمله الأقمار الحديثة على متنها."
  ],
  "en": [
   "A traditional satellite covers a continent with one broad beam, so its power spreads over a huge area and capacity is limited. Spot beams divide coverage into dozens of narrow beams, and each may reuse the same frequencies provided it is far enough from the beams sharing them. Total capacity is beams divided by reuse factor, times bandwidth, times spectral efficiency. The price is antenna complexity, beam management, and less power per beam.",
   "It is dividing a large field into distant plots, each using the same radio channel because it is far from the next. The field is the same, but many more people talk at once because each plot has its own band.",
   "With 60 beams, a reuse factor of 4 and 500 MHz per beam the screen computes 500 times 3 over 4, so 375 Mbit/s per beam, and 22.5 Gbit/s in total. The third tile compares it with a single wide beam on the same bandwidth and shows 15 times more. Drop the reuse factor to 1 and capacity doubles on paper while interference between beams becomes unmanageable.",
   "This is what changed the economics of satellite internet: the same satellite with the same power delivers several times the capacity once it uses spot beams. The cost is a very complex antenna, a system that manages handover between beams and demand, which modern satellites carry on board."
  ]
 },
 "75": {
  "ar": [
   "القمر الشفاف، اللي بنسميه bent-pipe، بيستقبل الإشارة ويغيّر ترددها ويكبّرها ويبعتّها تاني، من غير ما يفك التضمين. النتيجة إن الضوضاء من وصلة الصعود ووصلة النزول بتتجمع: 1 ÷ CN الكلي = 1 ÷ CN الصعود + 1 ÷ CN النزول. القمر المعالج بيفك التضمين ويعيد بناءه، فالضوضاء بتتصفّر عند القمر وكل وصلة بتتحسب لوحدها، والنتيجة إن الكلي بيساوي أضعف وصلة مش مجموعهم.",
   "ده زي الترجمة في مؤتمر: مترجم بينقل الصوت حرفيًا من غير ما يفهم، فأي دوشة في القاعة بتتنقل مع الكلام؛ ومترجم بيفهم ويعيد الصياغة، فبيسمع الكلام من جديد وينقله نضيف، بس بياخد وقت ومجهود أكتر.",
   "عند C/N 15 dB في الصعود و15 dB في النزول، الشاشة بتحسب الكلي للشفاف 12.0 dB، لأن الضوضاء بتتجمع والنتيجة دايمًا أقل من أضعف وصلة. والقمر المعالج بيدي 15.0 dB، والفرق 3.0 dB، وهو مكسب حقيقي في القدرة أو في السعة. لاحظ إن الفرق بيكبر لما الوصلتين يكونوا مختلفين: لو الصعود 20 والنزول 12، الشفاف يطلع حوالي 11.4، والمعالج 12.0.",
   "الميزة للشفاف: بساطة، ووزن أقل، وتأخير أقل، ومرونة في تحويل الترددات. والميزة للمعالج: كفاءة أعلى وسعة أكبر وإمكانية التوجيه على مستوى الحزمة. وأقمار الإنترنت الحديثة بتستخدم المعالج، والبث التلفزيوني بيفضل الشفاف لأنه أرخص وكفاية."
  ],
  "en": [
   "A transparent satellite, the bent pipe, receives the signal, shifts frequency, amplifies and sends it back without demodulating. The consequence is that noise from the uplink and the downlink accumulate: 1 over total CN equals 1 over uplink CN plus 1 over downlink CN. A regenerative satellite demodulates and rebuilds the signal, so noise is cleaned at the satellite and each hop stands alone, making the total equal the weaker hop rather than their sum.",
   "It is interpreting at a conference: an interpreter who repeats sounds without understanding carries the room noise along; one who understands and rephrases hears the words afresh and passes them on clean, at the cost of time and effort.",
   "With 15 dB of C/N on the uplink and 15 dB on the downlink the screen computes 12.0 dB for the bent pipe, because noise accumulates and the result is always worse than the weaker hop. The regenerative satellite gives 15.0 dB, a 3.0 dB difference, real gain in power or capacity. The gap grows when the hops differ: 20 dB up and 12 dB down gives about 11.4 dB transparent against 12.0 regenerative.",
   "The transparent satellite wins on simplicity, mass, delay and flexibility in frequency conversion. The regenerative one wins on efficiency, capacity and per-beam routing. Modern internet satellites are regenerative, while television broadcasting stays transparent because it is cheaper and good enough."
  ]
 },
 "76": {
  "ar": [
   "DVB-S2 بيستخدم مجموعة تركيبات من التضمين والترميز، كل واحدة اسمها MODCOD، وكل واحدة تضمين زي QPSK أو 8PSK أو 16APSK أو 32APSK مع معدل ترميز LDPC. كل ما الترميز يبقى أقوى، الكفاءة الطيفية تقل لأن جزء من البتات بقى حماية، لكن الحد الأدنى من الإشارة يقل كمان، فالوصلة بتشتغل في ظروف أوحش. النظام بيقيس حالة الوصلة ويختار أعلى تركيبة شغالة، فبيقلل السرعة في المطر بدل ما يقطع.",
   "ده زي اختيار جودة الفيديو في خدمة مشاهدة: لو الإنترنت ضعف، الخدمة بتنزّل الجودة تلقائيًا بدل ما الفيديو يقف. مش هتشوف صورة نضيفة، بس هتشوف الفيلم لحد الآخر.",
   "عند C/N متاح 12 dB، الشاشة بتختار تركيبة 16APSK بترميز 2/3، وكفاءتها الطيفية 2.64 بت لكل هرتز، وحدها الأدنى 11.3 dB. لاحظ إن الاختيار مش الأعلى دائمًا، هو أعلى تركيبة حدها الأدنى أقل من المتاح. ولو نزّلت C/N لـ6 dB، الشاشة تنزل لتركيبة أبسط بكفاءة أقل، والوصلة تفضل شغالة بسرعة أقل.",
   "الفكرة دي هي أهم تحسّن في البث الفضائي الحديث: التلفزيون اللي بيوصل في مطر غزير بجودة أقل مش عطل، هو النظام بيشتغل صح. ونفس المبدأ موجود في الواي فاي والـ4G، بس هنا الحدود معلنة ومحددة في المعيار، والفرق بين التركيبات بيتقاس بالديسيبل."
  ],
  "en": [
   "DVB-S2 uses a set of modulation and coding combinations, each called a MODCOD, pairing a modulation such as QPSK, 8PSK, 16APSK or 32APSK with an LDPC code rate. Stronger coding lowers spectral efficiency because some bits go to protection, but it also lowers the minimum signal needed, so the link works in worse conditions. The system measures the link and picks the highest combination that works, cutting speed in rain instead of losing the signal.",
   "It is a streaming service choosing video quality: when the connection weakens it drops quality automatically rather than stopping. You do not get a crisp picture, but you get the film.",
   "With 12 dB of available C/N the screen selects 16APSK at rate two thirds, with a spectral efficiency of 2.64 bits per hertz and a threshold of 11.3 dB. Note that the choice is not the highest available but the highest whose threshold sits below what is available. Drop C/N to 6 dB and the screen falls to a simpler combination with lower efficiency, keeping the link alive at lower speed.",
   "This is the biggest improvement in modern satellite broadcasting: television arriving in heavy rain at lower quality is not a fault, it is the system working as designed. The same principle runs inside Wi-Fi and 4G, except that here the thresholds are published in the standard and the gaps are quoted in decibels."
  ]
 },
 "77": {
  "ar": [
   "في شبكات VSAT المحطات الصغيرة بتشارك نفس القمر، وبتستخدم طريقة اسمها TDMA: كل محطة ليها خانة زمنية محددة تبعت فيها، والخانات بيتوزعها نظام مركزي. وكل خانة محتاجة بادئة للمزامنة عشان المستقبل يعرف بدايتها، وحماية زمنية عشان التأخير المختلف بين المحطات ما يخليش خاناتهم تتراكب. الحماية الزمنية ثابتة، فكل ما الحزمة صغيرة، نسبة الوقت الضايع تزيد والكفاءة تقل.",
   "ده زي خط تليفون واحد بيستخدمه كذا واحد بالدور: كل واحد بياخد دقيقة، وفيه ثانيتين بين كل واحد والتاني عشان يتنقل الخط. لو كل واحد بيقول جملة واحدة، نسبة الثواني الضايعة تبقى كبيرة؛ ولو كل واحد بيحكي قصة طويلة، نفس الثواني تبقى نسبة صغيرة.",
   "عند حزمة 1500 بايت وحماية 10 مللي ثانية ومعدل رمز 1000 كيلو رمز في الثانية، الشاشة بتحسب زمن الحزمة 6 مللي ثانية، والكفاءة 36% لأن 10 مللي ثانية حماية زائد 0.5 بادئة من 16.5 مللي ثانية إجمالي، والمعدل الفعلي 727 كيلوبت في الثانية. ولو كبّرت الحزمة لـ4000 بايت، الكفاءة تقفز لحوالي 60%، ولو صغّرتها لـ200، تنزل تحت 15%.",
   "الفكرة دي هي سبب إن أنظمة VSAT بتستخدم حزم كبيرة وبتجمّع الطلبات الصغيرة، وإن المكالمات الصوتية عبر الأقمار محتاجة معالجة خاصة: كل بايت صغير بيتحمّل تكلفة حماية ثابتة، والحل هندسة إطار مش قدرة إرسال."
  ],
  "en": [
   "In VSAT networks small stations share one satellite using TDMA: each station owns a fixed time slot to transmit in, and a central system allocates the slots. Every slot needs a preamble for synchronisation so the receiver knows where it starts, plus a guard time so that different delays between stations do not make their slots overlap. The guard is fixed, so the smaller the burst the larger the wasted share and the lower the efficiency.",
   "It is one telephone line shared in turn: each person gets a minute and there are two seconds between speakers to hand over. If each says one sentence, the seconds dominate; if each tells a long story, the same seconds are a small fraction.",
   "At a 1500 byte burst, 10 ms of guard and a symbol rate of 1000 kilosymbols per second the screen computes a burst time of 6 ms and an efficiency of 36 percent, because 10 ms of guard plus 0.5 ms of preamble sit inside 16.5 ms, giving 727 kbit/s of real throughput. Grow the burst to 4000 bytes and efficiency rises to about 60 percent; shrink it to 200 and it falls below 15 percent.",
   "This is why VSAT systems use large bursts and aggregate small requests, and why voice over satellite needs special handling: every small packet carries a fixed protection cost, and the fix is frame design rather than more power."
  ]
 },
 "78": {
  "ar": [
   "القمر المنخفض بيمر بسرعة حوالي 7.7 كيلومتر في الثانية، فالتردد اللي بيوصل منه بيبان أعلى وهو مقبل وأقل وهو مدبر. الإزاحة = سرعة الاقتراب × التردد ÷ سرعة الضوء، وأقصاها لما القمر يبقى عند الأفق لأن سرعة اقترابه في اتجاهك تكون كاملة، وتقترب من الصفر لما يبقى فوق رأسك بالظبط. المشكلة مش الإزاحة نفسها، هي إنها بتتغيّر بسرعة جوه المرور الواحد.",
   "ده نفس صوت الإسعاف: النغمة أعلى وهي جاية وأوطى وهي ماشية، والفرق بين النغمتين بيديك فكرة عن سرعتها. القمر هنا إسعاف بسرعة 27 ألف كم/ساعة.",
   "عند ارتفاع 550 كيلومتر و2 جيجاهرتز، الشاشة بتحسب أقصى إزاحة 50.6 كيلوهرتز، ومعدل التغيّر 59 هرتز في الثانية، ومدى الإزاحة في المرور 101.3 كيلوهرتز، يعني الإشارة بتتحرك من فوق لتحت بمقدار مية كيلوهرتز في عشر دقايق. ولو رفعت التردد لـ12 جيجاهرتز، الإزاحة تبقى ست أضعاف، وده اللي بيخلي التصحيح أصعب على النطاقات العالية.",
   "الفكرة دي عملية في كل محطة أرضية: لازم تعدّل تردد الاستقبال باستمرار أثناء المرور، وإلا الإشارة تخرج من الفلتر وتضيع. وأجهزة SDR الحديثة بتعمل التصحيح ده تلقائي من حساب موقع القمر، ومجموعات الأقمار الصغيرة بتستخدم التصحيح ده كمان في تحديد مواقعها."
  ],
  "en": [
   "A low satellite crosses at about 7.7 kilometres per second, so the frequency arriving from it looks higher as it approaches and lower as it recedes. The shift is closing speed times frequency over the speed of light, largest when the satellite sits at the horizon because its motion towards you is fully radial, and near zero when it passes overhead. The difficulty is not the shift itself but how fast it changes within one pass.",
   "It is the same sound as an ambulance siren: the pitch is higher as it comes and lower as it goes, and the difference tells you roughly how fast it moves. Here the ambulance is travelling at 27,000 km/h.",
   "At 550 km and 2 GHz the screen computes a maximum shift of 50.6 kHz, a rate of change of 59 hertz per second, and a swing of 101.3 kHz across the pass, so the signal slides a hundred kilohertz in ten minutes. Raise the frequency to 12 GHz and the shift becomes six times larger, which is why correction is harder on high bands.",
   "This matters at every ground station: the receive frequency must be adjusted continuously during the pass or the signal walks out of the filter and is lost. Modern software radios apply that correction automatically from the satellite position, and small constellations use the same effect to work out where they are."
  ]
 },
 "79": {
  "ar": [
   "إعادة الزيارة هي الزمن بين مرورين على نفس المنطقة، وبتتحسب ببساطة زمن الدورة ÷ عدد الأقمار اللي بتغطي نفس المنطقة. زيادة عدد الأقمار أو تقليل الارتفاع بيقلل الزمن، لكن التكلفة بترتفع لأنك بتطلق أكتر. والفرق بين الاتصالات والتصوير مهم: في الاتصالات المهم تغطية مستمرة يعني قمر دايمًا في مرمى المحطة، وفي التصوير المهم تكرار المرور على نفس البقعة.",
   "ده زي ما توزّع حراس على مبنى كبير: حارس واحد بيلف كل 95 دقيقة، وأربعة حراس بيلفوا نفس المكان كل 24 دقيقة تقريبًا. نفس المبنى، وعدد الحراس هو اللي بيحدد كل قد إيه حد يبص.",
   "عند ارتفاع 550 كيلومتر و24 قمر، الشاشة بتحسب الدورة 95.5 دقيقة، وإعادة الزيارة 4.0 دقيقة، يعني كل أربع دقايق قمر بيعدي. والرقم ده تقدير نظري: بيفترض إن الأقمار موزعة بالتساوي وبتغطي نفس المنطقة، وده مش بيحصل بالظبط في الواقع لأن المدارات بتتقاطع وبتغطي مناطق مختلفة.",
   "الفكرة دي هي أول حساب في أي مجموعة أقمار: عايز صورة لنفس المكان كل ساعة؟ يبقى محتاج عدد أقمار معين على ارتفاع معين. عايز إنترنت مستمر؟ يبقى محتاج عدد أكبر عشان قمر يطلع قبل ما التاني يغيب. وكل زيادة في العدد بتتحول لتكلفة إطلاق وصيانة."
  ],
  "en": [
   "Revisit time is the gap between two passes over the same area, simply the period divided by the number of satellites covering that area. More satellites or a lower altitude shorten it, and the cost rises because you launch more. The difference between communications and imaging matters: communications needs continuous coverage, meaning a satellite always in view of the station, while imaging needs repeated passes over the same spot.",
   "It is posting guards in a large building: one guard walks round every 95 minutes, four guards cover the same place every 24 minutes or so. Same building, and the number of guards decides how often anyone looks.",
   "At 550 km with 24 satellites the screen computes a period of 95.5 minutes and a revisit of 4.0 minutes, so a satellite passes every four minutes. That figure is a theoretical estimate: it assumes satellites spread evenly and covering the same area, which does not happen exactly in reality because orbits cross and cover different regions.",
   "This is the first calculation in any constellation: want an image of the same place every hour? You need a certain number of satellites at a certain altitude. Want continuous internet? You need enough that one rises before the last sets. Every extra satellite turns into launch and maintenance cost."
  ]
 },
 "80": {
  "ar": [
   "الضوء بياخد 119.7 مللي ثانية عشان يقطع مسافة المدار الثابت في اتجاه واحد، يعني حوالي 240 مللي ثانية ذهابًا وعودة، وقبل أي معالجة في الشبكة أو في الأجهزة. الرقم ده هو اللي بيحدد إحساس المستخدم: مكالمة صوتية بتبان متأخرة والناس بتتكلم فوق بعض، ولعب أونلاين مستحيل، وبروتوكولات كتير بتفقد كفاءتها. والقمر المنخفض على 550 كيلومتر بياخد 1.8 مللي ثانية بس، يعني الفرق حوالي 100 مرة.",
   "ده زي ما تكلم واحد عبر مكبر صوت في ملعب كبير: بتسمع ردّه متأخر بنص ثانية، فبتفتكر إنه ما سمعش وبتعيد كلامك، فبيحصل تداخل. التأخير نفسه مش مشكلة، المشكلة إنه بيغيّر شكل الحوار.",
   "عند ارتفاع 35,786 كيلومتر، الشاشة بتحسب الذهاب 119.4 مللي ثانية والذهاب والعودة 238.7 مللي ثانية، والمسافة 35,786 كيلومتر. ولاحظ إن الحساب ده للانتشار في الفراغ بس، وبيتضاف عليه تأخير المعالجة والتوجيه والبروتوكول، فالرقم الحقيقي في الاستخدام العادي بيقرب من 500 لـ700 مللي ثانية.",
   "الفكرة دي هي السبب الحقيقي وراء مجموعات الأقمار المنخفضة: مش السرعة، هي التأخير. قمر على 550 كيلومتر بيدي تأخير زي الشبكة الأرضية تقريبًا، وده اللي بيخلي الإنترنت الفضائي يبقى قابل للاستخدام في المكالمات والألعاب، مش بس التحميل."
  ],
  "en": [
   "Light takes 119.7 ms to cross the geostationary distance one way, about 240 ms round trip, before any processing in the network or the devices. That figure sets how it feels: a voice call sounds delayed and people talk over each other, online gaming is impossible, and many protocols lose efficiency. A low satellite at 550 km takes only 1.8 ms, a hundredfold difference.",
   "It is talking through a loudspeaker in a big stadium: you hear the reply half a second late, assume you were not heard, repeat yourself, and both end up talking at once. The delay itself is not the problem, it changes the shape of the conversation.",
   "At 35,786 km the screen computes 119.4 ms one way and 238.7 ms round trip over 35,786 km. Note that this counts propagation through vacuum only; processing, routing and protocol delay add on top, so real use lands nearer 500 to 700 ms.",
   "This is the real reason low constellations exist: not speed, latency. A satellite at 550 km delivers delay close to a terrestrial network, which is what makes satellite internet usable for calls and games rather than just downloads."
  ]
 },
 "81": {
  "ar": [
   "بروتوكول TCP، وهو اللي بيحمل أغلب حركة الإنترنت، مش بيبعت بيانات جديدة أكتر من حجم نافذة معينة قبل ما يستلم تأكيد بالوصول. يعني المعدل الأقصى = حجم النافذة ÷ زمن الرحلة ذهابًا وعودة. مع تأخير المدار الثابت ونافذة 64 كيلوبايت، المعدل بيقف عند أقل من ميجابت في الثانية مهما كان النطاق المتاح، لأن البروتوكول مستني تأكيدات معظم الوقت.",
   "ده زي ما تبعت طرود وتسيب بس عدد محدود في الطريق قبل ما يوصلك إيصال: لو الطريق طويل والإيصال بطيء، عدد الطرود اللي في الطريق هو اللي بيحدد سرعتك، مش سرعة العربية.",
   "عند نافذة 64 كيلوبايت وزمن رحلة 600 مللي ثانية، الشاشة بتحسب أقصى معدل 0.85 ميجابت في الثانية، وناتج النطاق × التأخير 64 كيلوبايت، والزمن 600 مللي ثانية. ولو وسّعت النافذة لـ1024 كيلوبايت، المعدل يقفز لحوالي 13.6 ميجابت، وده اللي بتعمله خاصية توسيع النافذة في الأنظمة الحديثة.",
   "الفكرة دي هي سبب وجود أجهزة تسريع TCP ووكلاء في شبكات الأقمار: بيفتحوا النافذة وبيقللوا عدد الرحلات، فبيخلوا الوصلة تستخدم النطاق المتاح. وأي مطور بيشتغل على تطبيق عبر الأقمار لازم يعرف الرقم ده قبل ما يلوم الشبكة على البطء."
  ],
  "en": [
   "TCP, which carries most internet traffic, will not send more new data than a window allows before an acknowledgement arrives. So the maximum rate is the window size divided by the round-trip time. With geostationary delay and a 64 kilobyte window the rate stops below one megabit per second whatever bandwidth is available, because the protocol spends most of its time waiting for acknowledgements.",
   "It is sending parcels while allowing only a fixed number in flight before a receipt returns: if the road is long and receipts are slow, the number in flight sets your throughput, not the speed of the van.",
   "At a 64 kilobyte window and 600 ms round trip the screen computes a maximum of 0.85 Mbit/s, with a bandwidth-delay product of 64 kilobytes and 600 ms of delay. Widen the window to 1024 kilobytes and the rate jumps to about 13.6 Mbit/s, which is what window scaling does in modern systems.",
   "This is why TCP accelerators and proxies exist in satellite networks: they open the window and cut the number of round trips, letting the link use the bandwidth it has. Any developer building an application over satellite should know this figure before blaming the network for slowness."
  ]
 },
 "82": {
  "ar": [
   "أقمار الملاحة بتعمل حاجة بسيطة جدًا: بتبعت وقتها الحالي، والمستقبل بيقيس التأخير ويضربه في سرعة الضوء فيطلع مسافة. المسافة دي بتحدد دايرة حوالين القمر، والتلات دوائر من تلات أقمار بتتقاطع في نقطة واحدة على سطح الأرض. والقمر الرابع مش للتقاطع، هو لتصحيح ساعة المستقبل، لأن ساعة رخيصة بخطأ ميكروثانية واحدة بتعمل خطأ 300 متر.",
   "ده زي ما تعرف مكانك من صوت تلات مدافع في وقت واحد: المسافة اللي كل صوت قطعها بتحدد دايرة، وتقاطع التلات دواير بيديك النقطة. لكن لو ساعتك غلط ثانية، كل المسافات هتبقى غلط بنفس المقدار.",
   "عند خطأ ساعة 10 نانوثانية، الشاشة بتحسب خطأ مسافة 3.0 متر، لأن 10 × 10 أس سالب 9 × 300 ألف كم/ثانية = 3 متر. والقاعدة اللي على الشاشة: كل ميكروثانية = 300 متر، وكل نانوثانية = 30 سنتيمتر. والبطاقة التالتة بتقول أربعة أقمار مطلوبة: تلات للموقع وواحد للساعة.",
   "الفكرة دي بتفسّر ليه GPS بيحتاج ساعات ذرية على الأقمار: أي خطأ في الوقت بيتحول مباشرة لخطأ في المكان، ومعامل التحويل ثابت وقاسي. وكل تحسين في دقة الساعة بينعكس فورًا على دقة الموقع، وده اللي بيخلي أنظمة الملاحة أدق من أيام قبل الساعات الذرية بمراحل."
  ],
  "en": [
   "Navigation satellites do something simple: they broadcast their current time, and the receiver measures the delay and multiplies by the speed of light to get a distance. That distance defines a circle around the satellite, and three circles from three satellites intersect at one point on the ground. The fourth satellite is not for the intersection, it corrects the receiver clock, because a cheap clock one microsecond wrong puts you 300 metres off.",
   "It is locating yourself from three cannon shots heard at once: the distance each sound travelled defines a circle, and the intersection of three circles gives the point. But if your watch is a second off, every distance is wrong by the same amount.",
   "At a clock error of 10 nanoseconds the screen computes a distance error of 3.0 m, since 10 times 10 to the minus 9 times 300,000 km/s is 3 metres. The rule on screen: one microsecond is 300 metres and one nanosecond is 30 centimetres. The third tile says four satellites are needed, three for position and one for the clock.",
   "This explains why GPS carries atomic clocks: any timing error becomes a position error through a fixed and unforgiving conversion. Every improvement in clock accuracy shows up directly in position accuracy, which is what makes navigation far better than it was before atomic clocks."
  ]
 },
 "83": {
  "ar": [
   "خطأ الموقع = خطأ المسافة × معامل اسمه DOP. المعامل ده مش بيقيس الأجهزة، هو بيقيس الهندسة: الأقمار الموزعة في السما بتدي تقاطعًا حاد وخطأً صغير، والأقمار المتجمعة في ناحية واحدة بتدي تقاطعًا بزاوية صغيرة وخطأً مضاعف. عشان كده الأفق المسدود في المدن بيضر الدقة حتى لو الإشارة موجودة وقوية.",
   "ده زي تحديد موقعك من تقاطع خطين على خريطة: لو الخطين متعامدين، نقطة التقاطع واضحة؛ ولو شبه متوازيين، التقاطع بيمتد على مسافة طويلة والخطأ يبقى كبير. المسافة بين الخطين نفسه، والفرق في الهندسة.",
   "عند توزيع 140 درجة في السما وخطأ مسافة 5 متر، الشاشة بتحسب HDOP 2.63 وخطأ متوقع 13.1 متر. ولو نزّلت التوزيع لـ30 درجة، HDOP يقفز لحوالي 8.2، والخطأ المتوقع يبقى 41 متر. ولاحظ إن الرقم ده تقريبي من مساحة التوزيع، وليس مصفوفة DOP كاملة، لكنه بيوضح الفكرة بدقة كافية.",
   "الفكرة دي بتفسّر ليه الملاحة في الشوارع الضيقة بين العمارات بتغلط، وليه العربية بتظهر على الخريطة في شارع تاني، وليه أنظمة الملاحة الحديثة بتستخدم أقمار أكتر من نظام واحد (GPS وGLONASS وGalileo) عشان تحسّن الهندسة لما الأفق مسدود."
  ],
  "en": [
   "Position error is range error times a factor called DOP. That factor does not measure the hardware, it measures geometry: satellites spread across the sky give a sharp intersection and a small error, while satellites bunched in one direction give a shallow intersection and a multiplied error. That is why a blocked skyline in a city hurts accuracy even when the signal is present and strong.",
   "It is locating yourself from two crossing lines on a map: perpendicular lines give a crisp intersection, nearly parallel ones stretch the crossing over a long distance and the error grows. The distance between the lines is the same, the geometry differs.",
   "At 140 degrees of spread and 5 m of range error the screen computes an HDOP of 2.63 and an expected error of 13.1 m. Drop the spread to 30 degrees and HDOP jumps to about 8.2 with an expected error of 41 m. Note this is an approximation from the spread rather than a full DOP matrix, but it shows the effect clearly enough.",
   "This explains why navigation fails in narrow streets between tall buildings, why the car appears on the wrong street, and why modern receivers use satellites from several systems at once, GPS, GLONASS and Galileo, to improve geometry when the skyline is blocked."
  ]
 },
 "84": {
  "ar": [
   "ساعات الأقمار الصناعية مش بتعيش في زمن واحد مع ساعاتنا. النسبية الخاصة بتقول إن الساعة المتحركة أبطأ، فساعة القمر بتتأخر حوالي 7 ميكروثانية في اليوم بسبب سرعته. والنسبية العامة بتقول إن الساعة البعيدة عن الجاذبية أسرع، فساعة القمر بتتقدم حوالي 45 ميكروثانية في اليوم. المحصلة إن ساعة القمر بتتقدم 38 ميكروثانية في اليوم، ولو سبناها كده الخطأ يتراكم.",
   "ده زي ساعة على قمة جبل مقابل ساعة عند البحر: الاتنين بيقيسوا نفس الثانية، لكن الزمن نفسه بيمشي أسرع شوية في الأعلى. الفرق صغير جدًا، لكنه ثابت وبيتراكم، وبعد يوم كامل بيبقى فرق محسوس.",
   "الشاشة بتحسب الخطأ اليومي من 38 ميكروثانية × سرعة الضوء، فبيطلع 11,392 متر، يعني 11.4 كيلومتر في اليوم الواحد. والبطاقة التالتة بتضرب الرقم في عدد الأيام، فبعد 30 يوم الخطأ يبقى 342 كيلومتر. وده مش خطأ نظري: من غير تصحيح، النظام كان هيبقى غير صالح في أقل من ساعة.",
   "الحل الهندسي إن الأقمار بتتصمم بتردد أبطأ شوية قبل الإطلاق، وبكده الساعة على متن القمر بتشتغل بتردد يقابل 10.23 ميجاهرتز بدل 10.22999999543، فالانحراف النسبي بيتلغي والإشارة تبقى متوافقة مع الساعات الأرضية. وده واحد من أشهر الأمثلة على إن النظرية النسبية جزء من الهندسة اليومية."
  ],
  "en": [
   "Satellite clocks do not live in the same time as ours. Special relativity says a moving clock runs slow, so a satellite clock loses about 7 microseconds a day from its speed. General relativity says a clock far from gravity runs fast, so it gains about 45 microseconds a day. The net effect is that a satellite clock gains 38 microseconds a day, and left alone the error accumulates.",
   "It is a clock on a mountain top against one at sea level: both measure the same second, but time itself runs slightly faster up there. The difference is tiny, yet it is constant and accumulates, and after a full day it becomes noticeable.",
   "The screen computes the daily error as 38 microseconds times the speed of light, giving 11,392 metres, about 11.4 km a day. The third tile multiplies by the number of days, so after 30 days the error reaches 342 km. This is not theoretical: without correction the system would be unusable in under an hour.",
   "The engineering answer is that satellites are built with a slightly slower oscillator before launch, so the clock on board runs at a frequency corresponding to 10.23 MHz instead of 10.22999999543, cancelling the relativistic drift and keeping the signal aligned with ground clocks. It is one of the clearest examples of relativity sitting inside everyday engineering."
  ]
 },
 "85": {
  "ar": [
   "الأيونوسفير طبقة فيها إلكترونات حرة على ارتفاع 60 لـ1000 كيلومتر، ودي بتبطّئ الموجات الراديوية اللي بتعدي فيها. التأخير بيتناسب عكسيًا مع مربع التردد، يعني التردد العالي بيتأثر أقل بكتير: التأخير عند 1.5 جيجاهرتز أكبر 100 مرة من التأخير عند 15 جيجاهرتز. عشان كده GPS بيبعت على ترددين ويقيس الفرق بينهم عشان يصحح التأخير، وكل ما التردد يعلّي المشكلة تقل.",
   "ده زي ما تعدي في زحمة: الوقت اللي بتاخده بيتوقف على سرعتك، واللي بيجري بسرعة بيعدي أسرع. الأيونوسفير هي الزحمة، والتردد هو سرعتك.",
   "عند تردد 1.5 جيجاهرتز، الشاشة بتحسب التأخير الرأسي 1.79 متر، وعند زاوية ارتفاع 10 درجات بيبقى 10.3 متر لأن المسار في الأيونوسفير بيطول 5.76 مرة. والأرقام دي محسوبة بنموذج بيفترض محتوى إلكتروني ثابت، والأرقام الحقيقية بتتغير مع الوقت والموقع والنشاط الشمسي.",
   "الفكرة دي هي سبب وجود الاستقبال المزدوج التردد في أجهزة المساحة، وسبب استخدام Ku وKa في الاتصالات بدل النطاقات المنخفضة لما تكون عايز دقة، وسبب إن الاتصال على HF بيعتمد على انعكاس الأيونوسفير نفسه، فبيشتغل بليل وأحيانًا مش بيشتغل بالنهار حسب حالة الشمس."
  ],
  "en": [
   "The ionosphere is a layer of free electrons between 60 and 1000 km that slows radio waves passing through it. The delay is inversely proportional to the square of frequency, so a higher frequency suffers far less: at 1.5 GHz the delay is a hundred times that at 15 GHz. That is why GPS transmits on two frequencies and measures the difference to correct it, and why higher frequencies reduce the problem.",
   "It is walking through a crowd: how long you take depends on how fast you move, and the fast walker gets through quicker. The ionosphere is the crowd and the frequency is your speed.",
   "At 1.5 GHz the screen computes a vertical delay of 1.79 m, and at 10 degrees of elevation it becomes 10.3 m because the path through the ionosphere is 5.76 times longer. These figures come from a model assuming a fixed electron content, while real values vary with time, location and solar activity.",
   "This is why survey receivers are dual frequency, why Ku and Ka are used for precision links instead of low bands, and why HF communication depends on the ionosphere reflecting the signal, working at night and sometimes failing by day as the Sun changes."
  ]
 },
 "86": {
  "ar": [
   "كل ما القمر يقرب من الأفق، تلات حاجات بتحصل في نفس الوقت: المسافة المائلة تزيد، والهواء في المسار يزيد لأن الموجة بتعدي مايل، وزاوية الهوائي بتبقى أقل كفاءة. النتيجة فقد إضافي من 2 لـ4 dB في المدار الثابت، ومن 6 لـ10 dB في المدار المنخفض، ومعاه حساسية أعلى للعوائق والأمطار والمباني.",
   "ده زي ما تبص على حاجة من فوق حيطة: وهي عالية قدامك شايفها نضيفة، ولما تنزل على جنب، بيبقى فيه حيطة وهوا ودخان في المسار، والرؤية تسوء. نفس الشيء اللي عايز تشوفه، مسار مختلف.",
   "عند زاوية ارتفاع 90 درجة، يعني القمر فوق الرأس، الشاشة بتحسب الفقد الإضافي صفر، والمسافة 35,786 كيلومتر، وكتلة الهواء 1.0. ولو نزّلت الزاوية لـ10 درجات، المسافة تزيد لحوالي 40,600 كيلومتر، وكتلة الهواء تبقى 5.76 مرة، والفقد الإضافي يقرب من 3 dB في المدار الثابت وأكتر في المنخفض.",
   "الفكرة دي هي سبب الحد الأدنى لزاوية الارتفاع اللي بتحدده المحطات، عادة 5 لـ10 درجات: أي مرور أقل من كده بيكلّف قدرة أكتر ويبقى عرضة للعوائق، ومش بيستاهل. وهي كمان سبب تفضيل المحطات للأقمار العالية في السما ورفض المرورات الجانبية الطويلة."
  ],
  "en": [
   "As a satellite drops towards the horizon three things happen together: the slant range grows, the air in the path grows because the wave travels at a slant, and the antenna becomes less efficient at that angle. The result is 2 to 4 dB of extra loss in geostationary orbit and 6 to 10 dB in low orbit, with greater sensitivity to obstacles, rain and buildings.",
   "It is looking at something over a wall: high and in front of you it is crisp, lower and to the side there is wall, air and smoke in the way and the view degrades. Same object, different path.",
   "At 90 degrees of elevation, satellite overhead, the screen computes zero extra loss, a range of 35,786 km and an air mass of 1.0. Lower it to 10 degrees and the range grows to about 40,600 km, the air mass becomes 5.76, and extra loss approaches 3 dB in geostationary orbit and more in low orbit.",
   "This is why stations set a minimum elevation, usually 5 to 10 degrees: anything lower costs more power and is vulnerable to obstructions, so it is not worth using. It is also why stations prefer satellites high in the sky and reject long low passes."
  ]
 },
 "87": {
  "ar": [
   "المحطة الأرضية مش شايفة القمر طول اليوم: القمر المنخفض بيظهر فوق الأفق عدة مرات، وكل مرة دقايق معدودة. وزمن الاتصال اليومي = عدد المرورات × مدة المرور، والرقم ده هو اللي بيحدد كمية البيانات اللي تقدر تنزّلها في اليوم. عشان كده أنظمة التصوير بتعتمد على محطات كتير موزعة على الكرة الأرضية، أو على روابط بين الأقمار تنقل البيانات لحد ما توصل محطة.",
   "ده زي حد بيعدي قدام شباكك كام مرة في اليوم: كل مرة بيعدي بياخد دقايق، ولو عايز تسلّمه حاجة لازم تكون مستني في الوقت الصح. عايز تسلّم أكتر؟ تحتاج شبابيك أكتر أو طريق أسرع.",
   "عند ارتفاع 550 كيلومتر وحد ارتفاع 10 درجات، الشاشة بتحسب مدة المرور 7.9 دقيقة، واللفات في اليوم حوالي 15، والمرورات المفيدة 4، فزمن الاتصال اليومي 32 دقيقة. والفرق بين 15 لفة و4 مرورات مهم: القمر بيلف 15 مرة، لكنه بيعدي فوق المحطة في 4 بس، لأن المدار بيلف حوالين الأرض ومحطتك بتشوف جزء صغير من السماء.",
   "الرقم ده هو اللي بيحدد جدولة التنزيل: قمر تصوير بيجمع صور طول اليوم، وبيستغل 32 دقيقة عشان ينزّلها. ولو الصور كتير، إما محطات أكتر أو روابط بين الأقمار أو ضغط أفضل. وكل ثانية اتصال ليها قيمة، عشان كده المهندسين بيحسبوا معدل البيانات المطلوب من نفس الرقم ده."
  ],
  "en": [
   "A ground station does not see the satellite all day: a low satellite rises above the horizon several times and each pass lasts minutes. Daily contact time is passes times pass duration, and that figure sets how much data you can download in a day. That is why imaging systems rely on many stations spread around the globe, or on inter-satellite links that carry data along until it reaches one.",
   "It is someone passing your window a few times a day: each pass lasts minutes, and if you want to hand something over you must be waiting at the right time. Want to hand over more? You need more windows or a faster road.",
   "At 550 km and a 10 degree minimum elevation the screen computes a pass of 7.9 minutes, about 15 orbits a day, 4 useful passes, and therefore 32 minutes of daily contact. The gap between 15 orbits and 4 passes matters: the satellite circles 15 times but passes over your station only 4, because the orbit goes round the Earth while your station sees a small patch of sky.",
   "This figure drives downlink scheduling: an imaging satellite collects pictures all day and uses those 32 minutes to dump them. If there is more data than that, you add stations, inter-satellite links, or better compression. Every second of contact has value, which is why engineers size the data rate from this same number."
  ]
 },
 "88": {
  "ar": [
   "وصلة التلمتري، يعني البيانات اللي القمر بيبعتها للأرض عن حالته، بتتصمم بهامش فوق حساسية المستقبل. المشكلة إن الهامش ده بيتاكل مع انخفاض زاوية الارتفاع، لأن المسافة تطول والهواء في المسار يزيد. عشان كده المحطة بتحسب الهامش لحظيًا وبتقرر معدل بيانات مناسب، وإلا المرور ينقطع في أسوأ لحظة، وهي غالبًا اللحظة اللي فيها بيانات مهمة.",
   "ده زي إشارة الواي فاي في أوضة كبيرة: قريب من الراوتر عندك هامش كبير وتقدر تشغّل فيديو، وبعيد الهامش يقرب من الصفر والفيديو يقف. الحل إنك تنزّل الجودة، أو تقرّب، أو تحط راوتر تاني.",
   "عند زاوية ارتفاع 20 درجة وارتفاع 550 كيلومتر، الشاشة بتحسب المسافة المائلة 1,294 كيلومتر، وC/N0 يساوي 82 dBHz، والهامش 27 dB فوق الحد المطلوب. ولو نزّلت الزاوية لـ5 درجات، المسافة تزيد أكتر من 2,000 كيلومتر، والهامش ينزل بحوالي 5 dB. والرقم ده مش كبير، لكنه بيفرق لما تكون على حد التصميم.",
   "الفكرة دي هي أساس معدل البيانات المتغيّر في الأقمار الحديثة: النظام بيقلل السرعة في بداية المرور ونهايته وبيزودها في وسطه، فبيستفيد من كل ثانية. ونفس المبدأ موجود في الواي فاي والـ4G، بس هنا القمر بيتحرك وإنت واقف."
  ],
  "en": [
   "The telemetry link, the data a satellite sends down about its own state, is designed with a margin above receiver sensitivity. That margin is eaten away as elevation falls, because the path lengthens and the air in it grows. So the station computes the margin moment by moment and picks a data rate to match, otherwise the pass drops out at the worst moment, usually the one carrying the important data.",
   "It is Wi-Fi in a large room: near the router you have plenty of margin and can stream video, far away the margin approaches zero and the video stalls. The answer is lower quality, move closer, or add another router.",
   "At 20 degrees of elevation and 550 km the screen computes a slant range of 1,294 km, C/N0 of 82 dBHz, and 27 dB of margin above the requirement. Drop the elevation to 5 degrees and the range exceeds 2,000 km while the margin falls by about 5 dB. That is not a huge number, but it decides everything when you sit at the design edge.",
   "This is the basis of variable data rate in modern satellites: the system slows at the start and end of a pass and speeds up in the middle, using every second. The same principle runs in Wi-Fi and 4G, except that here the satellite moves while you stand still."
  ]
 },
 "89": {
  "ar": [
   "القمر في المدار مش ساكن: جاذبية الشمس والقمر والأرض غير المتساوية بتزيحه ببطء من موقعه. عشان يفضل في مكانه، لازم يصحح باستمرار بمحركات صغيرة، وكل تصحيح بيستهلك وقود. تصحيح الشمال-جنوب أغلى من الشرق-غرب لأنه بيغيّر ميل المدار نفسه، وده بياخد طاقة أكتر. والقمر لما الوقود يخلص بيبقى قمر ميت حتى لو أجهزته كلها شغالة.",
   "ده زي ما تفضل تعوّم قارب في نهر جاري: لو سبت الدفة، التيار بياخدك. لازم تحرّك الدفة باستمرار عشان تفضل في نفس المكان، والبنزين اللي بتصرفه هو عمر القارب.",
   "عند عمر تشغيلي 15 سنة وتصحيح سنوي 50 متر في الثانية، الشاشة بتحسب Δv كلي 750 متر في الثانية، والوقود المطلوب 22.5% من كتلة القمر، من معادلة الصاروخ بدفع نوعي 300 ثانية. ولو استخدمت دفع كهربي بدفع نوعي أعلى بكتير، نفس الـΔv يستهلك وقود أقل بكثير، وعشان كده الأقمار الحديثة بتستخدمه رغم إن دفعه ضعيف.",
   "الفكرة دي هي اللي بتحدد عمر القمر التجاري: مش الإلكترونيات، هي الوقود. وعشان كده في نهاية العمر بيتبعت لمدار أعلى اسمه المقبرة، عشان ما يبقاش خطر على الأقمار الشغالة، وده إجراء إلزامي في معظم التراخيص."
  ],
  "en": [
   "A satellite is not still in orbit: the unequal pull of the Sun, Moon and Earth slowly pushes it off station. To stay put it must correct continuously with small thrusters, and every correction burns fuel. North-south corrections cost more than east-west ones because they change the orbital inclination itself, which takes more energy. When the fuel runs out the satellite is dead even if every box on board still works.",
   "It is holding a boat steady in a flowing river: let go of the rudder and the current takes you. You must keep steering to stay in place, and the fuel you burn is the boat lifespan.",
   "At 15 years of life and 50 m/s of correction each year the screen computes a total of 750 m/s and 22.5 percent of the satellite mass in propellant, from the rocket equation at 300 seconds of specific impulse. Use electric propulsion with far higher specific impulse and the same delta-v costs much less propellant, which is why modern satellites use it despite the low thrust.",
   "This is what sets the commercial life of a satellite: not the electronics, the fuel. That is why at end of life it is moved to a higher graveyard orbit so it cannot endanger working satellites, a step required by most licences."
  ]
 },
 "90": {
  "ar": [
   "معادلة الصاروخ بتقول إن كل زيادة في السرعة المطلوبة بتكلّف كتلة وقود بنسبة أسّية: نسبة الكتلة الابتدائية للنهاية = e أس (Δv ÷ سرعة العادم). يعني عشان توصل لسرعة 9.4 كيلومتر في الثانية بسرعة عادم 4.5، محتاج نسبة كتلة 8.1، يعني 87.6% من الصاروخ وقود. والعشان كده الصواريخ بتتقسّم لمراحل: بنرمي الخزانات الفارغة والمحركات اللي خلصت، فالكتلة اللي لازم تتسارع تقل، والوقود المطلوب يقل معاها.",
   "ده زي ما تحمل أكل لرحلة طويلة: كل ما الرحلة أطول، الأكل نفسه بيبقى وزن، فمحتاج تحمل أكل إضافي عشان تشيل الأكل. ولو قسمت الرحلة لمحطات وبتاكل كل جزء في وقته، الحمل بيقل والرحلة تبقى أسهل.",
   "عند Δv 9.4 كيلومتر في الثانية وسرعة عادم 4.5، الشاشة بتحسب نسبة الكتلة 8.1 ونسبة الوقود 87.6%. ولو نزّلت Δv لـ7.8، وهي سرعة المدار المنخفض الحقيقية مع خسائر الجاذبية والسحب، النسبة تنزل لحوالي 5.7 والوقود 82%. وكل واحد كيلومتر في الثانية زيادة في السرعة المطلوبة بيضيف وقودًا بنسبة كبيرة.",
   "الفكرة دي هي أساس تصميم كل صاروخ في العالم: المراحل، والوقود الصلب للمراحل الأولى، وإعادة استخدام المرحلة الأولى. وأي شركة بتوعد بتخفيض تكلفة الإطلاق بتشتغل على المعادلة دي: تقلل الكتلة اللي لازم تتسارع، أو تعيد استخدامها بدل ما ترميها."
  ],
  "en": [
   "The rocket equation says every extra bit of speed costs propellant mass exponentially: the ratio of initial to final mass is e to the power delta-v over exhaust velocity. To reach 9.4 km/s with an exhaust velocity of 4.5 the ratio is 8.1, meaning 87.6 percent of the rocket is propellant. That is why rockets are staged: empty tanks and spent engines are dropped, so the mass that must be accelerated falls and the fuel needed falls with it.",
   "It is carrying food for a long journey: the longer the trip the more the food weighs, so you must carry extra food just to carry the food. Split the journey into stops and eat each leg as you go, and the load drops and the trip gets easier.",
   "At 9.4 km/s and an exhaust velocity of 4.5 the screen computes a mass ratio of 8.1 and 87.6 percent propellant. Lower delta-v to 7.8, the real low-orbit figure once gravity and drag losses are counted, and the ratio falls to about 5.7 with 82 percent propellant. Every extra kilometre per second of required speed adds a large amount of fuel.",
   "This is the basis of every rocket design: staging, solid boosters for first stages, reusing the first stage. Any company promising cheaper launch is working on this equation, cutting the mass that must be accelerated or reusing it instead of throwing it away."
  ]
 },
 "91": {
  "ar": [
   "الروابط البينية بين الأقمار بتخلّي الأسطول شبكة واحدة مش مجموعة أقمار منفصلة: البيانات بتتنقل من قمر لقمر لحد ما توصل لمحطة أرضية قريبة. الميزة إنك مش محتاج محطة تحت كل قمر، والتأخير أقل بكتير من المدار الثابت. التحدي إن القمرين بيتحركوا، فلازم توجيه مستمر ودقيق، وده اللي خلى الروابط الضوئية بالليزر تنتشر في الأنظمة الحديثة لأنها بتدي نطاق أوسع وهوائي أصغر.",
   "ده زي سلسلة ناس بتمرم دلو مية من بئر بعيد: كل واحد بيمرمه لللي جنبه بدل ما كل واحد يمشي للبئر بنفسه. الشغل الكلي أقل، بس لازم كل واحد يمسك الدلو صح في الوقت الصح.",
   "عند مسافة 2,000 كيلومتر بين قمرين وتردد 155 جيجاهرتز، الشاشة بتحسب المسافة 2,000 كيلومتر، والتأخير 6.7 مللي ثانية، والفقد 202 dB. والتأخير ده أقل من تأخير المدار الثابت بحوالي 20 مرة، وده اللي بيخلي المسار عبر عدة أقمار يفضل أسرع من قمر واحد عالي.",
   "الفكرة دي هي اللي بتخلي الإنترنت الفضائي الحديث ممكن بدون محطات أرضية في كل بلد: البيانات بتعدي في السما لحد ما توصل محطة قريبة من الوجهة. والتمن إن كل قمر لازم يكون فيه أجهزة توجيه دقيقة جدًا، وده بيزوّد التعقيد والتكلفة والوزن."
  ],
  "en": [
   "Inter-satellite links turn a constellation into one network rather than a set of separate satellites: data passes from satellite to satellite until it reaches a nearby ground station. The advantage is that you do not need a station under every satellite, and the delay is far lower than geostationary. The challenge is that the satellites move, so pointing must be continuous and precise, which is why laser links are spreading in modern systems: wider bandwidth in a smaller aperture.",
   "It is a chain of people passing a bucket of water from a distant well: each hands it to the next instead of everyone walking to the well. Total effort is lower, but each must catch the bucket at the right moment.",
   "At 2,000 km between satellites and 155 GHz the screen computes a 2,000 km path, 6.7 ms of delay and 202 dB of loss. That delay is about twenty times less than geostationary, which is what makes a route across several satellites faster than one high satellite.",
   "This is what makes modern satellite internet possible without a ground station in every country: data travels through the sky until it reaches a station near the destination. The price is that every satellite carries very precise pointing hardware, which adds complexity, cost and mass."
  ]
 },
 "92": {
  "ar": [
   "الأسطول بيتوصف بثلاثة أرقام: عدد المستويات المدارية، وعدد الأقمار في كل مستوى، والميل. التباعد بين المستويات بيحدد التغطية على خطوط العرض المختلفة، والتباعد داخل المستوى بيحدد إعادة الزيارة. والقيود مش هندسية بس: فيه قيود تشغيلية زي تجنّب التصادم، ومناطق الإطلاق، والطيف الترددي، وكل زيادة في العدد بتزيد التعقيد والصيانة.",
   "ده زي تنظيم كراسي في ملعب على حلقات وممرات: كل ما تزيد الحلقات، التغطية تبقى أكثف، لكن حركة الناس بين الحلقات تبقى أعقد، ولازم تنسّق مين يقعد فين عشان محدش يدوس على حد.",
   "عند 24 مستوى و22 قمر في كل مستوى، الشاشة بتحسب الإجمالي 528 قمر، والتباعد داخل المستوى 16.4 درجة، والتباعد بين المستويات 7.5 درجة. والتباعد داخل المستوى محسوب 360 ÷ 22، والتباعد بين المستويات 180 ÷ 24 لأن المستويات بتغطي نصف دايرة بس قبل ما تتكرر على الناحية التانية.",
   "الأرقام دي هي اللي بتشرح الفرق بين مشروع صغير ببضع مئات من الأقمار ومشروع ضخم بآلاف: كل مستوى إضافي بيحتاج إطلاق منفصل ومدار محسوب، وكل قمر إضافي بيحتاج طاقة ووقود وصيانة. والتصميم الجيد بيوصل للتغطية المطلوبة بأقل عدد ممكن."
  ],
  "en": [
   "A constellation is described by three numbers: how many orbital planes, how many satellites per plane, and the inclination. Plane spacing sets coverage at different latitudes and in-plane spacing sets revisit. The constraints are not only geometric: collision avoidance, launch sites and spectrum all bind, and every extra satellite adds complexity and upkeep.",
   "It is arranging seats in a stadium in rings and aisles: more rings means denser coverage, but movement between rings gets harder and you must agree who sits where so nobody steps on anyone.",
   "At 24 planes of 22 satellites the screen computes 528 satellites in total, 16.4 degrees of in-plane spacing and 7.5 degrees between planes. In-plane spacing is 360 over 22, and plane spacing is 180 over 24 because the planes cover half a circle before repeating on the other side.",
   "These figures explain the difference between a small project of a few hundred satellites and a huge one of thousands: each extra plane needs its own launch and computed orbit, and each extra satellite needs power, fuel and maintenance. Good design reaches the required coverage with the smallest possible count."
  ]
 },
 "93": {
  "ar": [
   "القمر بياخد كهرباه من ألواح شمسية، والبطاريات بتشتغل في الظل. في المدار الثابت الظل بيحصل حوالي الاعتدالين وبيطول ساعة وشوية، وفي المدار المنخفض الظل بيحصل كل لفة ويطول حوالي 35 دقيقة. مساحة الألواح بتتحسب من الحمل ÷ (الإشعاع الشمسي × كفاءة الخلايا)، وسعة البطارية من الحمل × مدة الظل ÷ كفاءة التفريغ، والاتنين بيدخلوا في كتلة الإطلاق.",
   "ده زي بيت فيه ألواح شمسية وبطارية: النهار الألواح بتشحن وتشغّل البيت، وبالليل البطارية بتصرف. لو الليل طويل أو الاستهلاك عالي، البطارية تكبر، ولو النهار غايم كتير، الألواح تكبر.",
   "عند حمل 5 كيلووات ومدة ظل 35 دقيقة، الشاشة بتحسب مساحة الألواح 12.2 متر مربع، لأن 5000 وات ÷ (1361 وات لكل متر مربع × 0.3) = 12.2. وسعة البطارية 3.65 كيلووات ساعة، لأن 5 كيلووات × 35 دقيقة ÷ 60 ÷ 0.8 = 3.65. والـ0.8 هي كفاءة التفريغ، والـ1361 هي الإشعاع الشمسي خارج الغلاف الجوي.",
   "الفكرة دي بتحكم كتلة القمر بالكامل: ألواح أكبر معناها وزن أكبر ومقاومة هواء أكبر في المدار المنخفض، وبطارية أكبر معناها وزن أكبر كمان. وعشان كده الأقمار الحديثة بتستخدم ألواح قابلة للطي وخلايا عالية الكفاءة، والتصميم الحراري والكهربي بيتعملوا مع بعض من أول يوم."
  ],
  "en": [
   "A satellite draws power from solar panels and runs on batteries during eclipse. In geostationary orbit eclipses come around the equinoxes and last a little over an hour, while in low orbit they happen every lap for about 35 minutes. Panel area comes from load divided by solar irradiance times cell efficiency, battery capacity from load times eclipse length over discharge efficiency, and both feed straight into launch mass.",
   "It is a house with solar panels and a battery: by day the panels charge and run the house, at night the battery drains. A long night or heavy use means a bigger battery, a cloudy climate means bigger panels.",
   "At a 5 kW load and a 35 minute eclipse the screen computes 12.2 square metres of panels, since 5000 W divided by 1361 W per square metre times 0.3 is 12.2, and a battery of 3.65 kWh, since 5 kW times 35 minutes over 60 over 0.8 is 3.65. The 0.8 is discharge efficiency and 1361 is solar irradiance above the atmosphere.",
   "This governs the whole mass of a satellite: larger panels mean more weight and more drag in low orbit, and a larger battery adds weight too. That is why modern satellites use folding panels and high-efficiency cells, and why thermal and electrical design are done together from day one."
  ]
 },
 "94": {
  "ar": [
   "القمر بيستقبل حوالي 1361 وات لكل متر مربع من الشمس، وبيشعّ حرارة للفضاء حسب قانون ستيفان-بولتزمان. حرارة التوازن بتطلع من موازنة اللي بيدخل مع اللي بيخرج: (الإشعاع الممتص ÷ (ثابت ستيفان × الانبعاثية)) أس ربع. وده معناه إن اللون والطلاء بيفرقوا جدًا: سطح غامق بيمتص كتير وبيسخن، وسطح لامع بيعكس وبيفضل أبرد.",
   "ده زي عربية واقفة في الشمس: الكابوت الأسود بيسخن جدًا والفضي بيفضل أبرد، مع إن الاتنين تحت نفس الشمس. الفرق في الامتصاص، مش في الإشعاع.",
   "عند امتصاصية 0.9 وانبعاثية 0.9، الشاشة بتحسب حرارة التوازن 394 كلفن، يعني 120 درجة مئوية. ولو نزّلت الامتصاصية لـ0.2 مع نفس الانبعاثية، الحرارة تنزل لحوالي 250 كلفن، يعني 23 تحت الصفر. الفرق بين 120 فوق و23 تحت هو طلاء فقط، وده بيوضح ليه التصميم الحراري علم لوحده.",
   "الفكرة دي بتفسّر ليه الأقمار بتتغطى بأغلفة عاكسة متعددة الطبقات، وليه فيه مشعّات حرارية ومرايا وأنابيب حرارية، وليه الإلكترونيات بتشتغل في نطاق حراري ضيق. وأي خطأ في الحساب ده معناه عمر أقصر أو أجهزة تتعطل، مش مجرد رقم على شاشة."
  ],
  "en": [
   "A satellite receives about 1361 watts per square metre from the Sun and radiates heat to space by the Stefan-Boltzmann law. Equilibrium temperature comes from balancing what enters against what leaves: absorbed irradiance divided by the Stefan constant times emissivity, all to the quarter power. The consequence is that colour and coating matter enormously: a dark surface absorbs and heats, a shiny one reflects and stays cool.",
   "It is a car parked in the sun: the black bonnet gets very hot while the silver one stays cooler, under the same sun. The difference is absorption, not the sunlight.",
   "At absorptivity 0.9 and emissivity 0.9 the screen computes an equilibrium temperature of 394 K, which is 120 degrees Celsius. Lower absorptivity to 0.2 at the same emissivity and it falls to about 250 K, 23 below zero. The gap between 120 above and 23 below is a coating, which shows why thermal design is a discipline of its own.",
   "This explains why satellites are wrapped in multilayer reflective blankets, why they carry radiators, mirrors and heat pipes, and why electronics must live inside a narrow temperature band. An error in this arithmetic costs life or equipment, not just a number on a screen."
  ]
 },
 "95": {
  "ar": [
   "كل اصطدام في المدار بيولّد شظايا، وكل شظية بتزيد احتمال الاصطدام اللي بعده، وده اللي بنسميه تأثير كيسلر: سلسلة بتغذي نفسها. السرعات النسبية في المدار المنخفض من 10 لـ15 كيلومتر في الثانية، يعني حبة بحجم سنتيمتر بتحمل طاقة رصاصة، فالتصادم مش بيعمل خدش، بيعمل انفجار. وإدارة الحطام بقت جزء من تصميم أي أسطول: إخراج من المدار في نهاية العمر، ومناورات تجنّب، وتتبّع مستمر.",
   "ده زي حطام على طريق سريع: كل حادثة بتولّد شظايا على الأسفلت، وكل شظية بتزوّد احتمال الحادثة اللي بعدها، لحد ما الطريق يبقى غير قابل للاستخدام. الفرق إن الطريق ممكن يتنضف، والمدار لأ.",
   "عند 36,000 جسم متتبَّع ومساحة مكافئة 10 متر مربع، الشاشة بتحسب احتمال اصطدام سنوي 3.6 × 10 أس سالب 3، يعني حوالي واحد في كل 278 سنة. الرقم صغير لقمر واحد، لكن لو عندك 500 قمر في نفس النطاق، الاحتمال يتجمع ويبقى جزء من التخطيط اليومي.",
   "الفكرة دي هي سبب قواعد الإخراج من المدار في نهاية العمر، وسبب التزام معظم المشغلين بمدارات إخراج أو حرق في الغلاف الجوي. وهي كمان سبب تطوّر خدمات مراقبة الحطام: لأن التصادم مش بيحصل كل يوم، لكن لما يحصل بيعمل حطام يفضل عشرات السنين."
  ],
  "en": [
   "Every collision in orbit creates fragments, and each fragment raises the chance of the next collision, the Kessler effect: a chain that feeds itself. Relative speeds in low orbit run from 10 to 15 km/s, so a centimetre-sized object carries the energy of a bullet, and an impact is not a scratch but an explosion. Debris management is now part of constellation design: deorbit at end of life, avoidance manoeuvres, continuous tracking.",
   "It is debris on a motorway: every crash scatters fragments on the tarmac, each fragment raises the chance of the next crash, until the road is unusable. The difference is that a road can be swept and an orbit cannot.",
   "At 36,000 tracked objects and 10 square metres of equivalent area the screen computes an annual collision probability of 3.6 times 10 to the minus 3, about one in 278 years. That is small for one satellite, but with 500 satellites in the same shell the probabilities add up and become part of daily planning.",
   "This is why end-of-life disposal rules exist and why most operators commit to deorbit or burn up in the atmosphere. It is also why debris monitoring services have grown: collisions are rare, but when one happens the fragments last for decades."
  ]
 },
 "96": {
  "ar": [
   "لما الشمس تبقى على نفس خط النظر بين المحطة والقمر، ضوضاء الشمس، ودرجة حرارتها حوالي 10,000 كلفن، بتغلب الإشارة الضعيفة، والوصلة تنقطع دقايق. ده بيحصل في الاعتدالين لأن الشمس بتعدي على خط الاستواء السماوي اللي فيه مدارات الأقمار الثابتة. المدة بتعتمد على عرض حزمة الطبق: طبق أكبر = حزمة أضيق = انقطاع أقصر.",
   "ده زي ما الشمس تدخل في عينك وإنت بتصور: مش لأن الكاميرا وحشة، لأن فيه مصدر نور أقوى بكتير في نفس الاتجاه. تستنى ثانية أو تتحرك، وترجع تصور.",
   "عند قطر طبق 3.7 متر، الشاشة بتحسب عرض الحزمة 0.47 درجة، والمدة اليومية للانقطاع 4.0 دقيقة، لأن المدة بتتحسب من (عرض الحزمة + قطر الشمس) ÷ معدل حركة الشمس في السما. ولو كبّرت الطبق لـ8 متر، الحزمة تضيق والمدة تقل لحوالي 2.4 دقيقة، وده مكسب جانبي للطبق الكبير.",
   "الفكرة دي عملية في التشغيل: المشغلين بيحسبوا مواعيد الانقطاع مقدمًا وينشروها، وبيجدولوا الصيانة أو تحويل المسار لموقع تاني في الوقت ده. والانقطاع مش عطل، هو ظاهرة فلكية معروفة، والفرق بين مشغل محترف ومشغل مبتدئ هو إن الأول عارف إنها جاية."
  ],
  "en": [
   "When the Sun lines up with the path between station and satellite, solar noise at about 10,000 K overwhelms the weak signal and the link drops for minutes. It happens around the equinoxes because the Sun crosses the celestial equator where geostationary satellites sit. Duration depends on dish beamwidth: a larger dish means a narrower beam and a shorter outage.",
   "It is the Sun getting into your eye while you photograph: not a bad camera, just a far stronger source in the same direction. Wait a moment or move, and shoot again.",
   "At 3.7 m of dish the screen computes a beamwidth of 0.47 degrees and a daily outage of 4.0 minutes, since the duration comes from beamwidth plus the Sun diameter divided by how fast the Sun moves across the sky. Grow the dish to 8 m and the beam narrows and the outage falls to about 2.4 minutes, a side benefit of a big dish.",
   "This matters operationally: operators compute outage times in advance and publish them, and schedule maintenance or reroute traffic to another site during the window. The outage is not a fault, it is known astronomy, and the difference between a professional operator and an amateur is that the first one saw it coming."
  ]
 },
 "97": {
  "ar": [
   "المدار الثابت قوس واحد على ارتفاع واحد، والمواقع فيه محدودة ومطلوبة من كل الدول. التباعد بين الأقمار بيتحدد بخطأ التوجيه وعرض الحزمة: درجتين شائع، وأقل من كده محتاج تحكم أدق وهوائيات أكبر. والتوزيع بيتحدد بالاتحاد الدولي للاتصالات، اللي بيسجل المواقع مقدمًا، وده اللي بيمنع التداخل ويخلي «الموقع المداري» أصل تجاري بيتشترى ويتباع.",
   "ده زي مواقف سيارات على شارع دائري: المساحة الكلية ثابتة، وكل موقف له مكان محدد، والتوزيع بيتنظم باتفاق عشان محدش يقف على حد. والمكان القريب من المدخل بيبقى أغلى، زي الموقع اللي فوق سوق كبير.",
   "عند تباعد 2 درجة، الشاشة بتحسب عدد المواقع 180 موقع على القوس الكامل 360 درجة. ولو التباعد نزل لـ0.5 درجة، العدد يطلع 720، لكن كل موقع محتاج هوائي أكبر وتحكم توجيه أدق، وده يرفع تكلفة القمر. ولو زاد لـ5 درجات، العدد ينزل لـ72 بس، وده مش عملي لعدد الدول اللي عايزة مواقع.",
   "الفكرة دي بتفسّر ليه ملفات الترددات والمواقع عند الاتحاد الدولي للاتصالات بتاخد سنين، وليه الدول بتحجز مواقع قبل ما يكون عندها أقمار، وليه المدار الثابت أصل استراتيجي مش مجرد ارتفاع. وفي نفس الوقت، ده أحد الأسباب اللي خلت الأنظمة المنخفضة جاذبة: مفيش فيها مواقف محدودة بنفس الطريقة."
  ],
  "en": [
   "Geostationary orbit is one arc at one altitude, and its slots are limited and wanted by every country. Spacing between satellites is set by pointing accuracy and beamwidth: two degrees is common, and tighter spacing demands finer control and larger antennas. Allocation is governed by the International Telecommunication Union, which registers slots in advance, which is what prevents interference and makes an orbital slot a tradable asset.",
   "It is parking spaces on a circular street: the total space is fixed, each space has a position, and allocation is agreed so nobody parks on top of anyone. A space near the entrance costs more, like a slot above a large market.",
   "At 2 degrees of spacing the screen computes 180 slots around the full 360 degree arc. Tighten to 0.5 degrees and the count becomes 720, but each slot then needs a larger antenna and finer pointing, raising satellite cost. Loosen to 5 degrees and the count falls to 72, which is not workable for the number of countries wanting slots.",
   "This explains why ITU filings take years, why countries reserve slots before they own satellites, and why geostationary orbit is a strategic asset rather than just an altitude. It is also part of why low constellations are attractive: they have no such fixed car park."
  ]
 },
 "98": {
  "ar": [
   "أقمار الملاحة بتبعت بقدرة صغيرة، عشرات الواط، من مسافة 20 ألف كيلومتر، فالإشارة عند الأرض حوالي سالب 130 dBm، يعني أضعف من أرضية الضوضاء الحرارية. المستقبل بيقدر يستخدمها لأنه بيعرف الكود بالظبط، فبيجمّع الإشارة على مدى طويل ويكسب حوالي 43 dB كسب معالجة. لكن الميزة دي هي نفسها نقطة الضعف: أي مشوّش صغير قريب من الأرض بيقدر يغطي على الإشارة، لأن قوته أعلى بكتير من إشارة القمر.",
   "ده زي واحد بيتكلم بصوت واطي جدًا في أوضة مزعجة: إنت بتقدر تفهمه لأنك مركز ومستني كلامه بالظبط، لكن لو حد جنبك رفع صوته شوية، خلاص مش هتسمعه.",
   "عند قدرة مشوّش سالب 110 dBm، الشاشة بتحسب الهامش صفر، يعني التشويش بقى على حد قدرة الاستقبال. والهامش بيتحسب من C/N0 النموذجي 45 dBHz ناقص نسبة المشوّش للإشارة ناقص هامش التنفيذ 25 dB. ولو المشوّش نزل لسالب 120، الهامش يبقى 10 dB والاستقبال يشتغل عادي.",
   "الفكرة دي بتفسّر ليه التشويش على GPS بيحصل بأجهزة رخيصة جدًا، وليه النطاقات المجاورة محمية تنظيميًا بقواعد صارمة، وليه بعض الدول بتمنع بيع أجهزة تشويش الملاحة. وبتفسّر كمان ليه المستقبلات العسكرية بتستخدم هوائيات موجّهة بتقلل استقبال الإشارات من الأفق."
  ],
  "en": [
   "Navigation satellites transmit tens of watts from 20,000 km, so the signal at the ground is about minus 130 dBm, weaker than the thermal noise floor. A receiver can still use it because it knows the code exactly, integrating over a long time for about 43 dB of processing gain. That same feature is the weakness: any small jammer near the ground can drown the signal, because its power is far above the satellite.",
   "It is someone speaking very quietly in a noisy room: you can follow them because you are listening for exactly their words, but if someone beside you raises their voice a little, they are gone.",
   "At a jammer power of minus 110 dBm the screen computes zero margin, meaning the interference has reached the receive threshold. Margin is computed from a typical C/N0 of 45 dBHz minus the jammer-to-signal ratio minus a 25 dB implementation margin. Drop the jammer to minus 120 and the margin is 10 dB and reception works normally.",
   "This explains why GPS can be jammed with very cheap equipment, why neighbouring bands are protected by strict regulation, and why some countries ban the sale of navigation jammers. It also explains why military receivers use directional antennas that reject signals from the horizon."
  ]
 },
 "99": {
  "ar": [
   "سعة الحزمة بتتحسب من عرض النطاق × الكفاءة الطيفية، وبعدين بتتقسم على عدد المستخدمين المتصلين. الرقم النهائي بيتحدد بنسبة الاشتراك الزائد، يعني عدد المشتركين مقابل عدد اللي بيستخدموا في نفس اللحظة، وحجم الحزمة نفسه. وكل ما الحزم تبقى أصغر وأكتر، السعة لكل مستخدم تبقى أعلى، وده الفرق العملي بين قمر تقليدي وقمر عالي الإنتاجية.",
   "ده زي ما تقسم سرعة الإنترنت في البيت على عدد الأجهزة المتصلة: نفس الخط، لكن كل ما الأجهزة تكتر، نصيب كل جهاز يقل. ولو الجهاز اللي في أوضة بعيدة خد حزمة خاصة، سرعته تبقى أحسن.",
   "عند عرض نطاق 500 ميجاهرتز وكفاءة 3 بت لكل هرتز، الشاشة بتحسب سعة الحزمة 1,500 ميجابت في الثانية، ولو فيه 300 مستخدم متزامن، نصيب كل واحد 5 ميجابت في الثانية. والرقم ده متوسط بافتراض إن كل المستخدمين بيستخدموا في نفس اللحظة، وده مش بيحصل في الواقع، فالمشغل بيبيع اشتراكات أكتر من السعة، وده الاشتراك الزائد.",
   "الفكرة دي هي اللي بتفسّر ليه السرعة بتختلف من وقت للتاني: في وقت الذروة نصيبك يقل، وفي الفجر يزيد. وهي كمان اللي بتفسّر ليه الأقمار عالية الإنتاجية غيّرت السوق: نفس القدرة موزعة على حزم صغيرة كتير، فكل مستخدم بياخد جزء محجوز بدل ما يزاحم الجميع."
  ],
  "en": [
   "Beam capacity is bandwidth times spectral efficiency, then divided among the connected users. The final figure depends on the overbooking ratio, subscribers against simultaneous users, and on how large the beam is. Smaller beams in greater number raise capacity per user, which is the practical difference between a traditional satellite and a high-throughput one.",
   "It is dividing home internet speed among connected devices: the same line, and the more devices the smaller each share. Give a distant room its own link and its speed improves.",
   "At 500 MHz and 3 bits per hertz the screen computes 1,500 Mbit/s of beam capacity, and with 300 simultaneous users each gets 5 Mbit/s. That is an average assuming everyone is active at once, which does not happen, so the operator sells more subscriptions than the capacity, and that is overbooking.",
   "This explains why speed varies through the day: your share shrinks at peak times and grows at dawn. It also explains why high-throughput satellites changed the market: the same capacity spread over many small beams gives each user a reserved slice instead of a contest with everyone."
  ]
 },
 "100": {
  "ar": [
   "المحطة دي مش محطة، هي ورقة مرجعية: الأرقام اللي بتتقال في أي دورة وبيتكرر سؤالها في المقابلات. سرعة الضوء 300 ألف كيلومتر في الثانية، ارتفاع المدار الثابت حوالي 35,786 كيلومتر وتأخيره ذهابًا وعودة 240 مللي ثانية، المدار المنخفض على 550 كيلومتر بسرعة 7.6 كيلومتر في الثانية ودورة 95 دقيقة، أرضية الضوضاء سالب 174 dBm لكل هرتز، وفقد المسار على 12 جيجاهرتز عند المدار الثابت 206 dB.",
   "الفايدة منها زي جدول الضرب: أرقام قليلة بتحل مسائل كتير، وبتخليك تعرف إجابة تقريبية في ثانية قبل ما تفتح الآلة الحاسبة. ولما حد يقول رقم غريب في اجتماع، الجدول ده هو اللي بيقولك إن فيه حاجة غلط.",
   "كل رقم في الجدول محسوب لحظيًا من نفس المعادلات اللي في المحطات، فلو غيّرت ارتفاع المدار المنخفض في الشريط، الدورة والسرعة بيتغيّروا مع بعض. مثلاً عند 550 كيلومتر الدورة 96 دقيقة، ولو رفعت لـ1,200 كيلومتر الدورة تزيد لحوالي 110 دقايق، والسرعة تقل. ده معناه إن الورقة مش أرقام محفوظة، هي نتائج محسوبة.",
   "الفكرة دي هي خلاصة المختبر: الأرقام اللي بتتفق عليها كل الكتب مش سحر، هي نتائج معادلات بسيطة بثوابت فيزيائية معروفة. اللي بيتغيّر هو التطبيق: نفس المعادلة بتحسب وصلة واي فاي في أوضة، ووصلة قمر صناعي على 36 ألف كيلومتر، والفرق في الأرقام مش في القوانين."
  ],
  "en": [
   "This station is not a station, it is a reference sheet: the figures quoted in every course and asked in interviews. Light at 300,000 km/s, geostationary altitude around 35,786 km with a 240 ms round trip, low orbit at 550 km running 7.6 km/s with a 95 minute period, a noise floor of minus 174 dBm per hertz, and 206 dB of path loss at 12 GHz to geostationary.",
   "Its value is a multiplication table: a few numbers that solve many problems and give you an approximate answer in a second before reaching for a calculator. When someone quotes a strange figure in a meeting, this sheet is what tells you something is off.",
   "Every figure is computed live from the same equations used in the stations, so change the low-orbit altitude slider and the period and speed move together. At 550 km the period is 96 minutes, raise it to 1,200 km and the period grows to about 110 minutes while the speed falls. The sheet is therefore not memorised numbers, it is computed results.",
   "This is the summary of the whole lab: the figures every textbook agrees on are not magic, they are results of simple equations with known physical constants. What changes is the application: the same equation sizes a Wi-Fi link in a room and a satellite link at 36,000 km, and the difference is in the numbers, not the laws."
  ]
 }
};
