/* Jyotish Remedies — data. Plain English spelling everywhere; only the shlokas keep exact transliteration
   (so the Devanagari can be generated from them). */

window.SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
window.SIGNS_HI = ["Mesha","Vrishabha","Mithuna","Karka","Simha","Kanya","Tula","Vrishchika","Dhanu","Makara","Kumbha","Meena"];
window.SIGNS_DEV = ["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुम्भ","मीन"];
window.SIGN_GLYPH = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
/* sign lords, with the co-lords: Aquarius Saturn + Rahu, Virgo Mercury + Rahu, Scorpio Mars + Ketu, Pisces Jupiter + Ketu, Taurus Venus + Moon */
window.SIGN_LORDS = [["mangala"],["shukra","chandra"],["budha"],["chandra"],["surya"],["budha","rahu"],["shukra"],["mangala","ketu"],["guru"],["shani"],["shani","rahu"],["guru","ketu"]];
window.MANDALA = [["budha","shukra","chandra"],["guru","surya","mangala"],["ketu","shani","rahu"]];
window.WEEK = ["surya","chandra","mangala","budha","guru","shukra","shani"];

/* deity / temple → Wikipedia title (for photos) */
window.WIKI = {"Agni":"Agni","Varuna":"Varuna","Bhudevi":"Bhumi (goddess)","Vishnu":"Vishnu","Indra":"Indra","Indrani":"Shachi","Prajapati":"Prajapati","Pitris (ancestors)":"Pitri Paksha","Brahma":"Brahma",
 "Shiva":"Shiva","Gauri":"Parvati","Skanda (Kartikeya)":"Kartikeya","Narayana":"Narayana","Yama":"Yama","Durga":"Durga","Chitragupta":"Chitragupta",
 "Sri Raja Matangi":"Matangi","Sri Bhuvaneshwari":"Bhuvaneshvari","Sri Bagalamukhi":"Bagalamukhi","Sri Raja Rajeshwari Lalita Tripura Sundari":"Tripura Sundari","Sri Tara":"Tara (Hindu goddess)","Sri Kamalatmika":"Kamalatmika","Sri Mahakali":"Kali","Sri Chhinnamasta":"Chhinnamasta","Sri Dhumavati":"Dhumavati",
 "Sri Rama":"Rama","Sri Krishna":"Krishna","Sri Narasimha":"Narasimha","Buddha":"Gautama Buddha in Hinduism","Vamana":"Vamana","Parashurama":"Parashurama","Kurma":"Kurma","Varaha":"Varaha","Matsya":"Matsya",
 "Rameshwaram":"Ramanathaswamy Temple","Somnath":"Somnath temple","Bhimashankar":"Bhimashankar Temple","Mallikarjuna":"Mallikarjuna Temple, Srisailam","Omkareshwar & Mamaleshwar":"Omkareshwar Temple","Trimbakeshwar":"Trimbakeshwar Shiva Temple","Mahakaleshwar, Ujjain":"Mahakaleshwar Jyotirlinga","Pashupatinath, Kathmandu":"Pashupatinath Temple","Kashi Vishwanath":"Kashi Vishwanath Temple"};

window.GRAHAS = [
{id:"surya", n:"Surya", en:"Sun", dev:"सूर्य", gl:"☉", hue:"#d9541e", day:"Sunday", wiki:"Surya", title:"The King · the light of the Atma",
 good:"A clear sense of self and purpose, self-respect without arrogance, natural authority and leadership, a healthy heart and vitality, a good relationship with the father and with government, honour earned through dharma. When the Sun shines, a person knows who they are.",
 bad:"Ego and pride — or the opposite, no confidence and no backbone; conflict with father, boss or government; craving for status; harsh dominance; heart, eye, bone and fever troubles; loss of reputation.",
 adhi:"Agni", praty:"Shiva", mv:"Sri Raja Matangi", av:"Sri Rama", jl:"Rameshwaram",
 tree:"Big, strong trees", samidh:"Arka (Madar)", treeWiki:"Calotropis gigantea",
 attr:[["Signifies","Atma — the soul"],["Relative","Father"],["Cabinet","King"],["Element","Fire"],["Dosha","Pitta"],["Varna","Kshatriya"],["Guna","Sattvic"],["Dhatu","Bone"],["Vahana","Horse"],["Grain","Wheat"],["Cloth","Red silk"],["Place","Temples"],["Taste","Pungent"],["Direction","East"],["Strong in","South (10th house)"],["Season","Summer"],["Time in a sign","1 month"],["Exalted","10° Aries"],["Debilitated","10° Libra"],["Own sign","Leo"],["Moolatrikona","0–20° Leo"],["Friends","Moon, Mars, Jupiter"],["Neutral","Mercury"],["Enemies","Venus, Saturn"],["Matures at","23 years"],["Aspect","7th"]],
 stotra:"Japā-kusuma-saṅkāśaṃ kāśyapeyaṃ mahā-dyutim | tamo'riṃ sarva-pāpa-ghnaṃ praṇato'smi divākaram",
 meaning:"Red as the hibiscus flower, son of Kashyapa, of great radiance, enemy of darkness, destroyer of all sins — I bow to Divakara, the Sun."},
{id:"chandra", n:"Chandra", en:"Moon", dev:"चन्द्र", gl:"☽", hue:"#6f93c4", day:"Monday", wiki:"Chandra", title:"The Queen · the mind that receives and nurtures",
 good:"Emotional steadiness and contentment, a nurturing heart, good sleep and memory, a receptive and intuitive mind, harmony with the mother, ease with people and popularity, healthy fluids and digestion.",
 bad:"Restlessness, mood swings, anxiety and sadness; insomnia; dependency and attachment (Soma is what we get addicted to); trouble with the mother; cold, phlegm, chest and fluid disorders; fickleness and over-sensitivity.",
 adhi:"Varuna", praty:"Gauri", mv:"Sri Bhuvaneshwari", av:"Sri Krishna", jl:"Somnath",
 tree:"Milky trees", samidh:"Palash", treeWiki:"Butea monosperma",
 attr:[["Signifies","Manas — the mind"],["Relative","Mother"],["Cabinet","Queen"],["Element","Water"],["Dosha","Kapha, Vata"],["Varna","Vaishya"],["Guna","Sattvic"],["Dhatu","Blood"],["Vahana","Antelope"],["Grain","Rice (paddy)"],["Cloth","White silk"],["Place","Water bodies"],["Taste","Salty"],["Direction","North-west"],["Strong in","North (4th house)"],["Season","Monsoon"],["Time in a sign","2¼ days"],["Exalted","3° Taurus"],["Debilitated","3° Scorpio"],["Own sign","Cancer"],["Moolatrikona","3–30° Taurus"],["Friends","Sun, Mercury"],["Neutral","Mars, Jupiter, Venus, Saturn"],["Enemies","None"],["Matures at","26 years"],["Aspect","7th"]],
 stotra:"Dadhi-śaṅkha-tuṣārābhaṃ kṣīrodārṇava-sambhavam | namāmi śaśinaṃ somaṃ śambhor mukuṭa-bhūṣaṇam",
 meaning:"White as curd, conch and snow, born from the Ocean of Milk, the ornament on Shambhu's crown — I bow to Soma, the Moon."},
{id:"mangala", n:"Mangala", en:"Mars", dev:"मङ्गल", gl:"♂", hue:"#c0392b", day:"Tuesday", wiki:"Mangala", title:"The Commander · courage and drive",
 good:"Courage, energy and drive; the will to protect and to act; discipline; technical and engineering skill; sporting ability; healthy blood and muscles; good relations with siblings; land and property.",
 bad:"Anger, aggression, impatience and quarrels; accidents, cuts, burns and surgery; inflammation, fevers, blood pressure; conflict with brothers; reckless risk-taking — or fear, hopelessness and no drive at all.",
 adhi:"Bhudevi", praty:"Skanda (Kartikeya)", mv:"Sri Bagalamukhi", av:"Sri Narasimha", jl:"Bhimashankar",
 tree:"Trees with bitter fruit", samidh:"Khair", treeWiki:"Senegalia catechu",
 attr:[["Signifies","Strength"],["Relative","Siblings"],["Cabinet","Army commander"],["Element","Fire"],["Dosha","Pitta"],["Varna","Kshatriya"],["Guna","Tamasic"],["Dhatu","Marrow"],["Vahana","Ram"],["Grain","Red lentil (masoor)"],["Cloth","Red"],["Place","Fire place"],["Taste","Bitter"],["Direction","South"],["Strong in","South (10th house)"],["Time in a sign","40–50 days"],["Exalted","28° Capricorn"],["Debilitated","28° Cancer"],["Own sign","Aries, Scorpio"],["Moolatrikona","0–12° Aries"],["Friends","Sun, Moon, Jupiter"],["Neutral","Venus, Saturn"],["Enemies","Mercury"],["Matures at","28 years"],["Aspect","4th, 7th, 8th"]],
 stotra:"Dharaṇī-garbha-sambhūtaṃ vidyut-kānti-sama-prabham | kumāraṃ śakti-hastaṃ taṃ maṅgalaṃ praṇamāmy aham",
 meaning:"Born from the womb of the Earth, shining like lightning, the youth holding a spear — I bow to that Mangala."},
{id:"budha", n:"Budha", en:"Mercury", dev:"बुध", gl:"☿", hue:"#2e9e6a", day:"Wednesday", wiki:"Budha", title:"The Prince · intelligence and speech",
 good:"Sharp intelligence, clear speech and writing, wit and humour, skill with numbers, trade and communication; adaptability and a youthful spirit; healthy skin and nerves; good relations with maternal uncles.",
 bad:"Nervousness and overthinking, a scattered mind, cunning or deceit, poor speech, indecision; skin and nervous disorders; trouble in business and paperwork; immaturity.",
 adhi:"Vishnu", praty:"Narayana", mv:"Sri Raja Rajeshwari Lalita Tripura Sundari", av:"Buddha", jl:"Mallikarjuna",
 tree:"Fruitless trees", samidh:"Apamarga (Chirchita)", treeWiki:"Achyranthes aspera",
 attr:[["Signifies","Speech"],["Relative","Maternal uncles"],["Cabinet","Prince"],["Element","Earth"],["Dosha","All three"],["Varna","Vaishya"],["Guna","Rajasic"],["Dhatu","Skin"],["Vahana","Yali"],["Grain","Green gram (moong)"],["Cloth","Black silk"],["Place","Play area"],["Taste","Mixed"],["Direction","North"],["Strong in","East (1st house)"],["Season","Autumn"],["Time in a sign","20–25 days"],["Exalted","15° Virgo"],["Debilitated","15° Pisces"],["Own sign","Gemini, Virgo"],["Moolatrikona","15–20° Virgo"],["Friends","Sun, Venus"],["Neutral","Mars, Jupiter, Saturn"],["Enemies","Moon"],["Matures at","32 years"],["Aspect","7th"]],
 stotra:"Priyaṅgu-kalikā-śyāmaṃ rūpeṇāpratimaṃ budham | saumyaṃ saumya-guṇopetaṃ taṃ budhaṃ praṇamāmy aham",
 meaning:"Dark green like the priyangu bud, of matchless form, gentle and full of gentle qualities — I bow to that Budha."},
{id:"guru", n:"Brihaspati (Guru)", en:"Jupiter", dev:"बृहस्पति", gl:"♃", hue:"#c8960e", day:"Thursday", wiki:"Brihaspati", title:"The Minister · wisdom and grace",
 good:"Wisdom, faith and right judgement; a good teacher, or the blessing of one; children, wealth and good fortune; generosity and ethics; respect in society; a healthy liver; light in the dark.",
 bad:"Preachiness and self-righteousness, over-optimism and excess; trouble with children or teachers; loss of faith or fortune; weight, liver and sugar problems; bad advice given or taken.",
 adhi:"Indra", praty:"Brahma", mv:"Sri Tara", av:"Vamana", jl:"Omkareshwar & Mamaleshwar",
 tree:"Fruit-bearing trees", samidh:"Peepal", treeWiki:"Ficus religiosa",
 attr:[["Signifies","Wisdom and happiness"],["Relative","Children"],["Cabinet","Minister"],["Element","Ether"],["Dosha","Kapha, Pitta"],["Varna","Brahmin"],["Guna","Sattvic"],["Dhatu","Fat"],["Vahana","Elephant"],["Grain","Bengal gram (chana)"],["Cloth","Saffron / yellow"],["Place","Treasure room"],["Taste","Sweet"],["Direction","North-east"],["Strong in","East (1st house)"],["Season","Pre-winter"],["Time in a sign","13 months"],["Exalted","5° Cancer"],["Debilitated","5° Capricorn"],["Own sign","Sagittarius, Pisces"],["Moolatrikona","0–10° Sagittarius"],["Friends","Sun, Moon, Mars"],["Neutral","Saturn"],["Enemies","Mercury, Venus"],["Matures at","16 years"],["Aspect","5th, 7th, 9th"]],
 stotra:"Devānāṃ ca ṛṣīṇāṃ ca guruṃ kāñcana-sannibham | buddhi-bhūtaṃ tri-lokeśaṃ taṃ namāmi bṛhaspatim",
 meaning:"Teacher of the gods and the sages, shining like gold, wisdom itself, lord of the three worlds — I bow to Brihaspati."},
{id:"shukra", n:"Shukra", en:"Venus", dev:"शुक्र", gl:"♀", hue:"#c4609c", day:"Friday", wiki:"Shukra", title:"The Teacher of the Asuras · love and beauty",
 good:"Love, harmony and grace; a happy marriage; refinement, art, music and beauty; comforts and vehicles; charm and diplomacy; a healthy reproductive system; enjoying life without being bound by it.",
 bad:"Indulgence and pleasure-addiction, vanity, laziness; relationship trouble; overspending on luxuries; reproductive, kidney and sugar problems — or a dry, joyless life.",
 adhi:"Indrani", praty:"Indra", mv:"Sri Kamalatmika", av:"Parashurama", jl:"Trimbakeshwar",
 tree:"Flowering trees", samidh:"Gular (Udumbara)", treeWiki:"Ficus racemosa",
 attr:[["Signifies","Potency"],["Relative","Spouse"],["Cabinet","Minister"],["Element","Water"],["Dosha","Kapha, Vata"],["Varna","Brahmin"],["Guna","Rajasic"],["Dhatu","Semen / ovum"],["Vahana","Camel / crocodile / horse"],["Grain","Beans"],["Cloth","Silk"],["Place","Bedroom"],["Taste","Sour"],["Direction","South-east"],["Strong in","North (4th house)"],["Season","Spring"],["Time in a sign","25–30 days"],["Exalted","27° Pisces"],["Debilitated","27° Virgo"],["Own sign","Taurus, Libra"],["Moolatrikona","0–15° Libra"],["Friends","Mercury, Saturn"],["Neutral","Mars, Jupiter"],["Enemies","Sun, Moon"],["Matures at","27 years"],["Aspect","7th"]],
 stotra:"Hima-kunda-mṛṇālābhaṃ daityānāṃ paramaṃ gurum | sarva-śāstra-pravaktāraṃ bhārgavaṃ praṇamāmy aham",
 meaning:"White as snow, jasmine and lotus stalk, the supreme teacher of the Daityas, expounder of all the scriptures — I bow to Bhargava, Venus."},
{id:"shani", n:"Shani", en:"Saturn", dev:"शनि", gl:"♄", hue:"#4a5a8a", day:"Saturday", wiki:"Shani", title:"The Servant · discipline and endurance",
 good:"Discipline, patience and endurance; humility and service; justice and responsibility; long life; success that comes late but lasts; detachment and depth; the strength to carry hard work and sorrow without breaking.",
 bad:"Delay, obstruction and heaviness; fear, depression and loneliness; poverty, loss and hard labour without reward; chronic, cold and joint diseases; separation and grief; rigidity or cruelty.",
 adhi:"Prajapati", praty:"Yama", mv:"Sri Mahakali", av:"Kurma", jl:"Mahakaleshwar, Ujjain",
 tree:"Thorny trees", samidh:"Shami", treeWiki:"Prosopis cineraria",
 attr:[["Signifies","Sufferings"],["Relative","Longevity / death"],["Cabinet","Servant"],["Element","Air"],["Dosha","Vata"],["Varna","Shudra"],["Guna","Tamasic"],["Dhatu","Muscles"],["Vahana","Crow"],["Grain","Sesame"],["Cloth","Multicoloured robes"],["Place","Waste storage"],["Taste","Astringent"],["Direction","West"],["Strong in","West (7th house)"],["Season","Winter"],["Time in a sign","2½ years"],["Exalted","20° Libra"],["Debilitated","20° Aries"],["Own sign","Capricorn, Aquarius"],["Moolatrikona","0–20° Aquarius"],["Friends","Mercury, Venus"],["Neutral","Jupiter"],["Enemies","Sun, Moon, Mars"],["Matures at","36 years"],["Aspect","3rd, 7th, 10th"]],
 stotra:"Nīlāñjana-samābhāsaṃ ravi-putraṃ yamāgrajam | chāyā-mārtaṇḍa-sambhūtaṃ taṃ namāmi śanaiścaram",
 meaning:"Dark as blue collyrium, son of Ravi, elder brother of Yama, born of Chhaya and the Sun — I bow to Shanaishchara, the slow-moving one."},
{id:"rahu", n:"Rahu", en:"North node", dev:"राहु", gl:"☊", hue:"#5b4b8a", day:"Saturday", wiki:"Rahu", title:"The Shadow · hunger for the world",
 good:"Ambition and unconventional thinking; success abroad and with foreigners; skill with technology, research, media and politics; the courage to break limits; worldly drive used for good.",
 bad:"Obsession, illusion and confusion; addiction, deceit and scandal; sudden upheavals; fears and phobias, poisoning, hard-to-diagnose illness; the veil of ignorance over the Self; an insatiable hunger for more.",
 adhi:"Pitris (ancestors)", praty:"Durga", mv:"Sri Chhinnamasta", av:"Varaha", jl:"Pashupatinath, Kathmandu",
 tree:"—", samidh:"Durva grass", treeWiki:"Cynodon dactylon",
 attr:[["Cabinet","Soldier"],["Dosha","Vata"],["Varna","Chandala"],["Guna","Tamasic"],["Vahana","Cats / tiger family"],["Cloth","Multicoloured"],["Place","Anthills, termite mounds"],["Direction","South-west"],["Time in a sign","1½ years"],["Matures at","42 years"],["Aspect","7th"]],
 stotra:"Ardha-kāyaṃ mahā-vīryaṃ candrāditya-vimardanam | siṃhikā-garbha-sambhūtaṃ taṃ rāhuṃ praṇamāmy aham",
 meaning:"Half-bodied, of great valour, the tormentor of Moon and Sun, born from the womb of Simhika — I bow to that Rahu."},
{id:"ketu", n:"Ketu", en:"South node", dev:"केतु", gl:"☋", hue:"#8a6d3b", day:"Tuesday", wiki:"Ketu (mythology)", title:"The Flag · detachment and liberation",
 good:"Detachment, spiritual insight and moksha; intuition and occult knowledge; focus like a spear-point; freedom from the need for approval; healing and mantra power.",
 bad:"Confusion, isolation and loss; sudden cuts, wounds and accidents; mysterious illness; feeling that nothing is enough or nothing matters; restlessness without direction.",
 adhi:"Brahma", praty:"Chitragupta", mv:"Sri Dhumavati", av:"Matsya", jl:"Kashi Vishwanath",
 tree:"—", samidh:"Kusha grass", treeWiki:"Desmostachya bipinnata",
 attr:[["Cabinet","Soldier"],["Dosha","Vata / Pitta"],["Varna","Mixed"],["Vahana","Fish"],["Cloth","Rags"],["Place","Anthills, termite mounds"],["Direction","Centre"],["Time in a sign","1½ years"],["Matures at","48 years"],["Aspect","None"]],
 stotra:"Palāśa-puṣpa-saṅkāśaṃ tārakā-graha-mastakam | raudraṃ raudrātmakaṃ ghoraṃ taṃ ketuṃ praṇamāmy aham",
 meaning:"Like the red palash flower, the head among stars and planets, fierce, of fierce nature, terrible — I bow to that Ketu."}
];

window.NAKSHATRAS = [
 ["Ashwini","Ketu","Ashwini Kumaras","Kuchla (Strychnos)","dryQRWZ6ums"],
 ["Bharani","Venus","Yama","Amla","WIjlie1u6iE"],
 ["Krittika","Sun","Agni","Gular (Udumbara)","JDmDdCDRj7Y"],
 ["Rohini","Moon","Prajapati","Jamun","jgpQimjH_dA"],
 ["Mrigashira","Mars","Soma","Khair","ynf7mdx32TM"],
 ["Ardra","Rahu","Rudra","Shisham / Agar","ImPjtHpK3b0"],
 ["Punarvasu","Jupiter","Aditi","Bamboo","4fXAwwqzeiI"],
 ["Pushya","Saturn","Brihaspati","Peepal","sKndbvuInLI"],
 ["Ashlesha","Mercury","Sarpa (serpents)","Nagkesar","X2A01__gMX0"],
 ["Magha","Ketu","Pitris (ancestors)","Banyan","WwHDmuA5Pls"],
 ["Purva Phalguni","Venus","Bhaga","Palash","BW6w42Mmcto"],
 ["Uttara Phalguni","Sun","Aryaman","Pakad (Plaksha)","vS5TiKtosNU"],
 ["Hasta","Moon","Savitr","Reetha","SjsHg2OsIx4"],
 ["Chitra","Mars","Vishwakarma","Bel","aVGFqv37gNM"],
 ["Swati","Rahu","Vayu","Arjuna","dXdTmgqvAZU"],
 ["Vishakha","Jupiter","Indra & Agni","Vikankata / Nagkesar","vjk7ihubWH8"],
 ["Anuradha","Saturn","Mitra","Nagkesar / Bakul","pJT8LDXgiXc"],
 ["Jyeshtha","Mercury","Indra","Semal / Chir pine","rsb17JyE8Gk"],
 ["Moola","Ketu","Nirriti","Sal","1gdUtJ25q2I"],
 ["Purva Ashadha","Venus","Apas (the Waters)","Jalvetas","SF-Qe0ur0Fo"],
 ["Uttara Ashadha","Sun","Vishvedevas","Jackfruit","gAC3tkNw8t0"],
 ["Shravana","Moon","Vishnu","Aak (Madar)","v5dydaE5WWU"],
 ["Dhanishta","Mars","Ashta Vasus","Shami","foji-6LjxDc"],
 ["Shatabhisha","Rahu","Varuna","Kadamba","a9hJKVpJRAY"],
 ["Purva Bhadrapada","Jupiter","Aja Ekapada","Mango","iWyiqBNT534"],
 ["Uttara Bhadrapada","Saturn","Ahirbudhnya","Neem","l8iU8gBlxlY"],
 ["Revati","Mercury","Pushan","Mahua","-3Cth5tZZPo"]
];

window.RASHIS = [
 {el:"Fire",q:"Movable",hum:"Pitta",body:"Head",tree:"Red sandalwood"},
 {el:"Earth",q:"Fixed",hum:"Vata",body:"Face",tree:"Saptaparni"},
 {el:"Air",q:"Dual",hum:"All three",body:"Arms",tree:"Jackfruit"},
 {el:"Water",q:"Movable",hum:"Kapha",body:"Heart",tree:"Palash"},
 {el:"Fire",q:"Fixed",hum:"Pitta",body:"Stomach",tree:"Patala"},
 {el:"Earth",q:"Dual",hum:"Vata",body:"Waist",tree:"Mango"},
 {el:"Air",q:"Movable",hum:"All three",body:"Lower abdomen",tree:"Bakul (Maulsari)"},
 {el:"Water",q:"Fixed",hum:"Kapha",body:"Genitals",tree:"Khair"},
 {el:"Fire",q:"Dual",hum:"Pitta",body:"Thighs",tree:"Peepal"},
 {el:"Earth",q:"Movable",hum:"Vata",body:"Knees",tree:"Shisham"},
 {el:"Air",q:"Fixed",hum:"All three",body:"Calves",tree:"Shami"},
 {el:"Water",q:"Dual",hum:"Kapha",body:"Feet",tree:"Banyan"}
];

/* Ganesha Dwadasha Nama — the twelve names, in order */
window.GANESHA12 = [
 ["Sumukha","the fair-faced","Om Sumukhāya Namaḥ"],["Ekadanta","the one-tusked","Om Ekadantāya Namaḥ"],["Kapila","the tawny one","Om Kapilāya Namaḥ"],["Gajakarnaka","the elephant-eared","Om Gajakarṇakāya Namaḥ"],
 ["Lambodara","the big-bellied","Om Lambodarāya Namaḥ"],["Vikata","the formidable","Om Vikaṭāya Namaḥ"],["Vighnanasha","destroyer of obstacles","Om Vighnanāśāya Namaḥ"],["Vinayaka","the supreme leader","Om Vināyakāya Namaḥ"],
 ["Dhumraketu","the smoke-bannered","Om Dhūmraketave Namaḥ"],["Ganadhyaksha","lord of the ganas","Om Gaṇādhyakṣāya Namaḥ"],["Bhalachandra","the moon-browed","Om Bhālacandrāya Namaḥ"],["Gajanana","the elephant-faced","Om Gajānanāya Namaḥ"]
];
window.GANESHA12_STOTRA = [
 ["Śuklāmbaradharaṃ devaṃ śaśivarṇaṃ caturbhujam | prasannavadanaṃ dhyāyet sarvavighnopaśāntaye","Meditate on the god clothed in white, moon-coloured, four-armed, of gracious face, to calm all obstacles."],
 ["Abhīpsitārthasiddhyarthaṃ pūjito yaḥ surāsuraiḥ | sarvavighnaharas tasmai gaṇādhipataye namaḥ","He whom gods and demons worship to attain what they desire, the remover of all obstacles — to that lord of the ganas, salutations."],
 ["Sumukhaś caikadantaś ca kapilo gajakarṇakaḥ | lambodaraś ca vikaṭo vighnanāśo vināyakaḥ","Sumukha, Ekadanta, Kapila, Gajakarnaka, Lambodara, Vikata, Vighnanasha, Vinayaka —"],
 ["Dhūmraketur gaṇādhyakṣo bhālacandro gajānanaḥ | dvādaśaitāni nāmāni yaḥ paṭhec chṛṇuyād api","Dhumraketu, Ganadhyaksha, Bhalachandra, Gajanana — whoever recites or even hears these twelve names —"],
 ["Vidyārambhe vivāhe ca praveśe nirgame tathā | saṅgrāme saṅkaṭe caiva vighnas tasya na jāyate","at the start of study, at marriage, on entering or leaving a place, in conflict and in crisis — no obstacle arises for him."]
];

window.YT = {
 tryambakam108:{yt:"zf5y_9SEs4c", title:"Tryambakam Yajamahe — 108 times", by:"The Ghanapati · Sri K. Suresh", dur:"22:54"},
 mmj108:{yt:"i_Y923NXiQ4", title:"Mahamrityunjaya mantra — 108 times", by:"Suresh Wadkar", dur:"57:25"},
 mmjComplete:{yt:"Usi1qTqwPgU", title:"Mahamrityunjaya mantra — correct pronunciation", by:"The Ghanapati · Sri K. Suresh", dur:"13:26"},
 atharvashirsha:{yt:"tWY32uVZLKI", title:"Ganapati Atharvashirsha", by:"The Ghanapati · Sri K. Suresh", dur:"20:41"},
 rudram:{yt:"OQhyYdoKW1k", title:"Sri Rudradhyaya — Namakam and Chamakam, with nyasam", by:"Challakere Brothers", dur:"59 min"},
 hanumanChalisa:{yt:"BLlTFapgvOo", title:"Hanuman Chalisa", by:"Rasraj Ji Maharaj", dur:"4:18"},
 bajrangBaan:{yt:"dXl2NdlmeIE", title:"Bajrang Baan", by:"Rasraj Ji Maharaj", dur:"3:30"},
 nakSuktam:{yt:"mVFWzPGmSSE", title:"Nakshatra Suktam — all 27", by:"The Ghanapati · Sri K. Suresh"}
};
