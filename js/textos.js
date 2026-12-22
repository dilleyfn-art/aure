/* Textos en inglés y árabe. El español está escrito en index.html.
   clave: [inglés, árabe] */
var TEXTOS = {
  'titulo': ['Auré · A home that understands what you say', 'أوري · منزل يفهم ما تقوله'],
  'saltar': ['Skip to content', 'انتقل إلى المحتوى'],
  'nav.casa': ['The home', 'المنزل'], 'nav.app': ['The app', 'التطبيق'], 'nav.inst': ['Installation', 'التركيب'], 'nav.preg': ['Questions', 'أسئلة'],
  'cta': ['Book a visit', 'اطلب زيارة'],
  'h1': ['A home that understands what you say.', 'منزل يفهم ما تقوله.'],
  'intro': ['Speak normally and Auré takes care of the lights, the TV, the music and the alerts. We design and install every home in Valencia.', 'تحدّث بشكل طبيعي، ويتولّى أوري الإضاءة والتلفاز والموسيقى والتنبيهات. نصمّم كل منزل ونركّبه في فالنسيا.'],
  'baja': ['Scroll down and step inside', 'انزل وادخل المنزل'], 'buenos': ['Good morning.', 'صباح الخير.'], 'demo': ['A demonstration of the app. It does not control any real home.', 'عرض توضيحي للتطبيق، ولا يتحكم في أي منزل حقيقي.'], 'so.t': ['And some things it does without being asked.', 'وهناك أشياء يفعلها دون أن تطلبها.'],
  'fr.normal': ['“Normal mode”', '«الوضع العادي»'], 'fr.chimenea': ['“Put the fireplace on”', '«شغّل المدفأة»'], 'fr.cine': ['“Cinema mode”', '«وضع السينما»'], 'fr.fiesta': ['“Party mode”', '«وضع الحفلة»'], 'fr.apagado': ['“Turn everything off”', '«أطفئ كل شيء»'],
  'pie3d': ['The scenes on this site are 3D recreations, not photos of clients’ homes.', 'المشاهد في هذا الموقع تصميمات ثلاثية الأبعاد وليست صوراً لمنازل عملاء.'],
  'mad.t': ['In the small hours, just enough light.', 'بعد منتصف الليل، ضوء يكفي فقط.'],
  'mad.p': ['Walk down the hallway and it lights up very dimly, just enough not to trip. Once nobody is there, it goes off.', 'تمرّ في الممر فيضيء بخفوت شديد، بما يكفي كي لا تتعثر. وحين لا يبقى أحد، ينطفئ.'],
  'm1.t': ['You sit down on the sofa', 'تجلس على الأريكة'], 'm1.d': ['After dark, the lamp comes on by itself, warm and soft. Later on it dims a little more.', 'بعد حلول الظلام يضيء المصباح وحده بضوء دافئ وناعم، ثم يخفت قليلاً لاحقاً.'],
  'm2.t': ['You leave the heater on', 'تنسى المدفأة الكهربائية مشغّلة'], 'm2.d': ['After two hours, Auré cuts the socket and tells you on your phone.', 'بعد ساعتين يفصل أوري المقبس ويُعلمك على هاتفك.'],
  'm3.t': ['You turn the fireplace off', 'تطفئ مشهد المدفأة'], 'm3.d': ['The TV goes back to what you were watching. If it was off, it turns off.', 'يعود التلفاز إلى ما كنت تشاهده، وإن كان مطفأً ينطفئ.'],
  'nav.ia': ['Haspeer', 'هاسبير'],
  'ia.t': ['The one who understands you is called Haspeer.', 'من يفهمك اسمه هاسبير.'],
  'ia.p': ['Haspeer is the artificial intelligence inside Auré. It goes beyond loose words: it takes into account what you have just asked for and the profile you are speaking from. Tap a phrase and see how it reads it.', 'هاسبير هو الذكاء الاصطناعي داخل أوري. لا يكتفي بالكلمات المتفرقة، بل يأخذ في الحسبان ما طلبته للتو والملف الشخصي الذي تتحدث منه. المس عبارة وشاهد كيف يفهمها.'],
  'ia1.t': ['Simple things, straight away', 'الأمور البسيطة فوراً'], 'ia1.d': ['Lights and modes go straight to the home, without waiting for the artificial intelligence.', 'تذهب أوامر الإضاءة والأوضاع مباشرة إلى المنزل دون انتظار الذكاء الاصطناعي.'],
  'ia3.t': ['It doesn’t spend without you', 'لا ينفق من دونك'], 'ia3.d': ['Before any expense handled by Auré, it shows you the amount and asks for your authorisation.', 'قبل أي إنفاق يديره أوري، يعرض عليك المبلغ ويطلب موافقتك.'],
  'ia4.t': ['It forgets when you ask', 'ينسى عندما تطلب'], 'ia4.d': ['Each profile’s conversations are kept apart and can be deleted from the app.', 'محادثات كل ملف شخصي منفصلة عن غيره ويمكن حذفها من التطبيق.'],
  'app.t': ['The whole home, in your hand.', 'المنزل كلّه في يدك.'],
  'app.p': ['Type to it or tap a phrase on the phone and watch the light in the room change.', 'اكتب له أو المس عبارة على الهاتف وشاهد كيف يتغيّر ضوء الغرفة.'],
  'a1.t': ['To each their own', 'لكل شخص ما يخصّه'], 'a1.d': ['Their name, their music and their permissions.', 'اسمه وموسيقاه وصلاحياته.'],
  'a2.t': ['Guests, within limits', 'ضيوف بحدود'], 'a2.d': ['They get access that expires.', 'يدخلون بصلاحية تنتهي.'],
  'a3.t': ['Checks on what matters', 'تحقّق عند الأمور الحساسة'], 'a3.d': ['Expenses are approved with your phone’s own lock.', 'تتم الموافقة على النفقات بقفل هاتفك.'],
  'a4.t': ['In your language', 'بلغتك'], 'a4.d': ['Spanish, English and Arabic, among others.', 'الإسبانية والإنجليزية والعربية، وغيرها.'],
  'pu.t': ['What your home can have.', 'ما الذي يمكن أن يضمّه منزلك.'],
  'pu1.t': ['What it already does', 'ما يقوم به بالفعل'], 'pu1.d': ['We use it every day in the first home.', 'نستخدمه يومياً في المنزل الأول.'],
  'p1': ['Lights: brightness, tone, colours and modes', 'الإضاءة: الشدّة والدرجة والألوان والأوضاع'], 'p2': ['TV and apps by voice', 'التلفاز وتطبيقاته بالصوت'], 'p3': ['Spotify music by voice', 'موسيقى Spotify بالصوت'], 'p4': ['Presence sensors by area', 'حسّاسات حضور حسب المناطق'], 'p5': ['Sockets, with a safety cut-off', 'المقابس، مع فصل للأمان'], 'p6': ['Alarm with alerts on your phone', 'إنذار مع تنبيهات على الهاتف'],
  'pu2.t': ['What we plan with you', 'ما ندرسه معك'], 'pu2.d': ['It depends on the home. At the visit we tell you what is possible and what it involves.', 'يعتمد ذلك على المنزل. نخبرك خلال الزيارة بما هو ممكن وما يتطلّبه.'],
  's1': ['Microphones and speakers in the ceiling', 'ميكروفونات ومكبّرات صوت في السقف'], 's2': ['Blinds and awnings', 'الستائر والمظلات'], 's3': ['Heating and cooling', 'التكييف والتدفئة'], 's4': ['Water leak detection', 'كشف تسرّب المياه'], 's5': ['Irrigation and pool', 'الريّ والمسبح'], 's6': ['Screen on the wall', 'شاشة على الجدار'],
  'in.t': ['From the first visit to the first phrase.', 'من الزيارة الأولى إلى العبارة الأولى.'],
  'i1.t': ['Visit', 'الزيارة'], 'i1.d': ['We see the home and how you use it.', 'نرى المنزل وكيف تستخدمه.'],
  'i2.t': ['Proposal', 'العرض'], 'i2.d': ['What goes in each room, and the final price.', 'ما يوضع في كل غرفة، والسعر النهائي.'],
  'i3.t': ['Installation', 'التركيب'], 'i3.d': ['Anything touching the electrical panel or wiring is done by an authorised electrical company.', 'كل ما يمسّ لوحة الكهرباء أو الأسلاك تنفّذه شركة كهرباء معتمدة.'],
  'i4.t': ['Handover', 'التسليم'], 'i4.d': ['We test everything with you and show you how to use it.', 'نختبر كل شيء معك ونعلّمك استخدامه.'],
  'pr.t': ['Price on request.', 'السعر عند الطلب.'], 'pr.p': ['No two homes are alike. We see yours and give you a fixed quote, everything included and with no obligation.', 'لا يوجد منزلان متشابهان. نرى منزلك ونقدّم لك سعراً ثابتاً يشمل كل شيء ودون أي التزام.'], 'pr.b': ['Request a quote', 'اطلب عرض سعر'],
  'q.t': ['Before you start.', 'قبل البدء.'],
  'q1': ['Are building works needed?', 'هل يلزم إجراء أعمال بناء؟'], 'r1': ['For lights, sockets, sensors, TV and music, usually not. If you want everything built into the ceiling and walls, it is best done during a build or renovation.', 'للإضاءة والمقابس والحسّاسات والتلفاز والموسيقى، لا يلزم ذلك عادةً. وإن أردت دمج كل شيء في السقف والجدران، فالأفضل أثناء البناء أو التجديد.'],
  'q2': ['Can I still use the light switches?', 'هل يمكنني الاستمرار في استخدام المفاتيح؟'], 'r2': ['Yes. Voice and the app are added to what you already have. At the visit we check how it fits with your switches.', 'نعم. يُضاف الصوت والتطبيق إلى ما لديك. ونتحقّق خلال الزيارة من ملاءمته لمفاتيحك.'],
  'q3': ['What if the internet goes down?', 'ماذا لو انقطع الإنترنت؟'], 'r3': ['Lights, sensors and light modes are run by a unit inside your home and keep working. What depends on the internet, such as music or harder questions, returns when the connection does.', 'تدير الإضاءة والحسّاسات وأوضاع الإضاءة وحدةٌ داخل منزلك وتستمر في العمل. أما ما يعتمد على الإنترنت، كالموسيقى أو الأسئلة الأصعب، فيعود مع عودة الاتصال.'],
  'q4': ['What happens to what I say?', 'ماذا يحدث لما أقوله؟'], 'r4': ['Your phone turns your voice into text. Simple commands can be handled inside the home; the rest goes, as encrypted text, to Auré’s server. We do not keep voice recordings or sell data.', 'يحوّل هاتفك صوتك إلى نص. يمكن تنفيذ الأوامر البسيطة داخل المنزل، أما الباقي فيُرسل نصاً مشفّراً إلى خادم أوري. لا نحتفظ بتسجيلات صوتية ولا نبيع البيانات.'],
  'q5': ['What if I stop using Auré?', 'وماذا لو توقّفت عن استخدام أوري؟'], 'r5': ['The devices are yours and you can keep using them. We explain how to keep your data or delete it.', 'الأجهزة ملكك ويمكنك مواصلة استخدامها. ونشرح لك كيف تحتفظ ببياناتك أو تحذفها.'],
  'co.t': ['Let’s talk about your home.', 'لنتحدّث عن منزلك.'], 'co.p': ['Tell us where it’s at and we’ll suggest a visit.', 'أخبرنا بمرحلة المنزل ونقترح عليك موعد زيارة.'], 'co.mail': ['Email', 'البريد الإلكتروني'], 'co.zona': ['Area', 'المنطقة'], 'co.zonaV': ['Valencia and surroundings', 'فالنسيا وضواحيها'],
  'f.soy': ['I am', 'أنا'], 'f.s0': ['A homeowner', 'مالك'], 'f.s1': ['An architect or designer', 'معماري أو مصمّم داخلي'], 'f.s2': ['A developer', 'مطوّر عقاري'],
  'f.casa': ['The home is', 'المنزل'], 'f.c0': ['Under construction', 'قيد البناء'], 'f.c1': ['Being renovated', 'قيد التجديد'], 'f.c2': ['Finished', 'جاهز'],
  'f.wa': ['Message us on WhatsApp', 'راسلنا عبر واتساب'], 'f.nota': ['WhatsApp opens with the message ready; you decide whether to send it. We only use your details to reply to you.', 'يُفتح واتساب والرسالة جاهزة، وأنت تقرّر إرسالها. نستخدم بياناتك للرد عليك فقط.'],
  'pie.by': ['© 2026 Auré, a project by Andrelia.', '© 2026 أوري، مشروع من أندريليا.'], 'pie.legal': ['Legal notice (Spanish)', 'إشعار قانوني (بالإسبانية)'], 'pie.priv': ['Privacy (Spanish)', 'الخصوصية (بالإسبانية)'], 'pie.cook': ['Cookies (Spanish)', 'ملفات الارتباط (بالإسبانية)']
};
/* Respuestas de la escena del salón: [frase de Auré, lo que hace la casa] en es, en, ar */
var ESCENAS = {
  normal: [['Luz normal.', 'Lámpara y techo en blanco cálido. Tele apagada.'], ['Normal lights.', 'Lamp and ceiling in warm white. TV off.'], ['الإضاءة العادية.', 'المصباح والسقف بضوء أبيض دافئ، والتلفاز مطفأ.']],
  chimenea: [['Enciendo la chimenea. Ponte cómodo.', 'La tele pone el fuego y la lámpara parpadea con él.'], ['Lighting the fireplace. Get comfortable.', 'The TV shows the fire and the lamp flickers along.'], ['أشعل المدفأة. استرح.', 'يعرض التلفاز النار ويتراقص ضوء المصباح معها.']],
  cine: [['Modo cine.', 'La luz baja al 20 % y la tele se prepara para la película.'], ['Cinema mode.', 'The light drops to 20% and the TV gets ready for the film.'], ['وضع السينما.', 'تنخفض الإضاءة إلى 20٪ ويستعد التلفاز للفيلم.']],
  fiesta: [['Modo fiesta.', 'Suena tu música y la luz va cambiando de color.'], ['Party mode.', 'Your music plays and the light keeps changing colour.'], ['وضع الحفلة.', 'تُشغَّل موسيقاك ويتغيّر لون الضوء.']],
  apagado: [['Todo apagado.', 'Luces y tele, con una sola frase.'], ['Everything off.', 'Lights and TV, with a single phrase.'], ['أُطفئ كل شيء.', 'الأضواء والتلفاز بعبارة واحدة.']]
};
/* Teléfono de demostración, en es, en, ar */
var TELEFONO = {
  uno: ['1 luz encendida', '1 light on', 'ضوء واحد مشغّل'],
  cero: ['Todas las luces apagadas', 'All lights off', 'كل الأضواء مطفأة'],
  hola: ['Buenas noches. ¿En qué te ayudo?', 'Good evening. How can I help?', 'مساء الخير. كيف أساعدك؟'],
  no: ['Aquí solo sé unas pocas frases. Prueba con una de estas.', 'I only know a few phrases here. Try one of these.', 'أعرف هنا عبارات قليلة فقط. جرّب إحدى هذه.'],
  escribe: ['Habla con Auré…', 'Talk to Auré…', 'تحدّث مع أوري…'],
  pide: { normal: ['modo normal', 'normal mode', 'الوضع العادي'], chimenea: ['pon el fuego', 'light the fire', 'شغّل المدفأة'], cine: ['modo cine', 'cinema mode', 'وضع السينما'], fiesta: ['modo fiesta', 'party mode', 'وضع الحفلة'], apagado: ['apaga todo', 'everything off', 'أطفئ كل شيء'] }
};

/* Cómo lee Haspeer cada frase. Orden: español, inglés, árabe */
var PENSAR = {
  sube: [
    { frase: 'Sube la luz', piezas: [['Sube', 'Un poco más de brillo, no toda de golpe.'], ['la luz', 'La lámpara del salón, que acabas de encender.']], dice: 'Subo la lámpara del salón.', nota: 'Durante un par de minutos recuerda lo último que has usado.' },
    { frase: 'Turn the light up', piezas: [['Turn up', 'A little brighter, not all at once.'], ['the light', 'The living room lamp you have just turned on.']], dice: 'Turning up the living room lamp.', nota: 'For a couple of minutes it remembers the last thing you used.' },
    { frase: 'ارفع الإضاءة', piezas: [['ارفع', 'سطوع أكثر قليلاً، لا دفعة واحدة.'], ['الإضاءة', 'مصباح الصالة الذي شغّلته للتو.']], dice: 'أرفع إضاءة مصباح الصالة.', nota: 'يتذكّر لدقيقتين تقريباً آخر ما استخدمته.' }],
  enciende: [
    { frase: 'Enciende la luz', piezas: [['Enciende', 'Hay que encender algo.'], ['la luz', 'No has dicho cuál, y en casa hay varias.']], dice: '¿Qué luz quieres que encienda?', nota: 'Cuando hay varias, prefiere preguntar.' },
    { frase: 'Turn on the light', piezas: [['Turn on', 'Something has to be switched on.'], ['the light', 'You didn’t say which, and there are several at home.']], dice: 'Which light should I turn on?', nota: 'When there are several, it would rather ask.' },
    { frase: 'شغّل الضوء', piezas: [['شغّل', 'يجب تشغيل شيء ما.'], ['الضوء', 'لم تقل أيّ ضوء، وفي المنزل أكثر من واحد.']], dice: 'أيّ ضوء تريد أن أشغّل؟', nota: 'عندما يوجد أكثر من واحد يفضّل أن يسأل.' }],
  musica: [
    { frase: 'Pon mi música', piezas: [['Pon música', 'Spotify, en esta casa.'], ['mi', 'La cuenta de Spotify vinculada a tu perfil.']], dice: 'Pongo tu música.', nota: 'Cada perfil se vincula con su propia cuenta.' },
    { frase: 'Play my music', piezas: [['Play music', 'Spotify, in this home.'], ['my', 'The Spotify account linked to your profile.']], dice: 'Playing your music.', nota: 'Each profile is linked to its own account.' },
    { frase: 'شغّل موسيقاي', piezas: [['شغّل الموسيقى', 'Spotify في هذا المنزل.'], ['موسيقاي', 'حساب Spotify المرتبط بملفك الشخصي.']], dice: 'أشغّل موسيقاك.', nota: 'كل ملف شخصي يرتبط بحسابه الخاص.' }],
  plan: [
    { frase: 'Hazme un plan para gastar menos luz', piezas: [['gastar menos luz', 'Aquí «luz» es la electricidad, no una lámpara.'], ['un plan', 'Es largo: lo resume en voz y lo escribe entero.']], dice: 'Te lo dejo completo en la app.', nota: 'Lo difícil se lo piensa.' },
    { frase: 'Make me a plan to use less power', piezas: [['use less power', 'This is about the electricity bill, not a switch.'], ['a plan', 'It’s long: it sums it up aloud and writes it out in full.']], dice: 'I’ve left the full plan in the app.', nota: 'It takes its time with the hard ones.' },
    { frase: 'ضع لي خطة لتقليل استهلاك الكهرباء', piezas: [['تقليل استهلاك الكهرباء', 'المقصود هو الاستهلاك، لا إطفاء مصباح.'], ['خطة', 'الجواب طويل: يلخّصه بالصوت ويكتبه كاملاً.']], dice: 'تركتها لك كاملة في التطبيق.', nota: 'يأخذ وقته في الأمور الصعبة.' }]
};
