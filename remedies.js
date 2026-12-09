/* Chakra of each graha — along the Sushumna, from the crown down */
window.CHAKRA = {guru:"Agya", budha:"Vishuddha", shani:"Anahata", chandra:"Anahata", surya:"Manipura", shukra:"Swadhisthana", mangala:"Mooladhara", rahu:"", ketu:""};

/* Remedies per graha, grouped by the principles:
   lifestyle — daily habits and conduct; increase — wear, keep or consume its things;
   reduce — donate its things; auspicious — mantra, stotra, puja, homa, temple worship;
   tirtha — pilgrimage; tapas — fasting, seva, silence. */
window.GROUPS = [
 ["lifestyle","Lifestyle and general guidelines","Daily habits, practices and conduct that keep the energy in balance."],
 ["increase","To increase its impact","Wear, keep or consume the graha's things. Always do this together with something that increases auspiciousness. Do not strengthen a graha that is weak in the Dashamsha, or a Badhaka graha."],
 ["reduce","To reduce its impact","Donate the graha's things. This eases the karma that comes through the graha. Be careful with gifts: what you give away carries the graha with it — a watch is Shani."],
 ["auspicious","To increase auspiciousness","Please the devata through mantra, stotra, puja, homa and temple worship. Add this to every other remedy."],
 ["tirtha","Tirtha","Sacred places to visit and worship at."],
 ["tapas","Tapas","Fasting, seva and silence burn the karma of the graha. Tapas is also the remedy for <a href=\"#special/papa\">Papa dosha</a>."],
 ["special","Special — only if the chart supports it","Powerful remedies with side effects. Use them with care."]
];

window.REMEDIES = {
 surya:{
  lifestyle:["Go to bed early and rise early — be asleep by 10 pm.","Practise Nadi Shodhana and Kapalbhati.","Look at the rising Sun.","Do Sandhya Vandan at sunrise.","Respect your father. This is the most important remedy for the Sun.","Respect everything the Sun stands for: father, king, government and those in authority."],
  increase:["Wear red, or red silk.","Offer water (arghya) to the rising Sun every morning.","Eat wheat — it is the Sun's grain.","Keep some wheat tied in a red silk cloth with you, in your pocket and on your work table."],
  reduce:["Donate red silk.","Donate wheat."],
  auspicious:["Chant Om Namah Shivaya (the Shiva Shadakshari).","Chant Rama Nama: Sri Rama Jaya Rama Jaya Jaya Rama.","Chant the Gayatri mantra.","Recite the Aditya Hridayam. It gives strength.","Do Rama dhyana.","Offer abhishekam of water to the Shivalinga.","Visit a Shiva temple."],
  tirtha:["Rameshwaram Jyotirlinga."],
  tapas:["Fast on Sunday without salt — not even rock salt.","Serve your father."]
 },
 chandra:{
  lifestyle:["Stay hydrated. Drink more water, and never waste it.","Cook your own food, and listen to music while you cook.","Listen to music and sing along.","Spend time near large bodies of water — the sea, a lake, a river.","Take long baths; a bathtub is good.","Practise Nadi Shodhana and Sudarshan Kriya.","Meditate on the full moon.","Improve your relationship with your mother. Press her feet, and take her blessings every day."],
  increase:["Wear white.","Wear silver.","Take salt, milk and dairy.","Keep some rice tied in a white silk cloth with you.","While drinking water, chant the Moon's mantra."],
  reduce:["Donate rice, white cloth and silver.","For a stronger remedy for the Moon, also donate salt, milk and dairy.","Contribute to building a well."],
  auspicious:["Chant Om Namah Shivaya.","Chant Om Namo Narayanaya (the Narayana Ashtakshari).","Worship Mata Gauri (Parvati).","Do Rudra Puja.","Offer milk mixed with water to the Shivalinga.","Recite the Saundarya Lahari.","Sing bhajans wholeheartedly.",{html:'Do the <a href="https://sanskritdocuments.org/doc_z_misc_shankara/bhagavanmAnasapUjA.html" target="_blank" rel="noopener">Bhagavan Manasa Puja</a> — worship Sri Krishna in the mind, offering by offering. For the Moon, Krishna is the avatara (BPHS). Two recordings: the longer one, about 18 minutes, and the shorter one, about 7 minutes.'},{yt:"_Am2_lF5dpc", t:"Shri Bhagwanmansa Puja", by:"Pandit Jasraj"},{yt:"6xsSDxf1oY4", t:"Shri Krishna Manas Puja Stotram", by:"Amrita Chaturvedi"}],
  tirtha:["Somnath Jyotirlinga."],
  tapas:["Fast on Monday.","Salt is the Moon: keep a salt fast — reduce salt or give it up.","Cook for others and serve them food.","Give water to others to drink."]
 },
 mangala:{
  lifestyle:["Walk, jog or run every day.","Connect with the earth: sleep on the ground, walk barefoot, garden without gloves.","Do side-bending asanas: Trikonasana, Parshvakonasana, Parighasana (gate pose), Tiryak Tadasana and Kati Chakrasana.","Practise Bhastrika.","Don't waste electricity — electricity is Mars.","Don't misuse or play with fire.","Practise non-violence. Don't give in to anger.","Keep a cordial relationship with your brothers."],
  increase:["Wear red.","Wear copper.","Eat red lentils (masoor) — they are Mars' grain.","Keep some masoor tied in a red cloth with you."],
  reduce:["Donate masoor dal, red cloth and copper.","Donate to the police."],
  auspicious:["Recite the Hanuman Chalisa 7 times with the Bajrang Baan on Tuesday. If that is too much, recite at least one Hanuman Chalisa.","In a life-threatening situation, recite the Hanuman Chalisa 7 times and the Bajrang Baan once. This really helps.","Chant Om Namo Bhagavate Rudraya.","Chant Om Sharavanabhava.","Pray to Lord Narasimha: the Ugra Narasimha mantra, Om Ugram Viram Mahavishnum, and the Narasimha Kavacha Stotram.","Visit Hanuman and Kartikeya (Skanda, Murugan) temples."],
  tirtha:["Bhimashankar Jyotirlinga."],
  tapas:["Fast on Tuesday.","Don't eat non-vegetarian food.","Serve your elder brother."],
  special:["Donate blood. This is a severe remedy, not an everyday one."]
 },
 budha:{
  lifestyle:["Be childlike and playful. Laughing well is a good remedy.","Do the long Sudarshan Kriya. So'ham is its mantra.","Do neck stretches and rotations.","Speak the truth, and speak it pleasantly.","Don't argue.","If you are an Art of Living teacher, take more follow-ups and courses."],
  increase:["Wear green.","Eat green gram (moong) — it is Mercury's grain.","Keep some moong tied in a green cloth with you."],
  reduce:["Donate green moong dal on Wednesday."],
  auspicious:["Learn to chant the Vishnu Sahasranama.","Recite the Gajendra Moksha stotram.","Chant the Lalita Sahasranama — meditative or melodic (both recordings are under Stotrams).","Visit a Vishnu temple.",{html:'Do the <a href="https://sanskritdocuments.org/doc_z_misc_shankara/bhagavanmAnasapUjA.html" target="_blank" rel="noopener">Bhagavan Manasa Puja</a> — worship Vishnu, as Sri Krishna, in the mind, offering by offering. Vishnu is the devata of Mercury. Two recordings: the longer one, about 18 minutes, and the shorter one, about 7 minutes.'},{yt:"_Am2_lF5dpc", t:"Shri Bhagwanmansa Puja", by:"Pandit Jasraj"},{yt:"6xsSDxf1oY4", t:"Shri Krishna Manas Puja Stotram", by:"Amrita Chaturvedi"}],
  tirtha:["Mallikarjuna Jyotirlinga, Srisailam."],
  tapas:["Fast on Wednesday.","Serve children.","Keep silence (mauna)."]
 },
 guru:{
  lifestyle:["Meditate every day.","Practise Trataka.","Read or listen to knowledge talks.","Do asanas with body rotations.","Respect your Guru and your teachers.","Spend time in the presence of Gurudev."],
  increase:["Wear yellow.","Wear gold.","Keep some Bengal gram (chana) tied in a yellow cloth with you, in your pocket and on your work table.","Drink haldi milk every day."],
  reduce:["Donate chana dal and jaggery on Thursday.","Donate Bengal gram and yellow cloth."],
  auspicious:["Chant your Guru mantra — any mantra given to you by your Guru.","Chant Om Gurave Namah, or Om Sri Gurave Namah.","Chant Om Dakshinamurtaye Namah, and the Medha Dakshinamurti mantra.","Do the Guru Puja every day."],
  tirtha:["Omkareshwar and Mamaleshwar Jyotirlinga."],
  tapas:["Fast on Thursday without salt — not even rock salt.","Don't eat bananas on Thursday. The banana plant is worshipped as Vishnu (ripe banana is Jupiter, raw banana is Ketu).","Serve your Guru, your teachers and the ashram."]
 },
 shukra:{
  lifestyle:["Do Bhujangasana, Sarvangasana and Setu Bandhasana.","Do Sudarshan Kriya.","Keep everything around you neat and clean.","Respect women — Venus represents every woman.","Take care of your wife. This is a very good remedy for Venus.","Be loyal and committed in your relationship.","Practise brahmacharya."],
  increase:["Wear white or bright clothes, and silk.","Wear a little make-up, and apply ittar (attar).","Eat beans — they are Venus' grain."],
  reduce:["Donate ittar (perfume).","On Friday, donate kheer — rice, milk, sugar and ghee — with some dakshina, to a teenage girl."],
  auspicious:["Chant the Mahamrityunjaya mantra, Tryambakam Yajamahe.","Worship Mata Mahalakshmi with the Lakshmi Sahasranama and the Sri Suktam.","Recite the Mahalakshmi Ashtakam and the Ashtalakshmi Stotram.","Do Devi puja.","Visit a Devi temple."],
  tirtha:["Trimbakeshwar Jyotirlinga."],
  tapas:["Fast on Friday, without any sour food.","Serve young girls."]
 },
 shani:{
  lifestyle:["Do physical hard work.","Live with discipline, dharma and humility.","At sunset, walk briskly in the shape of the figure 8 while listening to the Sri Rudram.","Respect your elders. Spend time with your grandparents and make them happy.","Be absolutely ethical.","Take care of the people who serve you.","Practise Sahaj Samadhi meditation."],
  increase:["Wear a watch — a watch is Shani. If Shani is good for you, never give your watch away.","Wear black or dark blue.","Keep Shani's cloth and some sesame (his grain) with you, in your pocket and on your work table. Never do this during Sade Sati."],
  reduce:["Donate black sesame to a very hard-working labourer.","Donate mustard oil and black sesame on Saturday.","Donate a black blanket, or shoes."],
  auspicious:["Recite the Hanuman Chalisa every day — if you can't, then at least on Saturday. In difficult times, recite it 7 times with the Bajrang Baan.","Chant the Sri Rudram at sunset.","Do Chandi Path (the Durga Saptashati) every Saturday. It helps with depression during Shani's dasha or transit.","Worship Ma Chamundeshwari; do Devi puja.","Recite the Gita Dhyanam — Krishna on the battlefield.","Worship Lord Ayyappa (Hariharaputra, Shastha). Sing or listen to the Harivarasanam.","Light a mustard-oil lamp under a peepal or fig tree on Saturday evening.","Visit a Hanuman or Shani temple every Saturday."],
  tirtha:["Mahakaleshwar Jyotirlinga, Ujjain.","Shani Shingnapur.","Sabarimala, Kerala — Lord Ayyappa."],
  tapas:["Fast on Saturday.","Wash the dishes.","Serve at old-age homes."]
 },
 rahu:{
  lifestyle:["Do Sudarshan Kriya every day.","Reduce screen time.","Keep your surroundings decluttered.","No late nights.","Watch for obsessive and addictive patterns, and check them.","Practise mental silence.","Respect your ancestors and grandparents. Remember them, and think of them as good people.","Respect outcastes and people society ignores.","Practise Sahaj Samadhi meditation."],
  auspicious:["Chant Rahu's mantra in Rahu Kaal. If you can't in every Rahu Kaal, then at least on Wednesday — when Rahu Kaal falls in Abhijit Muhurta — which protects you for the whole week. Any Rahu mantra is fine; the simplest is Rahu's shloka from the Navagraha Stotram.","Recite the Sri Varaha Kavacham.","Chant the Sri Rudram at sunset.","Chant the Durga Suktam.","Chant the Ugra Narasimha mantra: Om Ugram Viram Mahavishnum.","Chant Om Namo Bhagavate Vasudevaya (the Dwadashakshari)."],
  tirtha:["Sri Kalahasti — do the Rahu puja there.","Pashupatinath, Kathmandu."],
  tapas:["Clean toilets."],
  special:["Kaal Bhairav Ashtakam — a special remedy. It can affect health, so recite it in moderation, or avoid it unless the chart supports it."]
 },
 ketu:{
  lifestyle:["Do Padma Sadhana every day.","Study the Samyama sutras every day.","Practise svadhyaya — self-study — every day.","Find your attachments and consciously free yourself from them. Ketu is detachment.","Take guidance before any decision — Guru sharanam.","Practise Sahaj Samadhi meditation."],
  increase:["Eat raw banana — it is Ketu."],
  auspicious:["Recite the Ganapati Atharvashirsha 3 times a day.","Recite the Ganesha Dwadasha Nama Stotram.","For a stronger remedy for Ketu, chant the name of Ganesha for the rashi Ketu is in (see below).","Every Tuesday, offer durva grass or raw bananas to Ganapati — at a temple if you can.","Read the first chapter of the Yoga Vasishtha every day. It brings a lot of awareness.","Read Bhagavad Gita 1.28 – 2.10: Arjuna's despair, from where he speaks to Krishna until Sri Krishna begins to teach."],
  tirtha:["Kashi Vishwanath Jyotirlinga.","Sri Kalahasti — do the Ketu Shanti puja there."],
  tapas:["Care for stray dogs."]
 }
};

/* Prasiddha mantras — already made siddha by generations of practice. The number of syllables is the house whose issues it serves. */
window.HOUSE_ISSUES = {1:"health, the body, confidence, the self",2:"family, speech, wealth, food",3:"courage, siblings, effort, communication",4:"mother, home, peace of mind, property, vehicles",5:"children, studies, intelligence, past merit",6:"disease, enemies, debts, litigation, service",7:"marriage, partnership, business",8:"longevity, sudden events, chronic illness, accidents, inheritance",9:"dharma, father, fortune, Guru",10:"career, status, one's work in the world",11:"gains, fulfilment of desires, elder siblings, friends",12:"losses, expenses, hospitalisation, sleep, foreign lands, liberation"};
window.PRASIDDHA = [
 {n:6,  m:"Om Namaḥ Śivāya", name:"Shiva Shadakshari", mean:"Om, salutations to Shiva.", extra:"Also a remedy for all five elements."},
 {n:8,  m:"Om Namo Nārāyaṇāya", name:"Narayana Ashtakshari", mean:"Om, salutations to Narayana."},
 {n:12, m:"Om Namo Bhagavate Vāsudevāya", name:"Vasudeva Dwadashakshari", mean:"Om, salutations to Lord Vasudeva."}
];
/* Other well-known Prasiddha mantras — for everyone, not tied to a house */
window.PRASIDDHA_MORE = [
 {n:1,  m:"Om", name:"Pranava", mean:"The primordial sound — the name of Brahman."},
 {n:2,  m:"Rāma", name:"Rama Nama — the two-syllable Taraka", mean:"Rama — the one in whom the yogis rejoice."},
 {n:3,  m:"Om Tat Sat", name:"Om Tat Sat", mean:"Om — That — the Real: the threefold name of Brahman (Bhagavad Gita 17.23)."},
 {n:5,  m:"Namaḥ Śivāya", name:"Shiva Panchakshari", mean:"Salutations to Shiva."},
 {n:6,  m:"Hare Rāma Kṛṣṇa", name:"Hare Rama Krishna", mean:"O Hari, O Rama, O Krishna."},
 {n:7,  m:"Om Śrī Rāmāya Namaḥ", name:"Sri Rama mantra", mean:"Om, salutations to Sri Rama."},
 {n:9,  m:"Aiṃ Hrīṃ Klīṃ Cāmuṇḍāyai Vicce", name:"Navarna mantra of Chandi", mean:"The nine-syllable mantra of Devi Chamunda — Aim (Mahasaraswati), Hrim (Mahalakshmi), Klim (Mahakali)."},
 {n:10, m:"Om Namo Bhagavate Rudrāya", name:"Rudra mantra", mean:"Om, salutations to Lord Rudra."},
 {n:13, m:"Śrī Rāma Jaya Rāma Jaya Jaya Rāma", name:"Rama Taraka mantra", mean:"Sri Rama — victory to Rama, victory, victory to Rama."},
 {n:24, m:"Om Bhūr Bhuvaḥ Svaḥ | Tat savitur vareṇyaṃ bhargo devasya dhīmahi | dhiyo yo naḥ pracodayāt", name:"Gayatri mantra", mean:"We meditate on the radiant light of the divine Savitr; may he inspire our minds."},
 {n:32, m:"Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare | Hare Rāma Hare Rāma Rāma Rāma Hare Hare", name:"Hare Krishna Mahamantra", mean:"The sixteen names — calling on the Lord with his divine energy."},
 {n:32, m:"Tryambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam | urvārukam iva bandhanān mṛtyor mukṣīya mā'mṛtāt", name:"Mahamrityunjaya mantra", mean:"We worship the three-eyed One; may I be freed from death, not from immortality."}
];

/* Principles of remedies — from your class notes */
window.PRINCIPLES = [
 ["✨","Increase auspiciousness first","Please the devata: stotra, japa, homa. Every other remedy should go together with this."],
 ["➕","To strengthen a graha","Keep its things around you — its grain in a cloth of its colour in your pocket, wear its colour — always together with increasing auspiciousness."],
 ["➖","Why we donate","Donation is to reduce the pain a graha is causing. To strengthen it, keep or consume its things instead."],
 ["🍚","Strengthen through food","A graha's energy improves by consuming its things; a weak graha makes those minerals hard to absorb. Chant its mantra alongside."],
 ["🙏","Respect the karakas","For every graha, respecting the people and things it stands for — father, mother, brother, wife, Guru, elders — is very important."],
 ["⛔","Don't strengthen blindly","Don't strengthen a graha that is weak in the Dashamsha. A Badhaka graha works against your nature — strengthening it is generally not good. Strengthening the Atmakaraka helps material growth but increases ahankara; the same caution applies to all chara karakas."],
 ["🎁","Be careful with gifts","What you give away carries the graha with it — a watch is Shani."],
 ["🌗","Emotion and environment","To remedy emotional energy, go to the Moon. To remedy a rashi — the environment — go to the Sun. Rashis are the environment; nakshatras are the energies behind it."],
 ["📿","How many times to chant","Chant a mantra 108 times. Chanting it 32 times is an exception, only for when there is no time for 108."],
 ["☀️","Surya Namaskar","Something everyone should keep up, every day."],
 ["🧘","In the end","After studying remedies in such detail: it is better simply to keep meditating, and to stay humble."]
];
window.FASTING = [
 ["Every graha","Fasting is a remedy for every graha — fast on its weekday."],
 ["Sun and Jupiter","Fast without salt — not even rock salt. No salt on Sunday and Thursday."],
 ["Venus","Fast on Friday without any sour food."],
 ["For a specific purpose","Break the fast after sunset."],
 ["To reduce papa doshas","When there are two or three papa doshas, keep the fast for one full day."],
 ["Body type","If you are Pitta prakriti, follow an alternative diet instead of a full fast. If sattvic, a full-day fast."],
 ["Upapada lord","Fasting on the day of the Upapada lord is also suggested."],
 ["In great sadness or heartbreak","A saucha diet: as simple as possible, no spices — milk and rice, raw banana rather than ripe, sweet potato rather than potato, cooked millets (quinoa, barnyard millet) without spice, good dairy only, as alkaline as possible. Amchur or lemon is fine. A few days are enough — it was followed in times of mourning, to move on."]
];
