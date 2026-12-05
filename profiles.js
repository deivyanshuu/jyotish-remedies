/* Per-graha profile: divine quality (Sem 1 notes), energy scale and ladder (Guru Poornima workshop),
   and the four kinds of hymns (Vedic chanting, homa, stotrams, bhajans).
   Scale tones: x = extreme, l = low, o = optimal, b = best, e = excess. */
const y = (yt, t, by) => ({yt, t, by});

window.PROFILE = {
 surya:{
  divine:["Swapna","dream","The light of the Atman — the ultimate source."],
  scale:[["x","Chaos, no order"],["l","Difficulty keeping a routine · Low vision in life · Responsibility felt as a burden"],["o","Routine maintained · Leadership with good vision"],["b","Harmony and order"],["e","Over-controlling · Image-conscious"],["x","High ego — constant comparison"]],
  ladder:["Rhythm, routine, system","A system for oneself","A system for others — leadership","Responsibility","Harmony"],
  anti:"Rahu (chaos), Venus, Saturn (burden). The biggest hindrance is concern about image and result.",
  guide:["Do not be the football of others' opinion.","See yourself beyond your public perception or image — you are beyond your image and position.","Have a very big and broad vision.","Know the system well, and keep your routine well."]
 },
 chandra:{
  divine:["Stuti","praise","The receiver and the nurturer."],
  scale:[["x","Emotionally dry"],["l","Selfish · Poor social skills"],["o","Curiosity · Good social skills, hospitality · Attachment and detachment"],["b","Compassion"],["e","Emotional dependence, addictions · Emotional fool"],["x","Over-sensitive"]],
  ladder:["Changing state of mind","Curiosity","Flow of mind","Attachment","Detachment","Dissolution","Compassion"],
  anti:"Mercury, Saturn. The path is samadhi and devotion.",
  guide:["Don't see others as the cause of your happiness or sorrow, comfort or discomfort.","Stop judgements; don't hold on to memories.","Detach and dissolve, again and again.","Practise shaucha — maintain your purity and sanctity again and again."]
 },
 mangala:{
  divine:["Vijigisha","the will to conquer","The effort and ambition to be whole."],
  scale:[["x","Depression · Suicidal thoughts"],["l","Fear · Hopelessness · Survival instinct"],["o","Optimism · Confidence · Tolerance"],["b","Focus"],["e","Over-confidence · Adamance"],["x","Mania"]],
  ladder:["Hope","Courage","Confidence","Tolerance","Focus"],
  anti:"Saturn, Jupiter.",
  guide:["Hold on to hope.","Then: I will face it.","Then focus — on the prana."]
 },
 budha:{
  divine:["Krida","play","Grasping and communicating."],
  scale:[["x","Extreme guilt · Depression"],["l","Poor analysis · Harshness, bitterness · Poor communication"],["o","Good communication · Soft-spoken · Wit"],["b","Silence beyond words"],["e","Talkative, lies, boasting · Greed and overthinking"],["x","Hurtful with words"]],
  ladder:["Analysis of perception","Memory","Processing information","Logic — one plus one is two","Observation and communication","Silence — the ability to summarise and conclude","Silence — needing fewer words","Silence — needing no words"],
  anti:"Moon, Rahu. The path is knowledge, meditation and silence.",
  guide:[]
 },
 guru:{
  divine:["Dyuti","brilliance","Light in the dark."],
  scale:[["x","Loss of faith · Despair"],["l","Closed mind · Frustration"],["o","Curiosity · Understanding · Knowledge"],["b","Light, clarity · Advaita"],["e","Over-optimism · Excess · Preachiness"],["x","Ego of knowledge, of being right · Self-righteousness"]],
  ladder:["Closed — the ego of knowledge, of being right","Frustration","Curiosity","Understanding","Knowledge","Light — clarity","Advaita"],
  anti:"Rahu. The path is knowledge, meditation and silence.",
  guide:["Let the knowledge come; don't jump to conclusions.","From “I know it all” to “I don't know”.","Knowing brings wonder.","Be open-minded — increase your ability to hold contradictions."]
 },
 shukra:{
  divine:["Moda","delight","Temporary dissolution."],
  scale:[["x","No enjoyment"],["l","Jealousy"],["o","Enjoyment · Creativity · Passion"],["b","Vairagya"],["e","Obsession · Addiction"],["x","Crime"]],
  ladder:["Enjoyment of the five senses","Joy, dissolution","Passion","Vairagya — dispassion"],
  anti:"Mars, Saturn. The path is samadhi — and creativity, talents and enjoyment.",
  guide:["Hold on to vairagya: I am much more than this temporary enjoyment.","Dispassion should be from the cause of joy, not from the source of joy.","Divine satsang — dance in satsang; stop resisting joy.","Keep everything neat and clean (shaucha)."]
 },
 shani:{
  divine:["Vyavahara","giving, contributing karma","The pain of separation."],
  scale:[["l","Laziness · Rigidity · Victimhood"],["o","Limitations · Practicality · Focus"],["b","Abhyasa — practice · Discipline · Perfection, siddhi"],["e","Obsession with perfection"]],
  ladder:["Laziness","Holding a state of mind","Victim consciousness","Limitations","Practicality","Focus","Abhyasa","Discipline","Perfection","Siddhi","Breaking the limitation"],
  anti:"Venus, then the Sun; the Moon, then Mars. The path is sadhana, samadhi and divine love — from dedication to devotion. The remedies of Venus, such as Devi puja, also help Saturn.",
  guide:["Be righteous and hold to dharma.","Be dedicated; be devoted.","Don't skip the hard work that is needed — avoid risky short-cuts.","Accept people, situations and things as they are.","Respect the process and the practice more than the result.","Be humble with your limitations. Don't take them as your nature — detach from them."]
 },
 rahu:{
  divine:["Mada","intoxication, exhilaration","Tirobhava — the veil of ignorance."],
  scale:[["x","Chaos · Ignorance · Doubts"],["l","Confusion · Fears and phobias"],["o","Unconventional thinking · Finding hacks · Risk-taking"],["b","Svadhyaya · Crossing the boundary"],["e","Obsession · Insatiable hunger for more"],["x","Addiction · Deceit"]],
  ladder:["Chaos, disruption, ignorance, doubts","Unconventional","Finding hacks — the cheat code","Risk-taker","Unconventional observation — beyond logic","Svadhyaya","Crossing the boundary"],
  anti:"Mercury, Jupiter. The path is pranayama, Sudarshan Kriya and mantra; best of all, Sahaj Samadhi meditation.",
  guide:["Observe the scenery, and move to the seer — drashtu svarupe avasthanam.","Practise mental silence."]
 },
 ketu:{
  divine:["Gati","movement","Movement towards freedom and intuition."],
  scale:[["x","Self-harm · Immorality"],["l","Blind following · Carelessness · Indecisiveness"],["o","Detachment · A feeling of freedom"],["b","Intuition"],["e","Isolation · Nothing matters"],["x","Restlessness without direction"]],
  ladder:["Self-harm","Immorality, anti-social","Blind following","Mistakes","Forgetfulness, carelessness","Indecisiveness","Feeling of freedom","Intuition"],
  anti:"Rahu, Jupiter. The path is pranayama, Sudarshan Kriya and meditation; best of all, Sahaj Samadhi meditation.",
  guide:["Guru sharanam. Ishvara sharanam.","Take guidance — follow someone you trust before any decision."]
 }
};

const NAVAGRAHA_SUKTAM = y("2cs-PJCBHgk","Navagraha Suktam","The Ghanapati");
const HC = y("BLlTFapgvOo","Hanuman Chalisa","Rasraj Ji Maharaj");
const BB = y("dXl2NdlmeIE","Bajrang Baan","Rasraj Ji Maharaj");
const TRYAMBAKAM = y("zf5y_9SEs4c","Tryambakam Yajamahe — 108 times","The Ghanapati");
const MRITYUNJAYA = y("Usi1qTqwPgU","Mahamrityunjaya mantra — complete","The Ghanapati");
const RUDRAM = y("OQhyYdoKW1k","Sri Rudradhyaya — Namakam and Chamakam, with nyasam","Challakere Brothers");
const SHIVA_MANAS = y("Ysuyboc0fnw","Shiva Manasa Puja","Uma Mohan");
const SHIVANANDA = y("grMQQPl-W4k","Shivananda Lahari — Part 1","Bombay Sisters"), SHIVANANDA2 = y("f2HiyFjSiYA","Shivananda Lahari — Part 2","Bombay Sisters");
SHIVANANDA.dur = "32 min"; SHIVANANDA2.dur = "31 min";
const SHIV_TANDAV = y("QvUF4LkmwKo","Shiva Tandava Stotram","Pt. Hari Nath");
const MAHISHA = y("XKx4M9W8oSs","Mahishasura Mardini","Anandmurti Gurumaa");
const SHYAMALA = y("DO-L_iIV4F0","Shyamala Dandakam","Partha Sarathy"); SHYAMALA.start = 89;
const MADHURA = y("XE1ANx0go6E","Madhurashtakam","M. S. Subbulakshmi"); MADHURA.start = 5;
const VSN = y("ATflA6WOy0I","Vishnu Sahasranama","M. S. Subbulakshmi");
const DURGA_SUKTAM = y("MN1o8b999mk","Durga Suktam","The Ghanapati");
const HANUMAN_BHAJAN = y("WJUkIMrJGVM","Balwana Veer Hanumana","Art of Living");

/* homa: plain names. bhajans: Art of Living and well-known devotional recordings. */
window.HYMNS = {
 surya:{
  vedic:[y("0f1VW61r6ro","Aruna Prashnam","Challakere Brothers"),y("n-voXFhAHzo","Saura Suktam and Aruna Prashnam","Challakere Brothers"),y("CjfOC116PUo","Aruna Prashna Parayanam","Vaidic Dharma Sansthan"),y("N8Dv07pfSso","Agnim stomena — for Agni, the Adhi devata","The Ghanapati · ghana"),RUDRAM,y("agO6U_qhz4g","Rudra Ghanam","The Ghanapati"),y("0LdkFNLO8vQ","Rudra Suktam","Challakere Brothers")],
  homa:["Navagraha Homa",y("N9ZHLttG6I4","Aruna Prashna Homa","Vaidic Dharma Sansthan · VDS"),y("JkFHAozNNR8","Gayatri Homa","Vaidic Dharma Sansthan · VDS")],
  puja:[y("YRVVrCn9UEc","Aruna Prashna Parayan — on Ravi Sankramana","Vaidic Dharma Sansthan · VDS"),y("lJPfKnPwB7k","Rudra Puja with Gurudev","Vaidic Dharma Sansthan · VDS"),y("HzcDNvL0qvw","Shiva Ashtottara Shatanama Archana","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("O00BFBR6hoM","Aditya Hridayam — for strength","Shubha Mudgal"),y("DRO6COdDTho","Suddha Brahma Paratpara Ram","Belur Math"),SHIV_TANDAV,y("sOjiY-tfWy8","Nataraja Stotram","T. S. Ranganathan"),SHIVA_MANAS,SHIVANANDA,SHIVANANDA2],
  bhajan:[]
 },
 chandra:{
  vedic:[y("jJKh7Hzl-RM","Pavamana Suktam","The Ghanapati"),DURGA_SUKTAM,y("9Cf30UbYnlg","Devi Suktam","The Ghanapati"),y("JYsFW5GKXyg","Devi Suktam","Challakere Brothers")],
  homa:["Navagraha Homa",y("XnCNEAFe9hc","Mrityunjaya (Tryambaka) Homa","Vaidic Dharma Sansthan · VDS"),y("u2EU3gWQgGI","Rudra Puja and Durga Homa","Vaidic Dharma Sansthan · VDS")],
  puja:[y("AEWQenPApK0","Monday Rudra Puja","Vaidic Dharma Sansthan · VDS"),y("ICTYPWGhyUc","Gauri Puja","Vaidic Dharma Sansthan · VDS"),y("eFg6QGT0svY","Pradosh Puja","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("TaPMinZFTqY","Annapurna Stotram","Seven"),y("Go-mAJpH6_w","Bhaja Govindam","M. S. Subbulakshmi"),MADHURA,y("Tm0TIh_aVeg","Aghamarshana Suktam","Seven"),y("xJ_CqmL9MY8","Saundarya Lahari","T. S. Ranganathan"),SHIVANANDA,SHIVANANDA2],
  bhajan:[]
 },
 mangala:{
  vedic:[y("Z_T8DlLwjeU","Bhu Suktam","The Ghanapati"),y("hfJbeWZzFlI","Subrahmanya Suktam","Veda Sravanam")],
  homa:["Navagraha Homa",y("-9wjpHC8xjA","Subrahmanya Homa","Vaidic Dharma Sansthan · VDS"),y("XlDV8nSbkfg","Mangala Shanti Homa","Vaidic Dharma Sansthan · VDS"),y("jeeCV1bldgg","Anjaneya (Hanuman) Homa","Vaidic Dharma Sansthan · VDS"),y("_NbjEf0TcpU","Narasimha Homa","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("DWyDQQbhHPo","Ugram Viram Mahavishnum — Ugra Narasimha","ISKCON Bangalore"),y("aai1k4SX_uk","Narasimha Kavacha Stotram","ISKCON Bangalore"),y("SeVV9D8ktvA","Subrahmanya Bhujangam","Sooryagayathri"),HC,BB,y("7zxkAC0zps4","Bhavani Ashtakam","M. Madhavi"),y("8mDu0Jd8cC0","Rina Vimochana Angaraka Stotram","Bangalore Sisters"),{yt:"", list:"PLebPQYXdjuU4KNMJyE22-3_9C00GqgJSI", thumb:"QAFn5vN6Rlk", t:"Sundarakanda — Valmiki Ramayana, all 68 sargas", by:"Sri Shankara Gurukula Veda Pathashala · playlist"},MAHISHA],
  bhajan:[]
 },
 budha:{
  vedic:[y("HuK5CXzRUYQ","Vishnu Suktam","The Ghanapati"),y("9Cf30UbYnlg","Devi Suktam — for good speech","The Ghanapati"),y("HR4N4NWYytk","Narayana Suktam","The Ghanapati"),y("KhVeK53KUDA","Purusha Suktam and Maha Narayanam","The Ghanapati")],
  homa:["Navagraha Homa",y("nDKFNHuzcJA","Budha Shanti Homa","Vaidic Dharma Sansthan · VDS"),y("QpPznLPAbJY","Narayana Sukta Homa","Vaidic Dharma Sansthan · VDS"),y("NQQnSafpZ5Q","Vishnu Sukta Homa","Vaidic Dharma Sansthan · VDS"),y("7j1xx5U64ao","Narayana Ashtakshari Homa","Vaidic Dharma Sansthan · VDS")],
  puja:[y("faUaZCuRZoU","Vishnu Sahasranama Parayanam","Vaidic Dharma Sansthan · VDS"),y("TNq6OgdH4j4","Vishnu Sahasranama Tulsi Archana — on Ekadashi","Vaidic Dharma Sansthan · VDS"),y("rhzhCLa8uQI","Satyanarayan Puja — on Purnima","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("zufEizkaCnQ","Lalitha Sahasranama — meditative","VDS Bangalore Ashram"),y("Xvjh4UXbqOg","Lalitha Sahasranama — melodic","Bhanumathi Narasimhan · Art of Living"),y("4yt_nVcZulY","Gajendra Moksha Stotram","Braja Beats"),y("z5zaZgbuaR8","Shri Hari Stotram","G. Gayathri Devi"),y("7mwvw9aq5kw","Saraswati Suprabhatam",""),MADHURA,VSN],
  bhajan:[]
 },
 guru:{
  vedic:[y("AWy83KIiyoE","Ganaanaam tva — ghana","The Ghanapati"),y("ssp69fRWUYE","Medha Suktam","Challakere Brothers")],
  homa:["Navagraha Homa",y("8zbGpmJ6XC0","Medha Dakshinamurthy Homa","Vaidic Dharma Sansthan · VDS"),y("wGN0kX7Hoag","Guru Shanti Homa","Vaidic Dharma Sansthan · VDS"),y("Hw5lHJv3wwc","Purusha Sukta Homa — on Vamana Jayanti","Vaidic Dharma Sansthan · VDS"),y("nRajLV6J5cM","Rishi Homa — Navaratri, the Poornahuti","Vaidic Dharma Sansthan · VDS"),"Rishi Homa — in its place, the Sapta Rishi puja (the Sapta Rishi Aarati, under Associated puja) may be done.","Agnikarya with Sandhyavandan"],
  puja:[y("BmqACA4D1xk","Mega Guru Puja","Vaidic Dharma Sansthan · VDS"),y("JTdeBB2X9ec","Sapta Rishi Aarati","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("BF8zi90QLEA","Brahma Jnanavali Mala",""),y("ZojcI2PLM48","Totakashtakam","Uma Mohan"),y("nmeNd9PFqaA","Guru Paduka Stotram","Seven"),y("A5ysmvija8g","Dakshinamurthy Stotram",""),y("o_cMw8q_A70","Guru Puja","Rishi Nityapragya")],
  bhajan:[]
 },
 shukra:{
  vedic:[y("FT2yD-tXgdQ","Sri Suktam","The Ghanapati"),y("hOjChrwFlAk","Sri Suktam","Priests of Kashi"),TRYAMBAKAM,MRITYUNJAYA],
  homa:["Navagraha Homa",y("j7Yv86jCE_8","Shukra Shanti Homa","Vaidic Dharma Sansthan · VDS"),y("pinJSdWLFDQ","Ashta Lakshmi Homa","Vaidic Dharma Sansthan · VDS"),y("QESIm84xpT8","Kubera Homa","Vaidic Dharma Sansthan · VDS"),y("XnCNEAFe9hc","Mrityunjaya Homa","Vaidic Dharma Sansthan · VDS")],
  puja:[y("a12a6NkOIT8","Maha Lakshmi Puja","Vaidic Dharma Sansthan · VDS"),y("rmmXKXC_4yY","Sri Lakshmi Ashtottara Shatanama Kumkum Archana","Vaidic Dharma Sansthan · VDS"),y("tcV17ng_8BA","Devi Puja with Gurudev","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("SD-PaDDTnm4","Manasa Puja — Uma Sahasram","Harini Rao"),y("a1ShLjrlUxM","Mrityunjaya Stotram","N. Partha Sarathy"),y("3Y1JGvieOBk","Kanakadhara Stotram","M. Madhavi"),y("CuLuqS2ad64","Mahalakshmi Ashtakam — Namastestu Mahamaye","Bhanumathi Narasimhan · Art of Living"),y("ET8aS4KBerg","Ashtalakshmi Stotram","Kuldeep M Pai"),y("v0QAGs1AZJU","Sumanasa Vandita Sundari — Ashtalakshmi Stotram","Baswanth Rao")],
  bhajan:[]
 },
 shani:{
  vedic:[RUDRAM],
  homa:["Navagraha Homa",y("1iy-A9rIYdM","Shani Shanti Homa","Vaidic Dharma Sansthan · VDS"),"Rudra Homa",y("G0GU4ylWAx0","Chandi Homa with Gurudev","Vaidic Dharma Sansthan · VDS"),y("jeeCV1bldgg","Anjaneya (Hanuman) Homa","Vaidic Dharma Sansthan · VDS"),y("L4Ks-F2fbMM","Ayushya Homa — for longevity","Vaidic Dharma Sansthan · VDS")],
  puja:[y("lJPfKnPwB7k","Rudra Puja with Gurudev","Vaidic Dharma Sansthan · VDS"),y("ygMMEyB73Xs","Durga Saptashati Parayanam — Chandi Path","Vaidic Dharma Sansthan · VDS"),y("tcV17ng_8BA","Devi Puja with Gurudev","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("vn763oVGWZI","Gita Dhyanam — Krishna on the battlefield","Pramodini Rao"),y("xmmsDClWIEw","Harivarasanam — Lord Ayyappa","Baswanth Rao"),MAHISHA,SHYAMALA,SHIVA_MANAS,SHIVANANDA,SHIVANANDA2,HC,BB,SHIV_TANDAV,y("rURlsJmp2i4","Durga Saptashati — Chandi Path, on Saturday","")],
  bhajan:[]
 },
 rahu:{
  vedic:[y("hQnzjIO7KJQ","Svadushamsadah pitarah","The Ghanapati"),y("y9G3sg4USR0","Aa ma vajasya","The Ghanapati"),y("4AWB0mMZ80w","Rcham prachim","The Ghanapati"),DURGA_SUKTAM,y("FR7ft78B7OI","Ratri Suktam","Challakere Brothers")],
  homa:["Navagraha Homa",y("_LPd7r5RS6A","Rahu Shanti Homa — at the VDS / Art of Living Bangalore Ashram, or any Art of Living ashram","Vaidic Dharma Sansthan · VDS"),y("-nYzin9nBXw","Durga Homa","Vaidic Dharma Sansthan · VDS"),y("ECb1fDw8epU","Nava Chandi Homa","Vaidic Dharma Sansthan · VDS"),y("_NbjEf0TcpU","Narasimha Homa","Vaidic Dharma Sansthan · VDS"),y("zPGZ3SkC8nY","Sarpa Suktam Homa","Vaidic Dharma Sansthan · VDS"),y("R1rayDrziR4","Grahan Shanti Homa — at an eclipse","Vaidic Dharma Sansthan · VDS")],
  puja:[y("eFg6QGT0svY","Pradosh Puja — Shiva worship at twilight","Vaidic Dharma Sansthan · VDS"),y("tcV17ng_8BA","Devi Puja with Gurudev","Vaidic Dharma Sansthan · VDS"),y("ehz9VPk-iUI","Gau Puja in Pitru Paksha — for the ancestors","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("DWyDQQbhHPo","Ugram Viram Mahavishnum — Ugra Narasimha","ISKCON Bangalore"),MAHISHA,SHYAMALA,y("H7FNxsTZ8OE","Sri Varaha Kavacham","Geethanjali"),Object.assign(y("9WqOMhEStTw","Kaal Bhairav Ashtakam — conditional, see below","Bhanu Narasimhan"), {start:38})],
  bhajan:[]
 },
 ketu:{
  vedic:[y("tWY32uVZLKI","Ganapati Atharvashirsha","The Ghanapati"),y("--ZHwGiUj2c","Ganapati Suktam","Veda Sravanam")],
  homa:["Navagraha Homa",y("cEZ6DRnS8w0","Ketu Shanti Homa","Vaidic Dharma Sansthan · VDS"),y("6riSEOW6-hk","Ganapati Homa, with aahutis of the Atharvashirsha mantras","Vaidic Dharma Sansthan · VDS"),y("R1rayDrziR4","Grahan Shanti Homa — at an eclipse","Vaidic Dharma Sansthan · VDS")],
  puja:[y("5KHTFz22ex4","Ganapati Ashtottara Shatanama Durva Archana","Vaidic Dharma Sansthan · VDS"),y("-FsAIqFUkFc","Ganapati Aarti","Vaidic Dharma Sansthan · VDS")],
  stotra:[y("P2OEIQfcGIU","Ganesha Bhujangam","G. Gayathri Devi"),y("guZR2_MS5ec","Maha Ganesha Pancharatnam","M. S. Subbulakshmi")],
  bhajan:[]
 }
};
window.HYMNS_ALL = [NAVAGRAHA_SUKTAM];

/* Qualities, grouped. Exaltation and debilitation are shown together. */
window.QGROUPS = [
 ["Nature", ["Signifies","Relative","Cabinet","Varna","Guna","Element","Dosha","Dhatu"]],
 ["Things", ["Grain","Cloth","Taste","Vahana","Place"]],
 ["Dignity", ["Exalted · debilitated","Own sign","Moolatrikona","Aspect"]],
 ["Relations", ["Friends","Neutral","Enemies"]],
 ["Direction and time", ["Direction","Strong in","Season","Time in a sign","Matures at"]]
];

/* Guided meditations by Gurudev Sri Sri Ravi Shankar — one set per chakra, from your list */
window.CHAKRA_MED = {
 Mooladhara:[y("_fZZWjQq1X8","Root chakra meditation — open the Mooladhara","Meditations By Gurudev")],
 Swadhisthana:[y("GGuWG0U6wxI","Swadhisthana chakra meditation","Gurudev Sri Sri Ravi Shankar")],
 Manipura:[y("KWiqwkvMrxs","Solar plexus meditation — the Manipura","Meditations By Gurudev"),y("uw_0qNi8QAY","Ram Dhyan","Gurudev Sri Sri Ravi Shankar")],
 Anahata:[y("ki2NOFTw5-c","Anahata — meditation for emotional healing","Meditations By Gurudev")],
 Vishuddha:[y("zOkgH2KYf7k","Vishuddhi chakra meditation","Meditations By Gurudev")],
 Agya:[y("mgRzFhkcorY","Rudra — third-eye (Agya chakra) meditation","Meditations By Gurudev")],
 Sahasrara:[y("ZNnkxaXHjrk","Sahasrara chakra meditation","Gurudev Sri Sri Ravi Shankar")]
};
window.ALL_CHAKRA_MED = [y("F300bp-Rj9s","All seven chakras — guidance and meditation","Gurudev Sri Sri Ravi Shankar"), y("0EQEy32cVQ0","Hari Om meditation — all seven chakras","Gurudev Sri Sri Ravi Shankar")];
/* length of each meditation */
const MED_DUR = {"F300bp-Rj9s":"48 min","0EQEy32cVQ0":"23 min","_fZZWjQq1X8":"19 min","GGuWG0U6wxI":"34 min","KWiqwkvMrxs":"27 min","uw_0qNi8QAY":"15 min","ki2NOFTw5-c":"26 min","zOkgH2KYf7k":"28 min","mgRzFhkcorY":"31 min","ZNnkxaXHjrk":"29 min"};
Object.values(CHAKRA_MED).flat().concat(ALL_CHAKRA_MED).forEach(x => { if (MED_DUR[x.yt]) x.dur = MED_DUR[x.yt]; });
RUDRAM.dur = "59 min";
window.SURYA_NAMASKAR = {yt:"bZ-6fboV4B0", start:543, t:"Surya Namaskar — with its mantras", by:"The Art of Living · from 9:03"};

/* VDS homa recordings that serve all nine, or particular needs */
window.HOMA_ALL = [y("WPOQA7-xEnA","Navagraha Homa","Vaidic Dharma Sansthan · VDS")];
window.HOMA_OTHER = [
 [y("PgOOrnbpgro","Dhanvantari Homa","Vaidic Dharma Sansthan · VDS"),"For health and healing."],
 [y("MiQZEpCs-Ms","Dhanvantari Kubera Homa","Vaidic Dharma Sansthan · VDS"),"For health and wealth."],
 [y("J_s7WVMTi5c","Maha Sudarshana Homa with Gurudev","Vaidic Dharma Sansthan · VDS"),"Protection, and the removal of negativity."],
 [y("UM4HlxEY73g","Pratyangira Homa","Vaidic Dharma Sansthan · VDS"),"Protection from negative forces; done on Amavasya."]
];
