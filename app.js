/* Jyotish Remedies — views */
(function(){
"use strict";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const G = {}; GRAHAS.forEach(g => G[g.id] = g);
const store = {
  get(k, d){ try { const v = localStorage.getItem("jr:"+k); return v==null ? d : JSON.parse(v); } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem("jr:"+k, JSON.stringify(v)); } catch(e){} }
};
/* plain English spelling for transliterated text */
function plain(s){
  return String(s).replace(/[āĀ]/g,m=>m==="ā"?"a":"A").replace(/[īĪ]/g,m=>m==="ī"?"i":"I").replace(/[ūŪ]/g,m=>m==="ū"?"u":"U")
    .replace(/[ṛṝ]/g,"ri").replace(/[ṚṜ]/g,"Ri").replace(/[ḷḹ]/g,"li").replace(/[ṃṁ]/g,"m").replace(/ḥ/g,"h")
    .replace(/[śṣ]/g,"sh").replace(/[ŚṢ]/g,"Sh").replace(/[ṅñṇ]/g,"n").replace(/[ṆÑṄ]/g,"N").replace(/ṭ/g,"t").replace(/ḍ/g,"d").replace(/Ṭ/g,"T").replace(/Ḍ/g,"D");
}
const plainVerse = s => plain(String(s).replace(/c(?!h)/g,"ch").replace(/C(?!h)/g,"Ch"));
const first = n => n.split(" ")[0];

/* ---------------- photographs (Wikipedia) ---------------- */
const wikiCache = store.get("wiki", {}); const inflight = {};
function wikiFetch(title){
  if (wikiCache[title] !== undefined) return Promise.resolve(wikiCache[title]);
  if (inflight[title]) return inflight[title];
  const url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g,"_"));
  inflight[title] = fetch(url, {headers:{"Accept":"application/json"}}).then(r => r.ok ? r.json() : null).then(j => {
    const v = j ? {img: j.thumbnail ? j.thumbnail.source : null, url: (j.content_urls && j.content_urls.desktop) ? j.content_urls.desktop.page : ("https://en.wikipedia.org/wiki/"+encodeURIComponent(title))} : null;
    wikiCache[title] = v; store.set("wiki", wikiCache); return v;
  }).catch(() => null);
  return inflight[title];
}
const bigger = (src, w) => src ? src.replace(/\/(\d+)px-/, "/"+(w <= 330 ? 330 : w <= 500 ? 500 : 960)+"px-") : src;
function photo(title, alt, w=500){
  return `<figure class="wimg"${title?` data-wiki="${esc(title)}" data-w="${w}"`:""} role="img" aria-label="${esc(alt||title||"")}"><div class="ph" aria-hidden="true">ॐ</div><figcaption></figcaption></figure>`;
}
const io = ("IntersectionObserver" in window) ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ io.unobserve(e.target); loadImg(e.target); } }), {rootMargin:"300px"}) : null;
function loadImg(fig){
  const t = fig.dataset.wiki; if (!t || fig.dataset.done) return; fig.dataset.done = "1";
  wikiFetch(t).then(v => {
    if (!v || !v.img) return;
    const img = new Image(); img.alt = fig.getAttribute("aria-label") || t; img.decoding = "async"; img.style.opacity = 0;
    img.src = bigger(v.img, fig.dataset.w || 500);
    img.onload = () => { const ph = fig.querySelector(".ph"); if (ph) ph.replaceWith(img); requestAnimationFrame(() => img.style.opacity = 1); };
    img.onerror = () => { if (img.src !== v.img) img.src = v.img; };
    const cap = fig.querySelector("figcaption"); if (cap) cap.innerHTML = `<a href="${esc(v.url)}" target="_blank" rel="noopener">Wikipedia</a>`;
  });
}
function hydrate(root){ $$("figure.wimg[data-wiki]", root).forEach(f => { if (!f.dataset.done) (io ? io.observe(f) : loadImg(f)); }); }

/* ---------------- building blocks ---------------- */
/* every length shown the same way: "4 min" */
const secLabel = t => { const m = Math.max(1, Math.round(t/60)); if (m < 90) return "~" + m + " min";
  const r = Math.round(m/5)*5; return "~" + Math.floor(r/60) + " h" + (r%60 ? " " + (r%60) + " min" : ""); };
const mins = d => { if (!d) return ""; const m = String(d).match(/^(?:(\d+):)?(\d+):(\d\d)$/);
  if (m) return secLabel((+(m[1]||0))*3600 + (+m[2])*60 + (+m[3]));
  const n = String(d).match(/^~?\s*(\d+)\s*min$/); return n ? "~" + n[1] + " min" : d; };
/* the approximate running time of a video: its own dur, else the length read from YouTube — from the start point to the end, for a clip that starts part-way */
const vlen = r => r.dur ? mins(r.dur) : (window.YT_LEN && YT_LEN[r.yt] ? secLabel(YT_LEN[r.yt] - (+r.start || 0)) : "");
/* two recordings of the same piece side by side: say which is the shorter and which the longer */
const LEN_PAIR = {
  "9DElpxh2TJk":"shorter", "omEAUFpeExY":"longer",     /* Shiva Panchakshara Nakshatramala Stotram */
  "6xsSDxf1oY4":"shorter", "_Am2_lF5dpc":"longer",     /* Bhagavan Manasa Puja */
  "JYsFW5GKXyg":"shorter", "9Cf30UbYnlg":"longer",     /* Devi Suktam */
  "hOjChrwFlAk":"shorter", "FT2yD-tXgdQ":"longer",     /* Sri Suktam */
  "0f1VW61r6ro":"shorter", "CjfOC116PUo":"longer",     /* Aruna Prashnam */
  "zufEizkaCnQ":"shorter", "Xvjh4UXbqOg":"longer"      /* Lalitha Sahasranama, meditative and melodic */
};
const lenNote = r => { const l = vlen(r), w = r.len || LEN_PAIR[r.yt]; return w ? (l ? l + ", the " + w + " one" : "the " + w + " one") : l; };
const rec = r => (r && r.yt) ? `<a class="rec-a" href="https://www.youtube.com/watch?v=${esc(r.yt)}${r.start?`&t=${+r.start}s`:""}" target="_blank" rel="noopener"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(r.yt)}/mqdefault.jpg" alt=""><span><b>${esc(r.title || r.t)}</b><span>${esc([r.by, lenNote(r)].filter(Boolean).join(" · "))}</span></span></a>` : "";
const listCard = x => `<a class="rec-a" href="https://www.youtube.com/playlist?list=${esc(x.list)}" target="_blank" rel="noopener"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(x.thumb || "")}/mqdefault.jpg" alt=""><span><b>${esc(x.t)}</b><span>${esc(x.by)}</span></span></a>`;
/* the full Navagraha Stotram, sung */
const NAVA_STOTRAM = {yt:"g6zHBogmPnA", t:"Navagraha Stotram — all nine verses, with lyrics", by:"Rajshri Soul", dur:"4 min"};
/* above a mantra that is chanted 108 times (32 only as the exception) */
const BEFORE = `<p class="before"><span class="label">Before chanting</span>Do Nadi Shodhana, Padma Sadhana or a short meditation before any mantra. Chant a mantra 108 times. Chanting it 32 times is an exception, only for when there is no time for 108.</p>`;
/* above homas, stotrams and recordings: no count */
const PREP = (label = "Before listening") => `<p class="before"><span class="label">${label}</span>Do Nadi Shodhana and Padma Sadhana, or sit for a short meditation.</p>`;
/* names in remedy text that link to their recording */
const LINKED = [["Vishnu Sahasranama","ATflA6WOy0I"],["Hanuman Chalisa","BLlTFapgvOo"],["Bajrang Baan","dXl2NdlmeIE"],["Sri Rudram","OQhyYdoKW1k"],["Aditya Hridayam","O00BFBR6hoM"],["Saundarya Lahari","xJ_CqmL9MY8"],["Ganapati Atharvashirsha","tWY32uVZLKI"],["Guru Puja","o_cMw8q_A70"],["Sri Suktam","FT2yD-tXgdQ"],["Durga Suktam","MN1o8b999mk"],["Tryambakam Yajamahe","zf5y_9SEs4c"],["Durga Saptashati","rURlsJmp2i4"],["Kaal Bhairav Ashtakam","9WqOMhEStTw&t=38s"],["Rama dhyana","uw_0qNi8QAY"],["Navagraha Stotram","#navagraha"],["Varaha Kavacham","H7FNxsTZ8OE"],["Gajendra Moksha","4yt_nVcZulY"],["Gita Dhyanam","vn763oVGWZI"],["Harivarasanam","xmmsDClWIEw"],["Mahalakshmi Ashtakam","CuLuqS2ad64"],["Ashtalakshmi Stotram","ET8aS4KBerg"],["Lalita Sahasranama","Xvjh4UXbqOg"],["Ugra Narasimha","DWyDQQbhHPo"],["Narasimha Kavacha","aai1k4SX_uk"],["Rudra Puja","lJPfKnPwB7k"],["Devi puja","tcV17ng_8BA"],["Mata Gauri","ICTYPWGhyUc"],["Mata Mahalakshmi","a12a6NkOIT8"],["durva grass","5KHTFz22ex4"],["the mantra for the bath","#mantras/bath"],["Shivananda Lahari","grMQQPl-W4k"]];
const ASANA = {
 "Trikonasana":{wiki:"Trikonasana", en:"Triangle pose", how:"Stand with the feet wide apart and turn the right foot out. Stretch the arms out at shoulder height, then bend sideways from the hips to the right — the right hand to the shin or the floor, the left arm up. Look up at the left hand. Hold for a few breaths, then repeat on the left."},
 "Parshvakonasana":{wiki:"Parsvakonasana", en:"Side angle pose", how:"From a wide stance, turn the right foot out and bend the right knee over the ankle. Rest the right forearm on the thigh, or the right hand on the floor, and stretch the left arm over the ear, in one line from the left heel to the fingertips. Hold, then repeat on the other side."},
 "Parighasana":{wiki:"Parighasana", en:"Gate pose", how:"Kneel, and stretch the right leg out to the side with the foot flat. Raise the left arm and bend sideways over the right leg, sliding the right hand down it. Keep the hips facing forward. Hold, then repeat on the other side."},
 "Tiryak Tadasana":{en:"Swaying palm tree", how:"Stand with the feet apart. Interlock the fingers and stretch the arms overhead, palms up. Breathing out, bend sideways to the right from the waist; breathing in, come back up. Repeat to the left."},
 "Kati Chakrasana":{en:"Standing waist rotation", how:"Stand with the feet apart and the arms at shoulder height. Breathing out, turn the waist to the right, the left hand to the right shoulder and the right arm around the back. Breathing in, come back to the centre, then repeat to the left."},
 "Bhujangasana":{wiki:"Bhujangasana", en:"Cobra pose", how:"Lie on the stomach with the hands under the shoulders and the legs together. Breathing in, lift the head and chest, keeping the elbows close to the body and the navel on the floor. Hold for a few breaths, and come down slowly as you breathe out."},
 "Sarvangasana":{wiki:"Sarvangasana", en:"Shoulder stand", how:"Lie on the back and raise the legs, then the hips, supporting the back with the hands, until the body rests on the shoulders, legs together and straight. Come down slowly. Avoid it with neck problems or high blood pressure."},
 "Setu Bandhasana":{wiki:"Setu Bandha Sarvangasana", en:"Bridge pose", how:"Lie on the back, knees bent, feet flat and hip-width apart, close to the hips. Breathing in, lift the hips and back; hold the ankles, or interlock the fingers under the back. Hold for a few breaths, and come down slowly."}
};
const linkify = s => { let h = esc(s); LINKED.forEach(([n, id]) => { const i = h.indexOf(n); if (i < 0) return;
  const a = id[0]==="#" ? `<a href="${id}">${n}</a>` : `<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${n}</a>`;
  h = h.slice(0, i) + a + h.slice(i + n.length); });
  Object.keys(ASANA).forEach(n => { h = h.replace(n, `<button type="button" class="asana" data-a="${n}" aria-haspopup="dialog">${n}</button>`); });
  return h; };
function asanaCard(btn){
  let c = $("#apop"); if (!c) { c = document.createElement("div"); c.id = "apop"; c.className = "apop"; c.setAttribute("role","dialog"); document.body.appendChild(c); }
  const n = btn.dataset.a, a = ASANA[n];
  c.innerHTML = `${a.wiki ? photo(a.wiki, n + " — " + a.en, 330) : ""}<div><p class="label">${esc(a.en)}</p><h4>${esc(n)}</h4><p>${esc(a.how)}</p><button type="button" class="dclose">Close</button></div>`;
  c.hidden = false; hydrate(c);
  const r = btn.getBoundingClientRect(), w = Math.min(340, innerWidth - 16);
  c.style.width = w + "px"; c.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
  const below = r.bottom + 8, h = c.offsetHeight; c.style.top = (below + h < innerHeight ? below : Math.max(8, r.top - h - 8)) + "px";
  $(".dclose", c).onclick = () => { c.hidden = true; btn.focus(); }; $(".dclose", c).focus();
}
document.addEventListener("click", e => { const b = e.target.closest(".asana"); const c = $("#apop");
  if (b) { asanaCard(b); return; } if (c && !c.hidden && !c.contains(e.target)) c.hidden = true; });
document.addEventListener("keydown", e => { const c = $("#apop"); if (e.key === "Escape" && c) c.hidden = true; });
window.addEventListener("scroll", () => { const c = $("#apop"); if (c) c.hidden = true; }, {passive:true});
const lord = id => { const g = G[id]; return g ? `<a class="lord" href="#graha/${g.id}"><span class="glyph" style="--h:${g.hue}">${g.gl}</span> ${esc(g.n)}</a>` : ""; };
const verse = (iast, meaning, hue, label) => `<blockquote class="verse"${hue?` style="--h:${hue}"`:""}>${label?`<p class="label">${label}</p>`:""}<p class="sk">${esc(iast)}</p>${meaning?`<p class="mean">${esc(meaning)}</p>`:""}</blockquote>`;
const sec = (title, intro, body, id) => `<section class="sec"${id?` id="${id}"`:""}><header><h2>${title}</h2>${intro?`<p>${intro}</p>`:""}</header><div class="body">${body}</div></section>`;
const pagehead = (label, title, lede) => `<header class="ph"><p class="label">${label}</p><h1>${title}</h1>${lede?`<p class="lede">${lede}</p>`:""}</header>`;
const signSelect = (id, val, label) => `<label><span class="label">${label}</span><select id="${id}"><option value="">Choose a rashi</option>${SIGNS.map((s,i)=>`<option value="${i}" ${String(val)===String(i)?"selected":""}>${s} — ${SIGNS_HI[i]}</option>`).join("")}</select></label>`;
const ord = n => n + (n%10===1 && n!==11 ? "st" : n%10===2 && n!==12 ? "nd" : n%10===3 && n!==13 ? "rd" : "th");
function setTitle(t){ document.title = t ? `${t} — Jyotish Remedies` : "Jyotish Remedies"; }
/* how many times: 108 a day; for the Badhaka, build up to 10 malas */
const COUNT_DAILY = "Chant it 108 times every day.";
const COUNT_BADHAKA = "Start with 108 times a day and slowly build up to 10 malas — 1080 times — every day, especially for health-related issues. Chanting mentally is more powerful.";
const ganeshaAnswer = (idx, why, hue, count = COUNT_DAILY) => { const nm = GANESHA12[idx];
  return `<div class="answer" style="--h:${hue||"var(--accent)"}"><p class="label">${esc(why)}</p><p class="mantra">${esc(plain(nm[2]))}</p><p class="dev">${esc(window.DEVA ? window.DEVA.toDeva(nm[2]) : "")}</p><p class="muted">${nm[0]}, ${nm[1]}</p><p>${count}</p></div>`; };

/* ---------------- mandala ---------------- */
function mandala(size=360, mini=false){
  const cell = size/3, today = WEEK[new Date().getDay()];
  let s = `<svg class="mandala" viewBox="0 0 ${size} ${size}" role="img" aria-label="Navagraha mandala">`;
  s += `<rect x=".5" y=".5" width="${size-1}" height="${size-1}" fill="none" stroke="var(--rule-strong)"/>`;
  for (let i=1;i<3;i++) s += `<line x1="${cell*i}" y1="0" x2="${cell*i}" y2="${size}" stroke="var(--rule)"/><line x1="0" y1="${cell*i}" x2="${size}" y2="${cell*i}" stroke="var(--rule)"/>`;
  const dirs = [["NW","N","NE"],["W","","E"],["SW","S","SE"]];
  MANDALA.forEach((row, r) => row.forEach((id, c) => {
    const g = G[id], cx = c*cell + cell/2, cy = r*cell + cell/2, on = id===today;
    if (mini){ s += `<circle cx="${cx}" cy="${cy}" r="${cell*0.26}" fill="${g.hue}"/>`; return; }
    s += `<a href="#graha/${id}" class="cell" aria-label="${g.n}"><title>${g.n} — ${g.en}</title><rect x="${c*cell}" y="${r*cell}" width="${cell}" height="${cell}" fill="transparent"/>`;
    s += `<circle cx="${cx}" cy="${cy-8}" r="${cell*0.27}" fill="${g.hue}" fill-opacity="${on?0.16:0}" stroke="${g.hue}" stroke-width="${on?1.6:1}"/>`;
    s += `<text x="${cx}" y="${cy-8}" dy=".35em" text-anchor="middle" font-size="${cell*0.27}" fill="${g.hue}" class="g">${g.gl}</text>`;
    s += `<text x="${cx}" y="${cy+cell*0.36}" text-anchor="middle" class="n">${first(g.n)}</text>`;
    if (dirs[r][c]) s += `<text x="${c*cell+8}" y="${r*cell+15}" class="d">${dirs[r][c]}</text>`;
    s += `</a>`;
  }));
  return s + `</svg>`;
}

/* ================================================= VIEWS */
const V = {};
const NAV = [["navagraha","Grahas"],["rashis","Rashis"],["nakshatras","Nakshatras"],null,["badhaka","Badhaka"],["maraka","Maraka"],["sadesati","Sade Sati"],["rahukaal","Rahu Kaal"],["special","Special"],["mantras","Mantras"],["vaastu","Vaastu"],["ishta","Ishta Devata"],["shaligram","Shaligram"],["jukebox","Jukebox"]];
const CONTENTS = [
 ["navagraha","The Navagrahas","Living a life as per the nine grahas — the Navagraha Stotram, Navagraha Suktam, Navagraha Homa, Surya Namaskar and meditation, with a page for each graha."],
 ["rashis","Rashis","The twelve signs — element, quality, lord and tree."],
 ["nakshatras","Nakshatras","The twenty-seven nakshatras — the Moon's field. Lord, deity, tree and the Ghanapati recitation of each."],
 ["badhaka","Badhaka","The obstructing graha, and the Ganesha name that removes its obstacles."],
 ["maraka","Maraka","The lords of the 2nd and 7th, and Tryambakam on the day of the strongest."],
 ["sadesati","Sade Sati","Shani's seven and a half years — Hanuman Chalisa, Rudra Puja, the figure of eight."],
 ["rahukaal","Rahu Kaal","What happens in Rahu's daily window, and the remedy — his Navagraha Stotram shloka."],
 ["special","Special remedies","Shani through the 8th, Marana Karaka Sthana, Neecha Bhanga, Lupta graha, Gandanta, Sarpa dosha, sleep and anxiety, and Papa dosha."],
 ["mantras","Mantras","Prasiddha mantras for the 6th, 8th and 12th houses, and the mantras for the day, from waking to sleep."],
 ["vaastu","Vaastu remedies and Kaal Chakra prayers","The eight directions — their Dikpalas, the graha of each direction in Vaastu and in the Kaal Chakra, the Vedic chant for each Dikpala, and the Varaha Kavacham for all directions, above and below."],
 ["jukebox","Jukebox","Every stotram and devotional song on the site in one place — choose by graha, or let it pick one for you."],
 ["ishta","Ishta Devata","The deity you first run to in trouble — how it is decided, and the devata for each graha or combination, with its stotram."],
 ["shaligram","Shaligram Puja","Worshipping Vishnu as the Shaligram at home, step by step — beginning with the Bhagavan Manasa Puja, with sources."]];

V.home = () => {
  setTitle("");
  const t = G[WEEK[new Date().getDay()]];
  return `<section class="hero">
    <div><p class="label">Graha · Devata · Upaya</p><h1>Jyotish <em>Remedies</em></h1>
      <p class="lede">The nine grahas are nine energies. When an energy flows well it becomes a strength; when it is distorted it becomes a difficulty. This is a guide to bringing each one back into balance — through behaviour, seva, mantra, worship, pilgrimage, food and meditation.</p>
      <p class="hero-links"><a href="#navagraha">Begin with the Navagrahas</a><a href="#badhaka">Find your Badhaka remedy</a></p></div>
    <figure>${mandala(360)}<figcaption class="label">The Navagraha mandala · today's graha is marked</figcaption></figure>
  </section>
  <section class="today" style="--h:${t.hue}"><header><p class="label">Today, ${t.day}</p><h2><a href="#graha/${t.id}">${esc(t.n)}</a></h2><p class="muted" style="margin:var(--s2) 0 0">${esc(t.title)}</p></header>
    <div>${BEFORE}${verse(t.stotra, t.meaning, t.hue, "Navagraha Stotram · Veda Vyasa")}</div></section>
  <section class="contents" aria-label="Contents"><p class="label" style="margin-bottom:var(--s4)">Contents</p><ol>${CONTENTS.map(([k,h,p]) => `<li><a href="#${k}">${h}</a><p>${p}</p></li>`).join("")}</ol></section>`;
};

V.grahas = () => V.navagraha();

/* ---------------- Navagraha: all nine together ---------------- */
V.navagraha = () => { setTitle("The Navagrahas");
  const r = rec;
  const [allSeven, hariOm] = ALL_CHAKRA_MED, sahasrara = CHAKRA_MED.Sahasrara[0];
  return pagehead("Navagraha","The Navagrahas","Living a life as per the nine grahas. Choose a graha for its own page, or use the practices below, which serve all nine together.") +
  `<nav class="gpick" aria-label="The nine grahas">${GRAHAS.map(g => `<a href="#graha/${g.id}" style="--h:${g.hue}"><span class="glyph">${g.gl}</span>${esc(first(g.n))}</a>`).join("")}</nav>` +
  `<header class="parthead"><p class="label">For all nine grahas</p><h2>These bring balance to all nine grahas</h2><ol class="partlist"><li><a href="#navagraha/stotram">Navagraha Stotram</a></li><li><a href="#navagraha/suktam">Navagraha Suktam</a></li><li><a href="#navagraha/surya-namaskar">Surya Namaskar</a></li><li><a href="#navagraha/homa">Navagraha Homa</a></li></ol></header>` +
  sec("Navagraha Stotram", "Vyasa's nine verses, and the first practice for all nine grahas. Recite all nine every day, or the verse of a graha on its day.", BEFORE + `<div class="recs" style="margin-bottom:var(--s6)">${rec(NAVA_STOTRAM)}</div>` + GRAHAS.map(g => verse(g.stotra, g.meaning, g.hue, `<a href="#graha/${g.id}">${esc(g.n)}</a>`)).join(""), "stotram") +
  sec("Navagraha Suktam", "The Vedic chant for all nine grahas together.", PREP() + `<div class="recs">${HYMNS_ALL.map(r).join("")}</div>`, "suktam") +
  sec("Surya Namaskar", "", `<p>Do it every day. It is a remedy for the seven grahas from the Sun to Saturn.</p><div class="recs">${r(SURYA_NAMASKAR)}</div>`, "surya-namaskar") +
  sec("Navagraha Homa", "", `<p class="callout">Navagraha Homa is suggested for every graha. It is the one homa that pacifies all nine together.</p><p style="margin-top:var(--s4)">Do Nadi Shodhana and Padma Sadhana first, and then simply sit through the homa.</p><div class="recs" style="margin-top:var(--s5)">${HOMA_ALL.map(r).join("")}</div>`, "homa") +
  sec("Meditation", "Guided meditations by Gurudev. The first three go through all the chakras, so they reach all nine grahas; the length of each is beside its name. The meditation for each graha's own chakra is on that graha's page.", `<ul class="list-rules">
     <li><h3>All seven chakras <span class="dur">${vlen(allSeven)}</span></h3><div class="recs">${r(allSeven)}</div></li>
     <li><h3>Sahasrara <span class="dur">${vlen(sahasrara)}</span></h3><p>The crown chakra.</p><div class="recs">${r(sahasrara)}</div></li>
     <li><h3>Hari Om meditation <span class="dur">${vlen(hariOm)}</span></h3><div class="recs">${r(hariOm)}</div></li>
     <li><h3>Navaratri meditations</h3><p>A series of meditations with Gurudev on Devi Maa — Amba, Maha Lakshmi, Maha Kali, Tripura Sundari, Jaya Durga.</p><div class="recs">${seriesCard(SERIES.navaratri)}</div></li></ul>`, "meditation") +
  sec("Wisdom", "Knowledge to listen to.", `<div class="recs wisdom">${seriesCard(SERIES.saptamatrika)}</div><p class="muted" style="margin-top:var(--s3);max-width:var(--measure)">Gurudev on the seven Divine Mothers of the Durga Saptashati — Brahmani, Vaishnavi, Maheshvari, Indrani, Kaumari, Varahi and Chamundi.</p>`, "wisdom") +
  sec("Other homas", "Homas for particular needs, recorded at the VDS / Art of Living Bangalore Ashram by Vaidic Dharma Sansthan. The homas for each graha are on its own page.", `<ul class="list-rules">${HOMA_OTHER.map(([x, why]) => `<li><p>${esc(why)}</p><div class="recs">${r(x)}</div></li>`).join("")}</ul>`, "other-homas");
};

/* how each graha is represented — from the dhyana shlokas, as on the first version of the site */
const GICO = {
 surya:"Two-armed, holding lotuses and showing abhaya, the colour of the japa (hibiscus) flower, in vermilion garments and garlands, every limb blazing with ruby ornaments — the treasure-house of light, illuminator of the three worlds, embodiment of the three gods. He rides a chariot of seven horses driven by Aruna.",
 chandra:"White, in white garments and white garlands, two-armed, holding a mace and showing the boon-giving gesture. He rides a chariot drawn by ten white horses, or an antelope.",
 mangala:"In red garlands and red garments; four-armed, holding the shakti (spear), trident and mace, and granting boons. He rides a ram. The debt-destroying dhyana adds: born of the sweat of Shiva, the colour of the hibiscus, lord of Avantika (Ujjain), holding lotus, club, trident and spear.",
 budha:"In yellow garlands and garments, with the lustre of the karnikara flower; holding sword, shield and mace, seated on a lion, granting boons. Vyasa describes him as dark as the priyangu bud, of matchless beauty, gentle and of gentle qualities.",
 guru:"The preceptor of the gods, golden-hued, in yellow garments, four-armed — holding a staff (danda), rosary and water-pot (kamandalu), and granting boons.",
 shukra:"White, in white garments, crowned, four-armed; the serene preceptor of the daityas, holding a rosary and water-pot and granting boons. Vyasa describes him as white as snow, jasmine and lotus fibre, the expounder of all the shastras.",
 shani:"With the lustre of the blue sapphire (indranila), holding a trident, bow and arrows, granting boons, seated on his vehicle, the vulture or the crow — the son of the Sun. Vyasa describes him as dark as collyrium, elder brother of Yama, born of Chhaya and Martanda.",
 rahu:"Fierce-faced, holding sword, shield and trident, granting boons, seated on a blue lion-throne. Vyasa describes him as half-bodied, of great valour, born of Simhika.",
 ketu:"Smoke-coloured, two-armed, holding a mace, with a contorted face, ever seated on a vulture, yet the giver of all boons. Vyasa describes him as red as the palasha flower, the head of the stars and planets, fierce."
};
/* a photograph of the related worship above each group of remedies (?nobanners turns them off) */
const BANNERS = !/[?&]nobanners\b/.test(location.search);
const bannerFor = (k, g) => ({lifestyle:["rahu","ketu"].includes(g.id) ? "Dhyana in Hinduism" : "Surya Namaskar", increase:"Navaratna", reduce:"Dāna", auspicious:WIKI[g.adhi], tirtha:WIKI[g.jl], tapas:"Upavasa"})[k];
/* the wisdom related to each graha — Gurudev's knowledge series; links to come */
const AOL = "https://www.artofliving.app/", MTV = "https://aolvideos.multitvsolution.com/multitv/source/";
const SERIES = {
 murugan:{t:"Murugan Rahasya — Your Three Powers", url:AOL+"home/part-1---understanding-desire--your-three-powers/104263", img:MTV+"jpg/717_68a6f0b1ed7b9_854x480.jpg"},
 patanjali:{t:"Patanjali Yoga Sutras", url:AOL+"home/chapter-1--episode-01--samadhi-pada/100446", img:MTV+"jpg/717_67d008bf49b89_854x480.jpg"},
 shiva:{t:"Shiva Sutras", url:AOL+"aol/shiv-sutras-part-1-/115907", img:MTV+"png/717_6a1fbafc58a8a_854x480.png"},
 gita:{t:"Bhagavad Gita", url:AOL+"aol/Chapter-1-%7C-Episode-1-%7C-Bhagavad-Gita--/100001", img:MTV+"jpg/717_6aa3ab7ac3965_854x480.jpg"},
 ashtavakra:{t:"Ashtavakra Gita", url:AOL+"home/introduction-of-ashtavakra-gita/100302", img:MTV+"jpg/717_6822f6ce586d2_854x480.jpg"},
 isha:{t:"Ishavasya Upanishad", url:AOL+"home/1-the-password-to-divinity--ishavasya-upanishad/101378", img:MTV+"jpg/717_6842a18733660_854x480.jpg"},
 vasishtha:{t:"Yoga Vasishtha", by:"Sessions by Nakul Dhawan", url:AOL+"home/yoga-vasistha-session-01/101292", img:MTV+"jpg/717_6836ba9f25bf3_854x480.jpg"},
 kena:{t:"Kena Upanishad", url:AOL+"home/introduction--kena-upanishad/100122", img:MTV+"jpg/717_68429fc129d38_854x480.jpg"},
 narada:{t:"Narada Bhakti Sutras", url:AOL+"home/chapter-1--the-love-that-does-not-die--narad-bhakti-sutra/100430", img:MTV+"jpg/717_67d2d7861165d_854x480.jpg"},
 ganesha:{t:"Secrets of Ganesha — Ganesh Atharvashirsha ka Rahasya (in Hindi)", url:AOL+"home/%E0%A4%AD%E0%A4%BE%E0%A4%97-%E0%A5%A6%E0%A5%A7-%E0%A4%97%E0%A4%A3%E0%A5%87%E0%A4%B6-%E0%A4%85%E0%A4%A5%E0%A4%B0%E0%A5%8D%E0%A4%B5%E0%A4%B6%E0%A5%80%E0%A4%B0%E0%A5%8D%E0%A4%B7-%E0%A4%95%E0%A4%BE-%E0%A4%B0%E0%A4%B9%E0%A4%B8%E0%A5%8D%E0%A4%AF/103974", img:MTV+"jpg/717_6842a31109708_854x480.jpg"},
 durga:{t:"Durga Saptashati — its deeper meaning (in Hindi)", by:"Triloknath Tripathi · YouTube, 8 talks", url:"https://www.youtube.com/playlist?list=PLP2lZEVA8mWU", img:"https://i.ytimg.com/vi/PRnAPqtukH4/mqdefault.jpg"},
 katha:{t:"Katopanishad — At the Door of Death", url:AOL+"home/1-at-the-door-of-death--katopanishad/102833", img:MTV+"jpg/717_68429ec0c4c15_854x480.jpg"},
 striparva:{t:"Stri Parva of the Mahabharata", by:"The eleventh book of the Mahabharata · Wikipedia", url:"https://en.wikipedia.org/wiki/Stri_Parva", img:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Dhrutarastra_Lamenl.jpg/330px-Dhrutarastra_Lamenl.jpg"},
 saptamatrika:{t:"Saptamatrika — the seven Divine Mothers", url:AOL+"wisdom/saptamatrka---%E0%A4%B8%E0%A4%AA%E0%A5%8D%E0%A4%A4%E0%A4%AE%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%BF%E0%A4%95%E0%A4%BE/113286", img:MTV+"jpg/717_66546ebf10352_854x480.jpg"},
 navaratri:{t:"Navaratri Meditations Series with Gurudev", url:AOL+"aol/day-5---jaya-durga/113949", img:MTV+"jpg/717_66feb86b75d05_854x480.jpg"}
};
const WISDOM = {
 surya:["ashtavakra","shiva","vasishtha","isha"],
 chandra:["patanjali","gita"],
 mangala:["murugan","gita"],
 budha:["gita"],
 guru:["patanjali","ashtavakra","isha","kena"],
 shukra:["narada"],
 shani:["katha","patanjali"],
 rahu:["patanjali","shiva","durga"],
 ketu:["katha","ganesha","striparva"]
};
const series = k => seriesCard(SERIES[k]);
const seriesCard = s => { return s.url
  ? `<a class="rec-a" href="${esc(s.url)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(s.img)}" alt=""><span><b>${esc(s.t)}</b><span>${esc(s.by || "Gurudev Sri Sri Ravi Shankar · Art of Living app")}</span></span></a>`
  : `<div class="rec-a nolink"><span class="rec-ph" aria-hidden="true"></span><span><b>${esc(s.t)}</b><span>${esc(s.by || "")}</span></span></div>`; };
/* how to fast — from the principles, shown under Tapas on every graha */
const FAST_FOR = {surya:"Sun and Jupiter", guru:"Sun and Jupiter", shukra:"Venus"};
const fastNote = id => `<details class="fast"><summary>How to fast</summary><dl>${FASTING.filter(([k]) => !["Sun and Jupiter","Venus"].includes(k) || FAST_FOR[id]===k).map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></details>`;
V.graha = id => {
  const g = G[id]; if (!g) return V.grahas();
  setTitle(g.n);
  const i = GRAHAS.indexOf(g), prev = GRAHAS[(i+8)%9], next = GRAHAS[(i+1)%9];
  const R = REMEDIES[g.id] || {}, P = PROFILE[g.id], H = HYMNS[g.id];
  const seven = !["rahu","ketu"].includes(g.id);
  const sn = seven ? ["Do Surya Namaskar every day:", SURYA_NAMASKAR] : [];
  const ch = CHAKRA[g.id];
  const med = (ch ? [`Meditate on the ${ch} chakra:`].concat(CHAKRA_MED[ch] || []) : [])
    .concat(["shukra","rahu"].includes(g.id) ? ["Meditate on Devi Maa with the Navaratri meditations:", SERIES.navaratri] : []);
  const item = x => typeof x === "string" ? `<li>${linkify(x)}</li>` : x.html ? `<li>${x.html}</li>` : `<li class="rec">${x.url ? seriesCard(x) : rec(x)}</li>`;
  const ledger = GROUPS.map(([k,t,sub]) => {
    const L = (k==="lifestyle" ? sn.concat(dailyHabits(g.id)) : []).concat(R[k] || []).concat(k==="lifestyle" ? med : []);
    const ban = BANNERS && bannerFor(k, g);
    return L.length ? `<div class="${k==="special"?"warn":""}${ban?" hasban":""}" id="${k}">${ban ? `<div class="gban">${photo(ban, t, 960)}</div>` : ""}<dt><h3>${t}</h3>${ban ? "" : `<p>${sub}</p>`}</dt><dd>${ban ? `<p class="bsub">${sub}</p>` : ""}${k==="auspicious"?BEFORE:""}<ul>${L.map(item).join("")}</ul>${k==="tapas"?fastNote(g.id):""}</dd></div>` : "";
  }).join("");
  const at = k => k==="Exalted · debilitated" ? (at("Exalted") ? `${at("Exalted")} · ${at("Debilitated")}` : "") : (g.attr.find(a=>a[0]===k)||[])[1];
  const TONE = {x:"Extreme", l:"Low", o:"Optimal", b:"Best", e:"Excess"};
  const scale = P.scale ? `<ol class="scale" style="--n:${P.scale.length}">${P.scale.map(([t,x])=>`<li class="t-${t}"><p class="label">${TONE[t]}</p><p>${x.split(" · ").map(esc).join("<br>")}</p></li>`).join("")}</ol>` : "";
  const ladder = `<ol class="ladder">${P.ladder.map((s,j)=>`<li style="--p:${Math.round(j/(P.ladder.length-1)*100)}%">${esc(s)}</li>`).join("")}</ol>`;
  const hy = L => `<div class="recs">${L.map(x => x.list ? listCard(x) : rec(x)).join("")}</div>`;
  const hg = (n, t, body, note) => `<div class="hgroup"><header><span class="num">${n}</span><h3>${t}</h3>${note?`<p>${note}</p>`:""}</header>${body}</div>`;
  /* the groups present on this graha, numbered in order */
  const hymns = [
    ["Vedic chanting", hy(H.vedic)],
    ["Associated homa", (() => { const L = H.homa.map(h => h === "Navagraha Homa" ? HOMA_ALL[0] : h), txt = L.filter(h => typeof h === "string"), recs = L.filter(h => typeof h !== "string");
      return hy(recs) + (txt.length ? `<ul class="homa">${txt.map(h=>`<li>${esc(h)}</li>`).join("")}</ul>` : ""); })(), "Recordings of each homa at the VDS / Art of Living Bangalore Ashram, by Vaidic Dharma Sansthan."],
    H.puja && ["Associated puja", hy(H.puja), "Pujas at the VDS / Art of Living Bangalore Ashram, by Vaidic Dharma Sansthan."],
    ["Stotrams", hy(H.stotra), "Meditative or melodic."],
    H.devi && ["Fierce forms of Devi", hy(H.devi), "From the same list as Mars — Mars' Mahavidya is Bagalamukhi."],
    H.bhajan.length && ["Bhajans", hy(H.bhajan)]
  ].filter(Boolean).map(([t, body, note], i) => hg(i + 1, t, body, note)).join("");
  const facts = [["Day",g.day],["Element",at("Element")],["Grain",at("Grain")],["Cloth",at("Cloth")],["Direction",at("Direction")],["Chakra",CHAKRA[g.id]],["Sacred tree",g.samidh],["Jyotirlinga",g.jl]].filter(f=>f[1]);
  const deity = (name, role) => `<button type="button" class="dbtn" data-name="${esc(name)}" data-role="${role}" aria-expanded="false" aria-controls="dpanel">${photo(WIKI[name], name, 330)}<span class="label">${role}</span><span class="name">${esc(name)}</span></button>`;
  return `<nav class="gpager" aria-label="Grahas"><a href="#graha/${prev.id}">← ${esc(first(prev.n))}</a><span class="dots">${GRAHAS.map(x=>`<a href="#graha/${x.id}" title="${esc(x.n)}" ${x.id===id?'aria-current="page"':""}>${x.gl}</a>`).join("")}</span><a href="#graha/${next.id}">${esc(first(next.n))} →</a></nav>
  <header class="ghead" style="--h:${g.hue}">
    <div>${photo(g.wiki, g.n, 600)}</div>
    <div><p class="label">Navagraha · ${g.en}</p>
      <h1><span><span class="glyph">${g.gl}</span> ${esc(g.n)}</span><span class="dev">${g.dev}</span></h1>
      <p class="t">${esc(g.title)}</p>
      ${GICO[g.id] ? `<p class="gico"><span class="label">Iconography</span>${esc(GICO[g.id])}</p>` : ""}
      <p class="divine"><span class="label">Divine quality</span><b>${P.divine[0]}</b> <i>${esc(P.divine[1])}</i></p>
      <dl class="facts">${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
  </header>
  ${sec("The energy", `How ${esc(first(g.n))} shows itself in a life, from its poorest to its best expression.`, `<div class="energy"><div class="ok"><p class="label">In balance</p><p>${esc(g.good)}</p></div><div class="ko"><p class="label">Out of balance</p><p>${esc(g.bad)}</p></div></div>
    ${P.scale ? `<h3 class="sub">The scale of its energy<small>Green is the best expression of the energy; red is the poorest — too little on the left, too much on the right.</small></h3>${scale}
    <div class="climb"><div><p class="label">Moving up the scale</p>${ladder}</div></div>`
    : `<h3 class="sub">The pyramid of its energy<small>${esc(first(g.n))} is not tied to a chakra, so its energy is a climb rather than a scale: from the base, in red, to the peak, in green.</small></h3>
    <ol class="pyramid" style="--n:${P.ladder.length}">${P.ladder.slice().reverse().map((s, j, a) => `<li style="--w:${Math.round(34 + 66 * j / (a.length - 1))}%;--p:${Math.round((a.length - 1 - j) / (a.length - 1) * 100)}%"><span>${esc(s)}</span></li>`).join("")}</ol>`}`, "energy")}
  ${sec("Deities", "The divine forms through which this energy is approached in worship. Choose one to read about it.", `<div class="deities">${deity(g.adhi,"Adhi devata")}${deity(g.praty,"Pratyadhi devata")}${deity(g.mv,"Mahavidya")}${deity(g.av,"Vishnu avatar")}${deity(g.jl,"Jyotirlinga")}</div><div id="dpanel" class="dpanel" hidden></div>`, "deities")}
  ${sec("Tree", "", `<div class="tree">${photo(g.treeWiki, g.samidh, 500)}<div><p class="label">Sacred tree, used in its homa</p><p class="big">${esc(g.samidh)}</p>${g.tree!=="—"?`<p class="label">Kind of tree</p><p class="big">${esc(g.tree)}</p>`:""}</div></div>`)}
  ${sec("Navagraha Stotram", "Vyasa's verse for this graha. Recite it daily, or 108 times on its day.", BEFORE + verse(g.stotra, g.meaning, g.hue) + `<p class="label" style="margin:var(--s5) 0 var(--s3)">All nine verses, sung</p><div class="recs">${rec(NAVA_STOTRAM)}</div>`)}
  ${sec("Remedies", "Choose what fits your life, and always add something that increases auspiciousness.", `<dl class="ledger">${ledger}</dl>${g.id==="ketu"?ketuGanesha():""}`, "remedies")}
  ${WISDOM[g.id] ? sec("Wisdom", `The knowledge related to ${esc(first(g.n))} — knowledge series to listen to.`, `<div class="recs wisdom">${WISDOM[g.id].map(series).join("")}</div>`, "wisdom") : ""}
  ${sec("Chanting, homa and music", "Recordings to listen to with attention, or to learn from.", PREP("Before listening, or before attending a homa") + hymns, "hymns")}
  ${sec("Qualities", "The things of the graha — keep or consume them to strengthen it; donate them to ease the karma it brings.", `<div class="qgroups">${QGROUPS.map(([h,ks])=>{ const rows = ks.map(k=>[k,at(k)]).filter(r=>r[1]); return rows.length ? `<div><p class="label">${h}</p><dl>${rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>` : ""; }).join("")}</div>`)}`;
};
/* deity detail */
const RECBYID = {}; Object.values(HYMNS).forEach(h => ["vedic","stotra","devi","bhajan","homa","puja"].forEach(k => (h[k]||[]).forEach(x => { if (typeof x === "object") RECBYID[x.yt || x.list] = x; }))); HYMNS_ALL.forEach(x => RECBYID[x.yt] = x);
const recOrList = x => x.list ? listCard(x) : rec(x);
function deityPanel(name, role, hue){
  const isJL = role === "Jyotirlinga", d = isJL ? DEITY.shiva : DEITY[DEITY_KEY[name]];
  if (!d) return "";
  const recs = (isJL ? [] : (d.rec || [])).map(id => RECBYID[id]).filter(Boolean);
  const isStuti = ([l]) => /stuti|stotra|jayadeva/i.test(l), japa = d.mant.filter(x => !isStuti(x)), stuti = d.mant.filter(isStuti);
  return `<div class="dp-fig">${photo(WIKI[name], name, 500)}</div><div class="dp-body">
    <p class="label">${role}</p><h3>${esc(name)}</h3>
    ${isJL ? `<p>${esc(JYOTIRLINGA[name] || "")}</p>` : ""}
    ${!isJL && d.ico ? `<p class="label">Iconography</p><p>${esc(plain(d.ico))}</p>` : ""}
    ${!isJL && d.st ? `<p class="label">Story</p><p>${esc(plain(d.st))}</p>` : ""}
    ${d.dhy ? verse(d.dhy, "", hue, isJL ? "Dhyana shloka of Shiva" : "Dhyana shloka") : ""}
    ${!isJL && japa.length ? `<p class="label">Mantras</p>${role === "Mahavidya" ? `<p class="caution">Practise the mantras of the Mahavidyas with caution, and only under the guidance of a teacher.</p>` : ""}${BEFORE}${japa.map(([l,m]) => verse(m, "", hue, esc(plain(l)))).join("")}` : ""}
    ${!isJL && stuti.length ? `<p class="label">Stuti</p>${stuti.map(([l,m]) => verse(m, "", hue, esc(plain(l)))).join("")}` : ""}
    ${recs.length ? `<p class="label">Recordings</p><div class="recs">${recs.map(recOrList).join("")}</div>` : ""}
    <p><button type="button" class="dclose">Close</button></p></div>`;
}
function bindDeities(hue){
  const pan = $("#dpanel"); if (!pan) return;
  $$(".dbtn").forEach(b => b.onclick = () => {
    const open = b.getAttribute("aria-expanded") === "true";
    $$(".dbtn").forEach(x => x.setAttribute("aria-expanded","false"));
    if (open) { pan.hidden = true; return; }
    b.setAttribute("aria-expanded","true");
    pan.innerHTML = deityPanel(b.dataset.name, b.dataset.role, hue); pan.hidden = false; hydrate(pan);
    $(".dclose", pan).onclick = () => { pan.hidden = true; b.setAttribute("aria-expanded","false"); b.focus(); };
    pan.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"nearest"});
  });
}
function ketuGanesha(){
  return `<div class="note"><h3 style="margin-bottom:var(--s2)">The Ganesha mantra for Ketu</h3>${BEFORE}<p class="muted">For a stronger remedy for Ketu, chant the Ganesha name whose number matches the rashi Ketu is in.</p>
   <div class="form">${signSelect("kg-sign", store.get("ketu",""), "Ketu is in")}</div><div id="kgres"></div>
   <div class="table" style="margin-top:var(--s5)"><table><thead><tr><th>Rashi</th><th>Ganesha name</th><th>Mantra</th></tr></thead><tbody>${SIGNS.map((s,i)=>`<tr><td>${i+1}. ${s}</td><td>${GANESHA12[i][0]}</td><td>${esc(plain(GANESHA12[i][2]))}</td></tr>`).join("")}</tbody></table></div></div>`;
}
function renderKetu(){ const s = $("#kg-sign"), o = $("#kgres"); if (!s || !o) return; store.set("ketu", s.value); o.innerHTML = s.value===""?"":ganeshaAnswer(+s.value, `Ketu in ${SIGNS[+s.value]}, rashi ${+s.value+1}`, G.ketu.hue); }

/* ---------------- Rashis ---------------- */
/* the river of each rashi: when Jupiter enters the sign, its river is the place to worship the ancestors and the twelve Adityas */
const RIVER = ["Ganga","Narmada (Reva)","Saraswati","Yamuna","Godavari","Krishna","Kaveri","Bhima","Brahmaputra (Pushkara Vahini)","Tungabhadra","Sindhu","Pranita"];
V.rashis = () => { setTitle("Rashis");
  return pagehead("Rashi","The twelve rashis","Rashis are the environment — the Sun's field. To remedy the environment of a life area, go to the Sun; planting or caring for the sign's tree is a remedy too.") +
  `<p class="callout" style="margin-bottom:var(--s6)">Each rashi has its river. When Jupiter moves into a sign, that sign's river becomes the place for worship of the ancestors and the twelve Adityas.</p>
  <div class="table"><table class="cards"><thead><tr><th></th><th>Rashi</th><th>Lord</th><th>Element</th><th>Quality</th><th>Humour</th><th>Body</th><th>Tree</th><th>River</th></tr></thead><tbody>
  ${SIGNS.map((s,i)=>{ const r = RASHIS[i]; return `<tr><td class="num">${i+1}</td><td><b>${s}</b><span class="dev">${SIGNS_DEV[i]}</span><br><span class="muted small">${SIGNS_HI[i]}</span></td><td data-l="Lord">${SIGN_LORDS[i].map(lord).join("<br>")}</td><td data-l="Element">${r.el}</td><td data-l="Quality">${r.q}</td><td data-l="Humour">${r.hum}</td><td data-l="Body">${r.body}</td><td data-l="Tree">${esc(r.tree)}</td><td data-l="River">${esc(RIVER[i])}</td></tr>`; }).join("")}
  </tbody></table></div>`; };

/* ---------------- Nakshatras ---------------- */
/* the Shiva Panchakshara Nakshatramala Stotram — 27 verses, one for each nakshatra */
const NAKMALA = [{yt:"omEAUFpeExY", t:"Shiva Panchakshara Nakshatramala Stotram — lyrics on screen", by:"Sringeri Sharada Peetham"},
  {yt:"9DElpxh2TJk", t:"Shiva Panchakshara Nakshatramala Stotram"}];
const NAKMALA_TEXT = "https://sanskritdocuments.org/doc_shiva/shiva5nakshatra.html";
const PUJA_PDF = "downloads/dainik-shaligram-puja.pdf";
/* the 27 verses and the closing verse, in IAST, with their meaning (one verse for each nakshatra, Ashwini to Revati) */
const NAKMALA_VERSES = [["śrīmadātmane guṇaikasindhave namaḥ śivāya dhāmaleśadhūtakokabandhave namaḥ śivāya | nāmaśeṣitānamadbhavāndhave namaḥ śivāya pāmaretarapradhānabandhave namaḥ śivāya ||","To the glorious Self, the one ocean of virtues; to Him whose mere ray of light outshines the sun; to Him who leaves of the dark well of worldly life nothing but a name for those who bow; to the dearest kinsman of the noble — namaḥ śivāya."],["kālabhītaviprabālapāla te namaḥ śivāya śūlabhinnaduṣṭadakṣaphāla te namaḥ śivāya | mūlakāraṇāya kālakāla te namaḥ śivāya pālayādhunā dayālavāla te namaḥ śivāya ||","Protector of the brahmin boy (Mārkaṇḍeya) who feared Death; You who struck down wicked Dakṣa with the trident; root cause of all, Death of Death; protect me now, O basin of compassion — namaḥ śivāya."],["iṣṭavastumukhyadānahetave namaḥ śivāya duṣṭadaityavaṃśadhūmaketave namaḥ śivāya | sṛṣṭirakṣaṇāya dharmasetave namaḥ śivāya aṣṭamūrtaye vṛṣendraketave namaḥ śivāya ||","Giver of every wished-for thing; a comet of doom to the line of wicked demons; the bridge of dharma that keeps creation safe; the one of eight forms, whose banner is the bull — namaḥ śivāya."],["āpadadribhedaṭaṅkahasta te namaḥ śivāya pāpahāridivyasindhumasta te namaḥ śivāya | pāpadāriṇe lasannamastate namaḥ śivāya śāpadoṣakhaṇḍanapraśasta te namaḥ śivāya ||","Whose hand holds the chisel that splits the mountain of calamities; on whose head flows the divine river that takes away sin; the destroyer of sin, to whom shining salutations rise; praised for cutting away the faults of curses — namaḥ śivāya."],["vyomakeśa divyabhavyarūpa te namaḥ śivāya hemamedinīdharendracāpa te namaḥ śivāya | nāmamātradagdhasarvapāpa te namaḥ śivāya kāmanaikatānahṛddurāpa te namaḥ śivāya ||","Whose hair is the sky, of divine and gracious form; whose bow is the golden mountain (Meru); by whose mere name every sin is burnt; hard to reach for a heart fixed only on desires — namaḥ śivāya."],["brahmamastakāvalīnibaddha te namaḥ śivāya jihmagendrakuṇḍalaprasiddha te namaḥ śivāya | brahmaṇe praṇītavedapaddhate namaḥ śivāya jiṃhakāladehadattapaddhate namaḥ śivāya ||","Adorned with the row of Brahmā's skulls; famed for earrings of the king of serpents; who gave Brahmā the path of the Vedas; and who gave a path — the sense of this last line is uncertain — namaḥ śivāya."],["kāmanāśanāya śuddhakarmaṇe namaḥ śivāya sāmagānajāyamānaśarmaṇe namaḥ śivāya | hemakānticākacakyavarmaṇe namaḥ śivāya sāmajāsurāṅgalabdhacarmaṇe namaḥ śivāya ||","Destroyer of Kāma, pure in action; whose bliss is born of the chanting of the Sāma Veda; whose armour flashes with golden light; who wears the hide won from the elephant-demon — namaḥ śivāya."],["janmamṛtyughoraduḥkhahāriṇe namaḥ śivāya cinmayaikarūpadehadhāriṇe namaḥ śivāya | manmanorathāvapūrtikāriṇe namaḥ śivāya sanmanogatāya kāmavairiṇe namaḥ śivāya ||","Remover of the terrible pain of birth and death; who wears a body made only of consciousness; who fulfils the wishes of my heart; who dwells in good minds, the enemy of Kāma — namaḥ śivāya."],["yakṣarājabandhave dayālave namaḥ śivāya dakṣapāṇiśobhikāñcanālave namaḥ śivāya | pakṣirājavāhahṛcchayālave namaḥ śivāya akṣiphāla vedapūtatālave namaḥ śivāya ||","The compassionate kinsman of Kubera, king of the yakṣas; whose right hand is graced by a golden water-pot; who dwells in the heart of the rider of Garuḍa (Viṣṇu); who has an eye on the forehead, whose palate is made pure by the Vedas — namaḥ śivāya."],["dakṣahastaniṣṭhajātavedase namaḥ śivāya akṣarātmane namadbiḍaujase namaḥ śivāya | dīkṣitaprakāśitātmatejase namaḥ śivāya ukṣarājavāha te satāṃ gate namaḥ śivāya ||","Who holds fire in His right hand; whose self is the imperishable syllable, to whom Indra bows; whose inner light shines for the initiated; rider of the king of bulls, the goal of the good — namaḥ śivāya."],["rājatācalendrasānuvāsine namaḥ śivāya rājamānanityamandahāsine namaḥ śivāya | rājakorakāvataṃsabhāsine namaḥ śivāya rājarājamitratāprakāśine namaḥ śivāya ||","Who dwells on the peaks of the silver mountain (Kailāsa); whose gentle smile shines forever; who shines with the crescent moon as a jewel on His head; who shows His friendship with Kubera, king of kings — namaḥ śivāya."],["dīnamānavālikāmadhenave namaḥ śivāya sūnabāṇadāhakṛtkṛśānave namaḥ śivāya | svānurāgabhaktaratnasānave namaḥ śivāya dānavāndhakāracaṇḍabhānave namaḥ śivāya ||","The wish-fulfilling cow for the poor and helpless; the fire that burnt the god of the flower-arrows; a mountain whose jewels are His loving devotees; a blazing sun to the darkness of the demons — namaḥ śivāya."],["sarvamaṅgalākucāgraśāyine namaḥ śivāya sarvadevatāgaṇātiśāyine namaḥ śivāya | pūrvadevanāśasaṃvidhāyine namaḥ śivāya sarvamanmanojabhaṅgadāyine namaḥ śivāya ||","Who rests close to the heart of Sarvamaṅgalā (Pārvatī); who surpasses every host of gods; who brought about the end of the demons; who breaks the hold of desire in my mind — namaḥ śivāya."],["stokabhaktito'pi bhaktapoṣiṇe namaḥ śivāya mākarandasāravarṣibhāṣiṇe namaḥ śivāya | ekabilvadānato'pi toṣiṇe namaḥ śivāya naikajanmapāpajālaśoṣiṇe namaḥ śivāya ||","Who cares for His devotees even for a little devotion; whose words rain the essence of honey; who is pleased even by the gift of a single bilva leaf; who dries up the net of sins of many births — namaḥ śivāya."],["sarvajīvarakṣaṇaikaśīline namaḥ śivāya pārvatīpriyāya bhaktapāline namaḥ śivāya | durvidagdhadaityasainyadāriṇe namaḥ śivāya śarvarīśadhāriṇe kapāline namaḥ śivāya ||","Whose one nature is to protect all living beings; dear to Pārvatī, protector of devotees; who tears apart the armies of arrogant demons; who wears the moon, the bearer of the skull — namaḥ śivāya."],["pāhi māmumāmanojñadeha te namaḥ śivāya dehi me varaṃ sitādrigeha te namaḥ śivāya | mohitarṣikāminīsamūha te namaḥ śivāya svehitaprasanna kāmadoha te namaḥ śivāya ||","Protect me, You whose form is lovely to Umā; give me a boon, dweller on the white mountain; You who bewildered the wives of the sages; You who are pleased by sincere wishes and grant every desire — namaḥ śivāya."],["maṅgalapradāya goturaṅga te namaḥ śivāya gaṅgayā taraṅgitottamāṅga te namaḥ śivāya | saṅgarapravṛttavairibhaṅga te namaḥ śivāya aṅgajāraye karekuraṅga te namaḥ śivāya ||","Giver of auspiciousness, whose mount is the bull; whose head ripples with the waves of Gaṅgā; who breaks the enemies who come to battle; enemy of Kāma, who holds a deer in His hand — namaḥ śivāya."],["īhitakṣaṇapradānahetave namaḥ śivāya āhitāgnipālakokṣaketave namaḥ śivāya | dehakāntidhūtaraupyadhātave namaḥ śivāya gehaduḥkhapuñjadhūmaketave namaḥ śivāya ||","The cause of wishes granted in an instant; protector of those who keep the sacred fires, with the bull on His banner; whose body's glow puts silver to shame; a comet of doom to the heap of household sorrows — namaḥ śivāya."],["tryakṣa dīnasatkṛpākaṭākṣa te namaḥ śivāya dakṣasaptatantunāśadakṣa te namaḥ śivāya | ṛkṣarājabhānupāvakākṣa te namaḥ śivāya rakṣa māṃ prapannamātrarakṣa te namaḥ śivāya ||","Three-eyed one, whose glance is true compassion for the poor; skilled in destroying Dakṣa's sacrifice; whose eyes are the moon, the sun and fire; protect me — You who protect anyone who simply takes refuge — namaḥ śivāya."],["nyaṅkupāṇaye śivaṅkarāya te namaḥ śivāya saṅkaṭābdhitīrṇakiṅkarāya te namaḥ śivāya | kaṅkabhīṣitābhayaṅkarāya te namaḥ śivāya paṅkajānanāya śaṅkarāya te namaḥ śivāya ||","Who holds a deer, the maker of auspiciousness; who carries His servants across the ocean of troubles; who makes fearless those who are terrified (of Death); lotus-faced Śaṅkara — namaḥ śivāya."],["karmapāśanāśa nīlakaṇṭha te namaḥ śivāya śarmadāya varyabhasmakaṇṭha te namaḥ śivāya | nirmamarṣisevitopakaṇṭha te namaḥ śivāya kurmahe natīrnamadvikuṇṭha te namaḥ śivāya ||","Destroyer of the noose of karma, blue-throated one; giver of bliss, whose throat is bright with sacred ash; whose presence is served by sages free of ‘mine’; we bow to You, to whom Viṣṇu bows — namaḥ śivāya."],["viṣṭapādhipāya namraviṣṇave namaḥ śivāya śiṣṭaviprahṛdguhācariṣṇave namaḥ śivāya | iṣṭavastunityatuṣṭajiṣṇave namaḥ śivāya kaṣṭanāśanāya lokajiṣṇave namaḥ śivāya ||","Lord of the worlds, before whom Viṣṇu bows; who moves in the heart-caves of the wise and good; the victorious one, ever pleased to give what is wished for; destroyer of hardship, conqueror of the worlds — namaḥ śivāya."],["aprameyadivyasuprabhāva te namaḥ śivāya satprapannarakṣaṇasvabhāva te namaḥ śivāya | svaprakāśa nistulānubhāva te namaḥ śivāya vipraḍimbhadarśitārdrabhāva te namaḥ śivāya ||","Of immeasurable divine power; whose nature is to protect the good who take refuge; self-luminous, of matchless glory; who showed tender love to the brahmin child — namaḥ śivāya."],["sevakāya me mṛḍa prasīda te namaḥ śivāya bhāvalabhya tāvakaprasāda te namaḥ śivāya | pāvakākṣa devapūjyapāda te namaḥ śivāya tāvakāṅghribhaktadattamoda te namaḥ śivāya ||","Be gracious to me, Your servant, O Mṛḍa; Your grace is won by devotion; fire-eyed one, whose feet the gods worship; who gives joy to those devoted to Your feet — namaḥ śivāya."],["bhuktimuktidivyabhogadāyine namaḥ śivāya śaktikalpitaprapañcabhāgine namaḥ śivāya | bhaktasaṅkaṭāpahārayogine namaḥ śivāya yuktasanmanaḥsarojayogine namaḥ śivāya ||","Giver of enjoyment, liberation and divine delights; who dwells in the world that Śakti has shaped; the yogī who removes His devotees' troubles; who joins the lotus of good and steady minds — namaḥ śivāya."],["antakāntakāya pāpahāriṇe namaḥ śivāya śāntamāyadanticarmadhāriṇe namaḥ śivāya | santatāśritavyathāvidāriṇe namaḥ śivāya jantujātanityasaukhyakāriṇe namaḥ śivāya ||","Ender of Death, remover of sin; who wears the hide of the elephant whose illusion He stilled; who ends the pain of those who always take refuge; who brings lasting happiness to all creatures — namaḥ śivāya."],["śūline namo namaḥ kapāline namaḥ śivāya pāline viriñcimuṇḍamāline namaḥ śivāya | līline viśeṣaruṇḍamāline namaḥ śivāya śīline namaḥ prapuṇyaśāline namaḥ śivāya ||","Salutations again and again to the bearer of the trident and the skull; to the protector, who wears a garland of Brahmā's heads; to the playful one, with a special garland of skulls; to the virtuous one, rich in great merit — namaḥ śivāya."],["śivapañcākṣaramudrāṃ catuṣpadollāsapadyamaṇighaṭitām | nakṣatramālikāmiha dadhadupakaṇṭhaṃ naro bhavetsomaḥ ||","Whoever wears at the throat this garland of stars — set with the seal of Śiva's five syllables and made of jewel-like verses shining with four lines each — becomes Soma: the Moon, who wears the stars, and sa-Umā, Śiva with Umā."]];
/* Bhagavan Manasa Puja — the worship of Sri Krishna in the mind */
const BHAGAVAN_MANASA = [{yt:"_Am2_lF5dpc", t:"Shri Bhagwanmansa Puja", by:"Pandit Jasraj"}, {yt:"6xsSDxf1oY4", t:"Shri Krishna Manas Puja Stotram", by:"Amrita Chaturvedi"}];
const NAK_LORD = {Sun:"surya", Moon:"chandra", Mars:"mangala", Mercury:"budha", Jupiter:"guru", Venus:"shukra", Saturn:"shani", Rahu:"rahu", Ketu:"ketu"};
V.nakshatras = () => { setTitle("Nakshatras");
  return pagehead("Nakshatra","The twenty-seven nakshatras","Nakshatras are the energies behind the environment — the Moon's field. Each of the nine grahas and the Lagna sits in a nakshatra, so a chart has up to ten nakshatras: the Moon's nakshatra, the Lagna's nakshatra, and the nakshatra of every other graha. When the Moon's energy, the Moon's field, is not strong, pray to any of these nakshatras. Listen to its Vedic mantra, chanted by The Ghanapati, and plant or worship its tree.") +
  `<div style="max-width:440px;margin-bottom:var(--s6)"><p class="label" style="margin-bottom:var(--s2)">All twenty-seven together</p>${rec(YT.nakSuktam)}</div>
  <div class="table"><table class="cards"><thead><tr><th></th><th>Nakshatra</th><th>Graha</th><th>Deity</th><th>Tree</th><th>Recitation</th><th>Its verse of the Nakshatramala Stotram</th></tr></thead><tbody>
  ${NAKSHATRAS.map((n,i)=>`<tr><td class="num">${i+1}</td><td><b>${esc(n[0])}</b></td><td data-l="Graha">${NAK_LORD[n[1]] ? lord(NAK_LORD[n[1]]) : esc(n[1])}</td><td data-l="Deity">${esc(n[2])}</td><td data-l="Tree">${esc(n[3])}</td><td style="min-width:200px">${rec({yt:n[4], title:n[0]+" — mantra japa", by:"The Ghanapati"})}</td><td data-l="Nakshatramala verse" style="min-width:240px"><p class="label">Verse ${i+1}</p><p class="sk nakv">${esc(NAKMALA_VERSES[i][0])}</p><p class="muted small"><a href="#nakshatras/nakshatramala">Meaning</a></p></td></tr>`).join("")}</tbody></table></div>` +
  sec("A stotram for all twenty-seven", "The Shiva Panchakshara Nakshatramala Stotram of Adi Shankaracharya — a garland of 27 verses, one for each nakshatra, every line ending in Namah Shivaya. A stotram, not a Vedic chant: anyone may recite it.",
    `<div class="pair"><div><p>Chant the whole garland, or listen to it. For your own nakshatra, chant its verse: verse 1 for Ashwini, verse 2 for Bharani, and so on to verse 27 for Revati. A 28th verse closes the stotram with its fruit: whoever wears this garland of stars at the throat becomes like the Moon, who wears the stars.</p>
      <p>Two recordings: <b>the longer one, about 15 minutes</b>, from Sringeri Sharada Peetham, with every verse on screen; and <b>the shorter one, about 5 minutes</b>.</p>
      <p class="muted small">The full text to read along: <a href="${NAKMALA_TEXT}" target="_blank" rel="noopener">sanskritdocuments.org</a>. It is also part of the <a href="${PUJA_PDF}" download>Dainik Shaligram Puja</a> (PDF).</p></div>
      <div class="recs" style="grid-template-columns:1fr">${NAKMALA.map(rec).join("")}</div></div>
    <h3 style="margin:var(--s6) 0 var(--s3)">The meaning, verse by verse</h3>
    <p class="muted" style="max-width:var(--measure);margin:0 0 var(--s4)">Every line ends in <i>namaḥ śivāya</i> — salutations to Śiva. The text follows the Sringeri recording; the Sanskrit of each verse is in the table above, beside its nakshatra.</p>
    <ol class="nakmean">${NAKMALA_VERSES.slice(0, 27).map(([, m], i) => `<li><p><b>${i+1} · ${esc(NAKSHATRAS[i][0])}.</b> ${esc(m)}</p></li>`).join("")}</ol>
    <h3 style="margin:var(--s6) 0 var(--s3)">The closing verse — its fruit</h3>
    ${verse(NAKMALA_VERSES[27][0], NAKMALA_VERSES[27][1], "", "Verse 28 · Phalashruti")}`, "nakshatramala"); };

/* ---------------- Badhaka ---------------- */
function badhakaOf(ref){ const q = ref % 3, bs = (ref + [10,8,6][q]) % 12; return {q, house:[11,9,7][q], bs, lords:SIGN_LORDS[bs]}; }
const posOf = (st, key, id, ref) => st[key+"_"+id] ?? (key==="moon" && id==="chandra" ? String(ref) : "");
V.badhaka = () => { setTitle("Badhaka");
  const st = store.get("badhaka", {}), from = st.from || "lagna";
  const opt = (v, l) => `<label><input type="radio" name="bfrom" value="${v}" ${from===v?"checked":""}><span>${l}</span></label>`;
  return pagehead("Badhaka","Badhaka, the obstructor","The Badhaka graha creates obstacles and causes illness. Wherever the Lagna's Badhaka or the Moon's Badhaka is involved — by placement or association — it can bring illness and obstacles in work.") +
  sec("Remedies for every Badhaka", "Ganapati removes obstacles. Praying to him is the best remedy.", `<ul class="list-rules">
     <li><h3>Ganapati Atharvashirsha</h3><p>The general remedy for Badhaka. Recite it every day, or listen to it with attention.</p><div class="recs">${rec(YT.atharvashirsha)}</div></li>
     <li><h3>Ganapati Homa</h3><p>Any homa of Ganapati — for example a Ganapati Homa with aahutis of the Atharvashirsha mantras.</p><div class="recs">${rec({yt:"6riSEOW6-hk", title:"Ganapati Homa", by:"Vaidic Dharma Sansthan · VDS"})}</div></li>
     <li><h3>Foreign lands</h3><p>The remedy also lies with foreigners and foreign lands.</p></li></ul>`, "remedy") +
  sec("The Ganesha mantra for your Badhaka", "A specific remedy: one of the twelve names of Ganesha, found from where the Badhaka graha sits. Choose only one — from the Lagna or from the Moon, whichever you feel is affecting you more — and practise that one.", `
    <p class="before"><span class="label">Before chanting</span>Do Nadi Shodhana, Padma Sadhana or a short meditation first.</p>
    <div class="wed mala"><p class="label">How many times, for the Badhaka</p><p class="wed-day">10 malas — 1080 times a day</p>
      <p>Chant the Ganesha mantra of your Badhaka 10 malas every day, especially for health-related issues. Start with 108 times — one mala — and slowly build up to 10 malas. Chanting mentally is more powerful.</p></div>
    <div class="bfind">
      <fieldset class="seg"><legend class="label">Count from</legend>${opt("lagna","The Lagna")}${opt("moon","The Moon")}</fieldset>
      <ol class="bsteps">
        <li><span class="n">1</span><div id="bs1"></div></li>
        <li><span class="n">2</span><div id="bs2"></div></li>
        <li><span class="n">3</span><div id="bs3"></div></li>
      </ol>
    </div>
    <div class="bnote"><p class="label">One way among others</p>
      <p>The rashi in front of the Badhaka graha is one way to select its mantra. There are others. The rashi the Badhaka graha itself sits in is also a consideration, for the matters of that house — it is shown with each answer above. Where it aspects, and which area of life it affects, matter too.</p>
      <p>The decision on the Badhaka mantra has to be made after a holistic view of the chart, and after understanding what the native needs.</p></div>`, "find") +
  sec("Ganesha Dwadasha Nama Stotram", "The twelve names of Ganesha, in one stotram.", GANESHA12_STOTRA.map(([r,m])=>verse(r,m)).join(""));
};
function renderBadhaka(){
  const st = store.get("badhaka", {}), key = st.from || "lagna", s1 = $("#bs1"); if (!s1) return;
  const save = () => { store.set("badhaka", st); renderBadhaka(); };
  s1.innerHTML = `<div class="form">${signSelect("b-sign", st[key] ?? "", key==="lagna" ? "Your Lagna" : "Your Moon sign")}</div>`;
  $("#b-sign").onchange = e => { st[key] = e.target.value; save(); };
  const v = st[key] ?? "";
  if (v === "") { $("#bs2").innerHTML = `<p class="muted">The Badhaka graha appears here.</p>`; $("#bs3").innerHTML = `<p class="muted">The Ganesha mantra appears here. It comes from the rashi in front of the Badhaka graha — the 7th rashi from it.</p>`; return; }
  const ref = +v, b = badhakaOf(ref);
  $("#bs2").innerHTML = `<p>${SIGNS[ref]} is ${["movable","fixed","dual"][b.q]}, so the ${ord(b.house)} house — ${SIGNS[b.bs]} — is the Badhaka house. ${b.lords.length>1?"Its lords are":"Its lord is"} ${b.lords.map(lord).join(" and ")}.</p>
    <div class="form">${b.lords.map(id=>signSelect(`b-${key}-${id}`, posOf(st, key, id, ref), `${first(G[id].n)} is placed in`)).join("")}</div>`;
  b.lords.forEach(id => { $(`#b-${key}-${id}`).onchange = e => { st[key+"_"+id] = e.target.value; save(); }; });
  const res = b.lords.map(id => { const p = posOf(st, key, id, ref); if (p === "") return "";
    const opp = (+p + 6) % 12, own = GANESHA12[+p], h = ((+p - ref + 12) % 12) + 1;
    return ganeshaAnswer(opp, `${first(G[id].n)} in ${SIGNS[+p]} · the rashi in front is ${SIGNS[opp]}, ${opp+1}`, G[id].hue, COUNT_BADHAKA) +
      `<p class="balt"><span class="label">Also a consideration</span>The rashi it sits in — ${SIGNS[+p]}, ${+p+1}, the ${ord(h)} house from your ${key==="lagna" ? "Lagna" : "Moon"} — for the matters of that house: <b>${esc(plain(own[2]))}</b> (${own[0]}).</p>`; }).join("");
  $("#bs3").innerHTML = res || `<p class="muted">Choose where the Badhaka graha is placed.</p>`;
}

/* ---------------- Maraka ---------------- */
V.maraka = () => { setTitle("Maraka");
  return pagehead("Maraka","Maraka, the killer","The 2nd and the 7th houses from the Lagna are the Maraka houses. Their lords are responsible for the loss of prana.") +
  sec("Why the 2nd and 7th", "", `<p style="max-width:var(--measure)">The 3rd and the 8th are the houses of longevity. The 12th from each of them — the 2nd and the 7th — brings it to an end. So the lords of the 2nd and 7th become Marakas, especially in their dashas when longevity is running out. Grahas placed in the 2nd and 7th can also act as Marakas.</p>`) +
  sec("The remedy", "", `<p class="callout" style="margin-bottom:var(--s5)">Listen to Tryambakam Yajamahe on the weekday of your Prabal Maraka — the strongest of your Marakas. Decide for yourself which one that is.</p>
    ${BEFORE}${verse("Om Tryambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam | urvārukam iva bandhanān mṛtyor mukṣīya mā'mṛtāt", "We worship the three-eyed One, fragrant, who increases nourishment; like a cucumber from its stalk, may I be freed from death — not from immortality (Rig Veda 7.59.12).", "", "Mahamrityunjaya mantra")}
    <div class="recs" style="margin-top:var(--s6)">${rec(YT.mmj108)}${rec(YT.tryambakam108)}${rec(YT.mmjComplete)}</div>
    <h3 style="margin:var(--s6) 0 var(--s3)">Homa</h3><p>A Mrityunjaya Homa, or an Ayushya Homa for longevity.</p><div class="recs">${rec({yt:"XnCNEAFe9hc", title:"Mrityunjaya Homa", by:"Vaidic Dharma Sansthan · VDS"})}${rec({yt:"L4Ks-F2fbMM", title:"Ayushya Homa", by:"Vaidic Dharma Sansthan · VDS"})}</div>`) +
  sec("Your Marakas", "Choose your Lagna to see the two lords and their days.", `<div class="form">${signSelect("m-lagna", store.get("maraka",""), "Your Lagna")}</div><div id="mres"></div>`);
};
function renderMaraka(){
  const s = $("#m-lagna"), o = $("#mres"); if (!s) return; store.set("maraka", s.value);
  if (s.value === "") { o.innerHTML = ""; return; }
  const L = +s.value, row = h => { const sg = (L + h - 1) % 12; return `<div class="answer" style="--h:${G[SIGN_LORDS[sg][0]].hue}"><p class="label">${ord(h)} house · ${SIGNS[sg]}</p>${SIGN_LORDS[sg].map(id=>`<p>${lord(id)} — listen on ${G[id].day}</p>`).join("")}</div>`; };
  o.innerHTML = `<div class="pair">${row(2)}${row(7)}</div>`;
}

/* ---------------- Sade Sati ---------------- */
V.sadesati = () => { setTitle("Sade Sati");
  return pagehead("Shani","Sade Sati","The seven and a half years in which Shani passes through the 12th, 1st and 2nd signs from the Moon — Shani's lessons of patience, responsibility and detachment, pressed upon the mind.") +
  sec("Remedies", "", `<ul class="list-rules">
    <li><h3>Hanuman Chalisa, every day</h3><p>Recite the Hanuman Chalisa every day. If you cannot, then at least on Saturday.</p><div class="recs">${rec(YT.hanumanChalisa)}${rec(YT.bajrangBaan)}</div></li>
    <li><h3>Walk a figure of eight, listening to the Sri Rudram</h3><p>On Saturday evening, walk in the shape of the figure 8 while listening to the Sri Rudram.</p><div class="recs">${rec(YT.rudram)}</div></li>
    <li><h3>Rudra Puja</h3><p>Abhishekam to Shiva with the Sri Rudram.</p><div class="recs">${rec({yt:"lJPfKnPwB7k", title:"Rudra Puja with Gurudev", by:"Vaidic Dharma Sansthan · VDS"})}</div></li></ul>
    <p class="callout">Do not keep Shani's things — his cloth, his grain — with you during Sade Sati.</p>
    <p class="note">More remedies for Shani are on <a href="#graha/shani">Shani's page</a>.</p>`);
};

/* ---------------- Rahu Kaal ---------------- */
V.rahukaal = () => { setTitle("Rahu Kaal");
  return pagehead("Rahu","Rahu Kaal","Every day, one eighth of the daytime — about an hour and a half — belongs to Rahu.") +
  sec("What happens in Rahu Kaal", "", `<p style="max-width:var(--measure)">In Rahu Kaal, Rahu's energy is strongest. Rahu is the veil of ignorance — it brings confusion, doubt, distraction, restlessness and illusion. Work begun in this window tends to meet obstacles, delays and unexpected turns, and decisions made in it are clouded. That is why new beginnings — starting a venture, a journey, signing an agreement, an auspicious ceremony — are avoided in Rahu Kaal.</p>
    <p style="max-width:var(--measure)">The same window is the right time to pacify Rahu. Chanting Rahu's mantra in Rahu Kaal turns his time into a remedy.</p>`) +
  sec("The remedy", "", `<p class="callout">Chant Rahu's mantra in every Rahu Kaal.</p>
    <div class="wed"><p class="label">If that is not possible</p><p class="wed-day">Wednesday</p><p>Chant it at least in Wednesday's Rahu Kaal, which falls during Abhijit Muhurta. This protects you for the whole week.</p></div>
    <p style="max-width:var(--measure);margin-top:var(--s5)">Any Rahu mantra is fine. The simplest is Rahu's shloka from the Navagraha Stotram, given below.</p>`, "remedy") +
  sec("The mantra", "", `${BEFORE}${verse(G.rahu.stotra, G.rahu.meaning, G.rahu.hue, "Navagraha Stotram — the simplest")}${verse("Om Kayā naś citra ā bhuvad ūtī sadāvṛdhaḥ sakhā | kayā śaciṣṭhayā vṛtā", "With what help will he come to us, the wondrous one, our ever-growing friend? With what most powerful company?", G.rahu.hue, "Or the Vedic mantra · Rig Veda 4.31.1")}
    <p class="note">More remedies for Rahu are on <a href="#graha/rahu">Rahu's page</a>.</p>`);
};

/* ---------------- Special remedies ---------------- */
V.special = () => { setTitle("Special remedies");
  const MKS = [["surya",[12],"Health, status, dharma and the soul suffer; trouble from the government or the father.","Excessive ego (Indra dosha); an insensitive, dictatorial attitude."],
    ["chandra",[8],"Health and longevity are hit, the mother may suffer, the mind decays.","The adharma of ignoring one's own health."],
    ["mangala",[7],"Trouble in relationships and partnerships, with a younger sibling, with land, and with enemies.","Violent behaviour with a partner."],
    ["budha",[4,7],"In the 4th: no contentment, difficulty expressing emotions, property issues. In the 7th: marital disharmony.","In the 4th: financial dishonesty with family. In the 7th: promiscuous conduct."],
    ["guru",[3],"Problems with children, younger siblings or money; difficulty following dharma.","Misuse of knowledge, religious fanaticism, not caring enough for children."],
    ["shukra",[6],"Relationship issues, jealousy, health troubles, blocked creativity.","Marital duties ignored; pain caused to a partner."],
    ["shani",[1],"Chronic health issues, loss of clarity, low self-confidence, distraction.","Too little or too much discipline, a restricting attitude, irrational behaviour with those in power, unethical conduct."],
    ["rahu",[9],"Out of line with dharma; problems with authorities; difficulties for the father; fear of defamation; doubts about oneself, the Guru and the practice.","Being a fake guru or teacher; manipulating the father, the Guru or dharma."],
    ["ketu",[4],"Finds it hard to detach, so more suffering; lack of motivation; a difficult relationship with the mother.","Misuse of occult practices — Jyotisha, healing."]];
  const chaupai = `<blockquote class="verse"><p class="label">Ramcharitmanas · Lanka Kand</p><p class="sk prev" data-dv="1"><span class="dvn" lang="hi">चलत बिमान कोलाहल होई। जय रघुबीर कहइ सबु कोई ॥<br>सिंहासन अति उच्च मनोहर। श्री समेत प्रभु बैठै ता पर ॥</span><span class="rom" data-p="1">Chalat biman kolahal hoi, jai Raghubir kahai sabu koi.<br>Sinhasan ati uchcha manohar, Shri samet Prabhu baithai ta par.</span></p><p class="mean">As the Pushpaka vimana moves, there is a joyful clamour — everyone cries “Victory to Raghubir!” On a lofty, beautiful throne the Lord sits with Sita.</p></blockquote>`;
  return pagehead("Upaya","Special remedies","Particular conditions in a chart, each with its own remedy, done with faith every day.") +
  sec("Shani through the 8th", "Ashtama Shani — Saturn transiting the 8th house.", `<div class="pair"><div><p>Before starting any journey, recite this chaupai of the Ramcharitmanas — the moment Sri Rama sets off for Ayodhya in the Pushpaka vimana.</p><p class="callout">Your safety on the journey is ensured.</p></div>${chaupai}</div>`, "ashtama") +
  sec("Marana Karaka Sthana", "MKS — the house where a graha is “dying”.", `<p style="max-width:var(--measure)">Marana is dying or decaying, karaka is the doer, sthana is the house. A graha in its MKS harms the house it sits in, the rashi it owns and the things it signifies. It is drowning and craving attention: no graha should join it — a graha that joins it is dead too.</p>
    <div class="table" style="margin:var(--s6) 0"><table class="cards"><thead><tr><th>Graha</th><th>House</th><th>What suffers</th><th>The karma behind it</th></tr></thead><tbody>
    ${MKS.map(([id,h,ef,ca])=>`<tr><td>${lord(id)}</td><td data-l="House" class="num">${h.map(ord).join(" and ")}</td><td data-l="What suffers">${esc(ef)}</td><td data-l="The karma behind it">${esc(ca)}</td></tr>`).join("")}</tbody></table></div>
    <h3 style="margin-bottom:var(--s3)">For every graha in MKS</h3>
    <div class="pair" style="margin-bottom:var(--s6)"><div><p>Do a Rudra Puja — one Rudra Puja serves every graha in MKS. Shiva Manasa Puja may be done instead.</p></div><div class="recs">${rec({yt:"lJPfKnPwB7k", title:"Rudra Puja with Gurudev", by:"Vaidic Dharma Sansthan · VDS"})}</div></div>
    <div class="table" style="margin-bottom:var(--s6)"><table class="cards"><thead><tr><th>Graha in MKS</th><th>Its Jyotirlinga</th><th>Its Vishnu avatar, when needed</th></tr></thead><tbody>
    ${MKS.map(([id])=>`<tr><td>${lord(id)}</td><td data-l="Jyotirlinga">${esc(G[id].jl)}</td><td data-l="Vishnu avatar">${esc(G[id].av)}</td></tr>`).join("")}</tbody></table></div>
    <h3 style="margin-bottom:var(--s3)">Remedies</h3><ul class="list-rules">
    <li><p>If the lord of the house, or its karaka, is well placed — in a kendra or a trikona from the Lagna — the house is saved. Pray to the devata of that lord or karaka.</p></li>
    <li><p>If neither is well placed, the MKS is serious. The Vishnu avatar of the MKS graha can save it.</p></li>
    <li><p>A graha in MKS in its own sign, or in parivartana, is saved by Shiva. Exalted, or in any other sign, it is helped by worshipping its form of Vishnu.</p></li>
    <li><p>A graha drishti or rashi drishti from a graha in its own sign or exalted saves the house. Jupiter's drishti on the MKS graha eases the misery.</p></li>
    <li><p>For the Moon only, the lord of its nakshatra helps. The 4th from the Moon is also hit, unless the karaka or the lord saves it.</p></li></ul>`, "mks") +
  sec("Neecha Bhanga", "Reviving a debilitated graha.", `<ul class="list-rules">
    <li><h3>Vishnu or Shiva</h3><p>If the graha is exalted in the Navamsha (D9), Lord Vishnu revives it. If it is in its own sign in the Navamsha, Lord Shiva revives it.</p></li>
    <li><h3>A Bhanga graha</h3><p>A Bhanga graha in a kendra from the Lagna revives the debilitated graha. If the Bhanga graha is in a kendra from the Moon, chanting its mantra is needed to revive the debilitated graha. The Bhanga grahas are:</p>
      <ol class="steps"><li>The lord of the sign of debilitation.</li><li>The graha that is exalted in the sign of debilitation.</li><li>The lord of the debilitated graha's sign of exaltation.</li></ol></li>
    <li><h3>Parivartana</h3><p>A graha that is debilitated, cursed or in MKS, and in exchange with a graha in a kendra or trikona, can be saved by chanting the mantras of the helping graha.</p></li></ul>`, "neecha") +
  sec("Lupta graha", "A graha lost in the rays of the Sun — combust.", `<div class="pair">
      <div><p class="label" style="margin-bottom:var(--s2)">First opinion</p><ol class="steps">
        <li><span><b>The graha is behind the Sun:</b> worship the tree associated with the graha.</span></li>
        <li><span><b>The graha is in front of the Sun:</b> worship at, or bathe in, the river associated with the graha.</span></li></ol></div>
      <div><p class="label" style="margin-bottom:var(--s2)">Another opinion</p><ol class="steps">
        <li><span><b>The graha is going into Lupta:</b> pray to its tree.</span></li>
        <li><span><b>The graha is coming out of Lupta:</b> bathe in its river.</span></li></ol></div></div>
    <h3 style="margin:var(--s6) 0 var(--s2)">The tree and the river of each graha</h3>
    <p class="muted" style="max-width:var(--measure);margin:0 0 var(--s4)">The tree is the graha's samidh, used in its homa. Its rivers are the Pushkaram rivers of the rashis it rules — see <a href="#rashis">Rashis</a>.</p>
    <div class="table"><table class="cards"><thead><tr><th>Graha</th><th>Tree or plant</th><th>River</th></tr></thead><tbody>
    ${GRAHAS.map(g => { const rv = SIGN_LORDS.map((ls, i) => ls.includes(g.id) ? `${RIVER[i]} <span class="muted small">(${SIGNS[i]})</span>` : "").filter(Boolean);
      return `<tr><td>${lord(g.id)}</td><td data-l="Tree or plant">${esc(g.samidh)}</td><td data-l="River">${rv.join("<br>")}</td></tr>`; }).join("")}</tbody></table></div>`, "lupta") +
  sec("Gandanta", "A graha in Gandanta, running its Mahadasha.", `<p class="callout">Get a Shaligram from Nepal and worship it every day.</p><p class="muted" style="margin-top:var(--s3)">The Shaligram is Vishnu himself in stone, from the Gandaki river. How to worship Him: <a href="#special/shaligram-puja">Shaligram Puja</a> below.</p>`, "gandanta") +
  sec("Shaligram Puja", "A remedy done every day at home.", `<div class="pair"><div><p class="callout">The remedy is to do Shaligram puja — every day.</p>
      <p style="margin-top:var(--s4)">Sit before Shaligramji with the panchapatra, offer water and Tulsi, listen to or chant the Shiva Panchakshara Nakshatramala Stotram, and end by offering everything to Narayana. Even on a busy day, do a little; while travelling, do it in the mind.</p>
      <p><a class="dl" href="${PUJA_PDF}" download><b>Download the instructions — Dainik Shaligram Puja</b> <span class="muted">(PDF, one page)</span></a></p>
      <p class="muted small">The PDF has every step and mantra, a short sankalpa, the rush and travel versions, and links to the stotram: the longer recording, about 15 minutes, and the shorter one, about 5 minutes. More about the Shaligram: <a href="#shaligram">Shaligram Puja</a>.</p>
      <h3 style="margin:var(--s5) 0 var(--s2)">Begin in the mind — Bhagavan Manasa Puja</h3>
      <p>Before the outer puja, or in its place while travelling, worship Sri Krishna in the mind, offering by offering. Two recordings: the longer one, about 18 minutes, and the shorter one, about 7 minutes. The text: <a href="#shaligram/manasa">Shaligram Puja</a>.</p>
      <p class="muted small">For every verse of the Shiva Panchakshara Nakshatramala Stotram and its meaning, see the <a href="#nakshatras/nakshatramala">Nakshatras</a> page.</p></div>
      <div class="recs" style="grid-template-columns:1fr"><p class="label">Nakshatramala Stotram</p>${NAKMALA.map(rec).join("")}<p class="label" style="margin-top:var(--s4)">Bhagavan Manasa Puja</p>${BHAGAVAN_MANASA.map(rec).join("")}</div></div>`, "shaligram-puja") +
  sec("Sarpa dosha", "", `<div class="pair"><div><p>A small Shivalinga of silver — about half the size of your thumb — with a snake's hood over it.</p><p>Every day, pour water mixed with milk over it, and chant Om Namah Shivaya 108 times.</p></div><div>${BEFORE}${verse("Om Namaḥ Śivāya","Om, salutations to Shiva.","","The mantra")}</div></div>
    <p style="margin-top:var(--s5)">A Sarpa Suktam Homa also helps.</p><div class="recs">${rec({yt:"zPGZ3SkC8nY", title:"Sarpa Suktam Homa", by:"Vaidic Dharma Sansthan · VDS"})}</div>`, "sarpa") +
  sec("Sleep and anxiety", "Listening remedies for difficulty in sleeping, and for anxiety.", `<div class="pair">
      <div><h3 style="margin-bottom:var(--s2)">Unable to sleep</h3><p>For difficulty in falling asleep, listen to the Shivananda Lahari. After some time, the person falls asleep.</p>
        <div class="recs">${rec({yt:"grMQQPl-W4k", t:"Shivananda Lahari — Part 1", by:"Bombay Sisters", dur:"32 min"})}${rec({yt:"f2HiyFjSiYA", t:"Shivananda Lahari — Part 2", by:"Bombay Sisters", dur:"31 min"})}</div></div>
      <div><h3 style="margin-bottom:var(--s2)">Anxiety</h3><p>Listen to the Vishnu Sahasranamam. After 3 to 5 days of practice, one becomes free from anxiety.</p>
        <div class="recs">${rec({yt:"ATflA6WOy0I", t:"Vishnu Sahasranamam", by:"M. S. Subbulakshmi", dur:"30 min"})}</div></div></div>
    <h3 style="margin:var(--s6) 0 var(--s3)">How to perform</h3>
    <ol class="steps"><li>Keep the phone, or other speaker, at a safe distance from your head.</li><li>Play the audio at a low volume, so that the sound just barely reaches your ear.</li><li>The chant should be heard, but it should not disturb you.</li></ol>`, "sleep") +
  sec("Papa dosha", "",`<div class="pair"><div><p class="label" style="margin-bottom:var(--s2)">What it is</p><p>Every graha can carry a papa dosha — the curse of the Sun, of the Moon, and so on — and a chart can have two or three of them. It comes from actions in a past life.</p></div>
    <div><p class="label" style="margin-bottom:var(--s2)">The remedy: tapasya</p><p>Either go through the situation, or burn it consciously through tapasya. Fasting is tapasya; seva is tapasya.</p><p>When there are two or three papa doshas, fast for one full day, and do the seva of the graha concerned.</p>
    </div></div>
    <h3 style="margin:var(--s6) 0 var(--s2)">The tapas of each graha</h3><p class="muted" style="margin:0 0 var(--s4)">Choose the graha whose papa dosha you carry to see its fast and its seva.</p>
    <div class="tpick">${GRAHAS.map(g=>`<button type="button" data-g="${g.id}" style="--h:${g.hue}"><span class="glyph">${g.gl}</span>${esc(first(g.n))}</button>`).join("")}</div>
    <dialog class="tdlg" id="tdlg" aria-labelledby="tdlg-h"></dialog>`, "papa");
};

function bindTapas(){
  const dlg = $("#tdlg"); if (!dlg) return;
  $$(".tpick button").forEach(b => b.onclick = () => { const g = G[b.dataset.g], L = (REMEDIES[g.id] || {}).tapas || [];
    dlg.style.setProperty("--h", g.hue);
    dlg.innerHTML = `<p class="label">Tapas · ${esc(g.en)}</p><h3 id="tdlg-h"><span class="glyph">${g.gl}</span> ${esc(g.n)}</h3><ul>${L.map(x => `<li>${linkify(x)}</li>`).join("")}</ul>${fastNote(g.id)}<p class="tdlg-foot"><a href="#graha/${g.id}/tapas">All of ${esc(first(g.n))}'s remedies</a><button type="button" class="dclose">Close</button></p>`;
    $(".dclose", dlg).onclick = () => dlg.close(); dlg.showModal(); });
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  dlg.addEventListener("close", () => { if (location.hash.indexOf("#graha/") === 0) document.body.style.overflow = ""; });
}

/* ---------------- Mantras for the daily schedule ---------------- */
const DAILY = [
 ["When you wake up, look at your hands","Kara Darshanam","karāgre vasate lakṣmīḥ karamadhye sarasvatī | karamūle tu govindaḥ prabhāte karadarśanam ||","At the tips of the fingers lives Lakshmi, in the middle of the hand Saraswati, at its base Govinda. So look at your hands in the morning."],
 ["Before your feet touch the ground","Bhoomi Vandanam — a prayer to Mother Earth","samudravasane devi parvatastanamaṇḍale | viṣṇupatni namastubhyaṃ pādasparśaṃ kṣamasva me ||","O Devi, clothed by the oceans, with the mountains for your breast, consort of Vishnu — I bow to you. Forgive me for touching you with my feet."],
 ["When you bathe","The mantra for the bath — inviting the sacred rivers into the water","gaṅge ca yamune caiva godāvari sarasvati | narmade sindhu kāveri jale'smin sannidhiṃ kuru ||","O Ganga, Yamuna, Godavari, Saraswati, Narmada, Sindhu and Kaveri — be present in this water."],
 ["To purify yourself","The purification mantra","om apavitraḥ pavitro vā sarvāvasthāṃ gato'pi vā | yaḥ smaret puṇḍarīkākṣaṃ sa bāhyābhyantaraḥ śuciḥ ||","Pure or impure, in whatever state one may be — whoever remembers the lotus-eyed Lord becomes pure within and without."],
 ["At sunrise, when you offer water to the Sun","Arghya to Surya Dev","ādideva namastubhyaṃ prasīda mama bhāskara | divākara namastubhyaṃ prabhākara namo'stu te ||","O first of the Devas, I bow to you; be gracious to me, O Bhaskara. O maker of the day, I bow to you; O maker of light, salutations to you."],
 ["Before you eat","The mantra for food","brahmārpaṇaṃ brahma havir brahmāgnau brahmaṇā hutam | brahmaiva tena gantavyaṃ brahmakarmasamādhinā ||","The offering is Brahman, the oblation is Brahman, poured by Brahman into the fire that is Brahman. Brahman is reached by the one absorbed in action as Brahman (Bhagavad Gita 4.24)."],
 ["When you water the Tulsi","The Tulsi mantra","mahāprasāda jananī sarvasaubhāgyavardhinī | ādhivyādhiharā nityaṃ tulasī tvaṃ namo'stu te ||","Mother of the great prasad, who increases all good fortune and always removes the ills of mind and body — O Tulsi, salutations to you."],
 ["Before you sleep","The mantra before sleep","yā devī sarvabhūteṣu nidrārūpeṇa saṃsthitā | namastasyai namastasyai namastasyai namo namaḥ ||","To the Devi who dwells in all beings in the form of sleep — salutations to her, salutations, salutations again and again."]
];
V.daily = () => V.mantras();
const DAILY_ID = ["waking","ground","bath","purify","sunrise","food","tulsi","sleep"];
/* the graha each mantra for the day is associated with */
const DAILY_GRAHA = [["shani","budha"],["mangala","shani"],["chandra"],["shukra"],["surya"],["chandra","mangala"],["guru"],["rahu","ketu"]];
const DAILY_HABIT = [
 `When you wake up, look at your hands and say the <a href="#mantras/waking">Kara Darshanam</a>.`,
 `Before your feet touch the ground, say the <a href="#mantras/ground">Bhoomi Vandanam</a>, the prayer to Mother Earth.`,
 `When you bathe, chant <a href="#mantras/bath">the mantra for the bath</a>: Gange cha Yamune chaiva Godavari Saraswati, Narmade Sindhu Kaveri jale'smin sannidhim kuru.`,
 `To purify yourself, say <a href="#mantras/purify">the purification mantra</a>.`,
 `At sunrise, offer water to the Sun with <a href="#mantras/sunrise">the arghya mantra</a>.`,
 `Before you eat, say <a href="#mantras/food">the mantra for food</a>.`,
 `When you water the Tulsi, say <a href="#mantras/tulsi">the Tulsi mantra</a>.`,
 `Before you sleep, say <a href="#mantras/sleep">the mantra before sleep</a>.`];
const dailyHabits = id => DAILY_GRAHA.map((gs, i) => gs.includes(id) ? {html:`<span class="label dh">Daily habit</span>${DAILY_HABIT[i]}`} : null).filter(Boolean);

/* ---------------- Mantras ---------------- */
V.mantras = () => { setTitle("Mantras");
  const item = p => `<div class="pm"><div class="n">${p.n}<small>${ord(p.n)} house</small></div>
    <div><h3>${esc(p.name)}</h3>${verse(p.m, p.mean)}<p class="for"><b>For issues of the ${ord(p.n)} house</b> — ${esc(HOUSE_ISSUES[p.n])}.${p.extra?" "+esc(p.extra):""}</p></div></div>`;
  return pagehead("Mantra","Mantras","Prasiddha mantras for the houses of difficulty, and short mantras for the moments of an ordinary day.") +
  sec("Prasiddha mantras", "Mantras already made siddha by generations of practice — anyone can use them. For the 6th, 8th and 12th houses, the number of syllables is the house: six syllables for 6th-house issues such as disease, enemies and debts; eight for the 8th; twelve for the 12th.", BEFORE + PRASIDDHA.map(item).join(""), "prasiddha") +
  `<header class="parthead" id="daily"><p class="label">Dinacharya</p><h2>Mantras for the day</h2><p class="muted">From waking to sleep. Each is said once, at its moment. From the Art of Living Jyotish Vastu Academy.</p></header>` +
  DAILY.map(([when, name, m, mean], i) => sec(esc(when), `<span class="daynum">${String(i+1).padStart(2,"0")}</span>`, `<h3 class="sub" style="margin-top:0">${esc(name)}</h3>${verse(m, mean)}`, DAILY_ID[i])).join("");
};

/* ---------------- Vaastu remedies and Kaal Chakra prayers ---------------- */
/* direction, Dikpala, Vaastu graha (inner ring), Kaal Chakra graha (outer ring), Vedic verse for the Dikpala, its meaning, Ghanapati recordings, Varaha Kavacham protector */
const GH = "The Ghanapati";
/* the prayer of each graha: its presiding deity (from your list of Ishta Devatas and Avatars presiding over each graha), its Vishnu avatar, and stotrams already on the site */
const GRAHA_PRAYER = {
 surya:  ["Mahadev", [["O00BFBR6hoM","Aditya Hridayam","Shubha Mudgal"],["QvUF4LkmwKo","Shiva Tandava Stotram","Pt. Hari Nath"]]],
 chandra:["Ma Gauri", [["xJ_CqmL9MY8","Saundarya Lahari","T. S. Ranganathan"],["grMQQPl-W4k","Shivananda Lahari — Part 1","Bombay Sisters"]]],
 mangala:["Kartikeya Swami and Hanuman ji", [["SeVV9D8ktvA","Subrahmanya Bhujangam","Sooryagayathri"],["BLlTFapgvOo","Hanuman Chalisa","Rasraj Ji Maharaj"]]],
 budha:  ["Bhagwan Vishnu", [["ATflA6WOy0I","Vishnu Sahasranama","M. S. Subbulakshmi"],["4yt_nVcZulY","Gajendra Moksha Stotram","Braja Beats"]]],
 guru:   ["Gurudev", [["nmeNd9PFqaA","Guru Paduka Stotram","Seven"],["A5ysmvija8g","Dakshinamurthy Stotram",""]]],
 shukra: ["Maha Lakshmi", [["CuLuqS2ad64","Mahalakshmi Ashtakam — Namastestu Mahamaye","Bhanumathi Narasimhan · Art of Living"],["ET8aS4KBerg","Ashtalakshmi Stotram","Kuldeep M Pai"]]],
 shani:  ["Ma Chandi", [["ygMMEyB73Xs","Durga Saptashati Parayanam — Chandi Path","Vaidic Dharma Sansthan · VDS"],["XKx4M9W8oSs","Mahishasura Mardini","Anandmurti Gurumaa"]]],
 rahu:   ["Kaala Bhairava", [["H7FNxsTZ8OE","Sri Varaha Kavacham — Rahu's avatar, Varaha","Geethanjali"],["DWyDQQbhHPo","Ugram Viram Mahavishnum — Ugra Narasimha","ISKCON Bangalore"]]]
};
/* where each Dikpala verse comes from */
const DIK_SRC = {E:"Nakshatra Suktam · Taittiriya Brahmana", SE:"Nakshatra Suktam · Taittiriya Brahmana", S:"Nakshatra Suktam · Taittiriya Brahmana", SW:"Nakshatra Suktam · Taittiriya Brahmana", W:"Nakshatra Suktam · Taittiriya Brahmana", NW:"Taittiriya Upanishad · Shikshavalli", N:"Mantra Pushpam · Taittiriya Aranyaka", NE:"Mahanarayana Upanishad"};
const VEDA_BY = "Krishna Yajur Veda — heard by the rishis, with no human author";
const DIK = [
 ["E","East","Indra","surya","surya","indro jyeṣṭhām anu nakṣatram eti","Indra moves with the Jyeshtha nakshatra.",
   [["rsb17JyE8Gk","Jyeshtha Nakshatra mantra — to Indra","7 min"],["4VnLaJQODvY","Yajnena Gaatum — invoking Indra, Rig Veda","5 min"]],"Varaha"],
 ["SE","South-east","Agni","shukra","mangala","agnir naḥ pātu kṛttikāḥ","May Agni, with the Krittikas, protect us.",
   [["JDmDdCDRj7Y","Krittika Nakshatra mantra — to Agni","10 min"],["t0v7wogWVf0","Te Te Agne — for long life, and to drive away evil forces","6 min"]],"Gadadhara"],
 ["S","South","Yama","mangala","guru","apa pāpmānaṃ bharaṇīr bharantu | tad yamo rājā bhagavān vicaṣṭām","May the Bharanis carry away sin; may King Yama, the blessed one, watch over it.",
   [["WIjlie1u6iE","Bharani Nakshatra mantra — to Yama","6 min"]],"Dandakantaka — the end of the terrible ones"],
 ["SW","South-west","Nirriti","rahu","budha","mūlaṃ prajāṃ vīravatīṃ videya | parācyetu nirṛtiḥ parācā","May I gain the root, and offspring rich in heroes; may Nirriti go far away.",
   [["1gdUtJ25q2I","Mula Nakshatra mantra — to Nirriti","7 min"]],"Gadadhara"],
 ["W","West","Varuna","shani","shukra","kṣatrasya rājā varuṇo'dhirājaḥ","Varuna, king of rulers, the overlord (Shatabhisha).",
   [["a9hJKVpJRAY","Shatabhisha Nakshatra mantra — to Varuna","7 min"],["sHjOcCc6Ajo","Dhruvante Raja Varuna — Rig Veda","10 min"]],"Hiranyaksha-hara, the mace-bearer"],
 ["NW","North-west","Vayu","chandra","shani","namo brahmaṇe namaste vāyo | tvameva pratyakṣaṃ brahmāsi","Salutations to Brahman. Salutations to you, Vayu — you alone are the visible Brahman.",
   [["dsG-4bbp9IE","Shikshavalli — Taittiriya Upanishad","21 min"],["dXdTmgqvAZU","Swati Nakshatra mantra — to Vayu","7 min"]],"Gadadhara"],
 ["N","North","Kubera","budha","chandra","rājādhirājāya prasahya sāhine | namo vayaṃ vaiśravaṇāya kurmahe","To the king of kings, who prevails over all — we bow to Vaishravana (Kubera).",
   [["JXP9S5GZU7A","Mantra Pushpam — Kubera's verse is traditionally chanted at its close","7 min"]],"Bhumi-hrit — he who lifted the earth"],
 ["NE","North-east","Ishana","guru","rahu","īśānaḥ sarvavidyānām īśvaraḥ sarvabhūtānām","Ishana, lord of all knowledge, ruler of all beings.",
   [["VvbotliFwdg","Shivopasana and Rudra mantras — Mahanarayana Upanishad","7 min"],["ImPjtHpK3b0","Ardra Nakshatra mantra — to Rudra","7 min"]],"Gadadhara"]
];
/* the round compass of the eight directions: north at the top, Ketu ji at the centre */
const W_ANG = {N:-90, NE:-45, E:0, SE:45, S:90, SW:135, W:180, NW:-135};
const W_ORDER = ["E","SE","S","SW","W","NW","N","NE"];
const W_NAME = {N:"North", NE:"North-east", E:"East", SE:"South-east", S:"South", SW:"South-west", W:"West", NW:"North-west"};
const wxy = (r, a) => { const t = a * Math.PI / 180; return [+(r * Math.cos(t)).toFixed(1), +(r * Math.sin(t)).toFixed(1)]; };
const wedge = (a, r1, r2, cls) => { const p = (r, b) => wxy(r, b).join(" ");
  return `<path class="${cls}" d="M${p(r2, a - 22.5)} A${r2} ${r2} 0 0 1 ${p(r2, a + 22.5)} L${p(r1, a + 22.5)} A${r1} ${r1} 0 0 0 ${p(r1, a - 22.5)} Z"/>`; };
/* a name in one or two lines, sized to the width it has */
function wname(x, y, s, w, max){
  let L = [s]; if (s.length > 11) { const cut = [...s.matchAll(/[ -]/g)].map(m => m.index).sort((a, b) => Math.abs(a - s.length / 2) - Math.abs(b - s.length / 2))[0]; if (cut) L = [s.slice(0, cut + (s[cut] === "-" ? 1 : 0)), s.slice(cut + 1)]; }
  const fs = Math.min(max, w / (Math.max(...L.map(l => l.length)) * .55)).toFixed(1);
  return L.map((l, i) => `<text class="wn" x="${x}" y="${(y + (i - (L.length - 1) / 2) * fs * 1.1).toFixed(1)}" font-size="${fs}">${esc(l)}</text>`).join("");
}
/* o: {label, sel, rings, cell(code) → {name, cls, tag, inner, outer}} */
function wheel(o){
  const R0 = o.centre ? 84 : 62, R3 = 234, R1 = o.rings ? 104 : R0, R2 = o.rings ? 192 : R3, rc = o.rings ? 150 : 160;
  return `<svg class="wheel" viewBox="-240 -240 480 480" role="group" aria-label="${esc(o.label)}">
    <defs><pattern id="w-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" class="wh-a"/><rect width="3.5" height="9" class="wh-b"/></pattern></defs>
    ${W_ORDER.map(k => { const a = W_ANG[k], c = o.cell(k), on = o.sel === k, [x, y] = wxy(rc, a), w = Math.abs(a) === 0 || Math.abs(a) === 180 ? 0.9 * (R2 - R1) : 0.7 * rc;
      const gl = (id, r) => { const [gx, gy] = wxy(r, a); return `<text class="wg" x="${gx}" y="${gy}" style="fill:${G[id].hue}"><title>${esc(first(G[id].n))}</title>${G[id].gl}</text>`; };
      return `<g class="ws${on ? " on" : ""} ${c.cls || ""}" data-w="${k}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${W_NAME[k]}: ${esc(c.name)}">
        ${o.rings ? wedge(a, R0, R1, "wr wr-in") + wedge(a, R2, R3, "wr wr-out") : ""}${wedge(a, R1, R2, "wr wr-main")}
        ${o.rings ? gl(c.inner, (R0 + R1) / 2) + gl(c.outer, (R2 + R3) / 2) : ""}
        <text class="wd" x="${x}" y="${(y - 22).toFixed(1)}">${esc(c.tag || k)}</text>${wname(x, y + 8, c.name, w, 23)}</g>`; }).join("")}
    ${o.centre ? `<g class="wcentre wc-updn"><circle r="${R0 - 3}"/>${o.centre.map(([lab, nm], n) => { const y = o.centre.length === 1 ? 0 : (n ? 24 : -24), fs = Math.min(17, 138 / (Math.max(4, nm.length) * .55)).toFixed(1); return `<text class="wc-lab" y="${y - 14}">${lab}</text><text class="wc-nm" y="${y + 6}" style="font-size:${fs}px">${esc(nm)}</text>`; }).join("")}</g>` : `<a class="wcentre" href="#graha/ketu" aria-label="Ketu ji — at the centre, without a direction"><circle r="${R0 - 3}"/><text class="wc-gl" y="-10" style="fill:${G.ketu.hue}">${G.ketu.gl}</text><text class="wc-nm" y="17">Ketu ji</text></a>`}
  </svg>`;
}
const vState = {dir:"NE", tab:"chant"};
const DIK_TABS = [["chant","Vedic chant"],["vaastu","Vaastu remedy"],["prayer","Kaal Chakra prayer"]];
function dikPanel(){
  const d = DIK.find(x => x[0] === vState.dir), vg = G[d[3]], kg = G[d[4]], kp = GRAHA_PRAYER[d[4]];
  const body = {
    chant: () => PREP("Before chanting or listening") + `<p class="label">The Dikpala — ${d[2]}</p>${verse(d[5], d[6], "", "Source · " + DIK_SRC[d[0]] + " · " + VEDA_BY)}<div class="recs">${d[7].map(([yt, title, dur]) => rec({yt, title, by:GH, dur})).join("")}</div>`,
    vaastu: () => `<p>The ${d[1].toLowerCase()} is ruled by ${lord(d[3])} in Vaastu. To increase auspiciousness:</p>
      <ul class="dikul">${(REMEDIES[vg.id].auspicious || []).map(x => `<li>${linkify(x)}</li>`).join("")}</ul>
      <p class="muted small">All of ${esc(first(vg.n))}'s remedies — lifestyle, what to keep and to donate, tirtha and tapas — are on <a href="#graha/${vg.id}/remedies">${esc(first(vg.n))}'s page</a>.</p>`,
    prayer: () => PREP("Before reciting or listening") + `${verse(kg.stotra, kg.meaning, kg.hue, "Navagraha Stotram · Veda Vyasa")}
      <p>Pray to <b>${kp[0]}</b>, who presides over ${esc(first(kg.n))}, and to ${esc(kg.av)}, the Vishnu avatar of ${esc(first(kg.n))}.</p>
      <div class="recs">${kp[1].map(([yt, title, by]) => rec({yt, title, by})).join("")}</div>
      ${KAVACH.some(h => h.p.includes(kg.id)) ? `<p class="kvlinks"><span class="label">Kavachams for ${esc(first(kg.n))}</span>${KAVACH.filter(h => h.p.includes(kg.id)).map(h => `<a href="#vaastu/kavachams" data-kv="${h.id}" data-kg="${kg.id}">${esc(h.t)}</a>`).join("")}</p>` : ""}`
  };
  return `<div class="vp-head"><button type="button" class="vp-back">↑ Choose another direction</button><p class="label">${d[1]}</p><h3>${d[2]}</h3><p class="muted">Vaastu ${lord(d[3])} · Kaal Chakra ${lord(d[4])}</p></div>
    <div class="vp-tabs" role="tablist">${DIK_TABS.map(([k, nm]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${vState.tab === k}">${nm}</button>`).join("")}</div>
    <div class="vp-body" role="tabpanel">${body[vState.tab]()}</div>`;
}
V.vaastu = a => { setTitle("Vaastu and Kaal Chakra");
  const m = /^dik-(\w+)$/.exec(a || ""); if (m && W_NAME[m[1].toUpperCase()]) { vState.dir = m[1].toUpperCase(); vState.tab = "chant"; }
  return pagehead("Vaastu","Vaastu remedies and Kaal Chakra prayers","Each of the eight directions has its Dikpala, its guardian deity, and a graha. In Vaastu the grahas rule the directions in one order; in the Kaal Chakra, in another. Ketu ji has no direction and sits at the centre.") +
  `<nav class="vjump" aria-label="Go to">
     <a href="#vaastu/vaastu-remedies"><span class="label">Listen and chant</span><b>Vedic chantings</b><span class="muted">The Dikpala of each direction, its Vaastu remedy and its Kaal Chakra prayer</span></a>
     <a href="#vaastu/kavachams"><span class="label">Recite</span><b>Kavachams</b><span class="muted">${KAVACH.length} hymns that place a devi or devata in every direction</span></a>
   </nav>` +
  sec("Vedic chantings — the eight directions", "Choose a direction on the wheel. Its Dikpala's Vedic chant, its Vaastu remedy and its Kaal Chakra prayer open beside it.",
    `<div class="vwrap"><div class="vwheel" id="vwheel"></div><div class="vpanel" id="vpanel" aria-live="polite"></div></div>`, "vaastu-remedies").replace('class="sec"', 'class="sec sec-wide"') +
  sec("Kavachams of the directions", "Choose a graha, then one of its kavachams: the wheel shows the devi or devata who guards each direction in that hymn. Choose a direction to compare it across every hymn. The verses are from <a href=\"https://sanskritdocuments.org\" target=\"_blank\" rel=\"noopener\">sanskritdocuments.org</a>, used with their permission.", PREP("Before reciting") + `<div id="kv"></div>`, "kavachams").replace('class="sec"', 'class="sec sec-wide"');
};
function bindVaastu(){
  const wbox = $("#vwheel"), panel = $("#vpanel"); if (!wbox) return bindKavach();
  const draw = (scroll) => {
    wbox.innerHTML = wheel({label:"The eight directions", sel:vState.dir, rings:true, cell: k => { const d = DIK.find(x => x[0] === k); return {name:d[2], inner:d[3], outer:d[4]}; }})
      + `<p class="wkey"><span><b>Inner ring</b> Vaastu graha</span><span><b>Middle</b> Dikpala</span><span><b>Outer ring</b> Kaal Chakra graha</span></p>`;
    panel.id = "dik-" + vState.dir.toLowerCase();
    panel.innerHTML = dikPanel(); hydrate(panel);
    $$(".ws", wbox).forEach(g => { const go = () => { vState.dir = g.dataset.w; draw(true); };
      g.onclick = go; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }; });
    $$("[data-t]", panel).forEach(b => b.onclick = () => { vState.tab = b.dataset.t; draw(false); });
    $(".vp-back", panel).onclick = () => { const y = wbox.getBoundingClientRect().top + scrollY - (($(".mast") || {}).offsetHeight || 110) - 12; scrollTo({top:y, behavior:"smooth"}); };
    $$("[data-kv]", panel).forEach(x => x.onclick = e => { e.preventDefault(); if (window.kvOpen) kvOpen(x.dataset.kg, x.dataset.kv); });
    /* on a narrow screen the panel sits under the wheel: bring it into view */
    if (scroll && matchMedia("(max-width:860px)").matches) { const y = panel.getBoundingClientRect().top + scrollY - (($(".mast") || {}).offsetHeight || 110) - 12; scrollTo({top:y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); }
  };
  draw(false); bindKavach();
}

/* the kavacham viewer: a compass of protectors for the chosen hymn, and one direction across every hymn */
const KV_DIRS = [["NW","North-west","Corner"],["N","North","Front"],["NE","North-east","Corner"],["W","West","Left"],null,["E","East","Right"],["SW","South-west","Corner"],["S","South","Back"],["SE","South-east","Corner"]];
const KV_ALL = [["E","East"],["SE","South-east"],["S","South"],["SW","South-west"],["W","West"],["NW","North-west"],["N","North"],["NE","North-east"],["UP","Above"],["DN","Below"]];
const KV_DIK = {E:"Indra",SE:"Agni",S:"Yama",SW:"Nirriti",W:"Varuna",NW:"Vayu",N:"Kubera",NE:"Ishana",UP:"Brahma",DN:"Ananta"};
const KV_SURE = {c:"Confirmed in a source", t:"From an English translation", m:"From memory — not confirmed"};
const kvState = {g:"", h:"devi", dir:"E"};
function bindKavach(){
  const box = $("#kv"); if (!box) return;
  const shown = () => kvState.g ? KAVACH.filter(h => h.p.includes(kvState.g)) : KAVACH;
  const cur = () => KAVACH.find(h => h.id === kvState.h);
  const glyphs = h => h.p.map(id => `<span class="glyph" style="--h:${G[id].hue}" title="${esc(first(G[id].n))}">${G[id].gl}</span>`).join("");
  const draw = () => {
    const L = shown(); if (!L.some(h => h.id === kvState.h)) kvState.h = (L[0] || KAVACH[0]).id;
    const h = cur(), dname = KV_ALL.find(x => x[0] === kvState.dir)[1];
    box.innerHTML = `<div class="jk-filter" role="group" aria-label="Choose by graha"><button type="button" data-g="" aria-pressed="${!kvState.g}">All</button>${GRAHAS.map(g => `<button type="button" data-g="${g.id}" aria-pressed="${kvState.g === g.id}" style="--h:${g.hue}"><span class="glyph">${g.gl}</span>${esc(first(g.n))}</button>`).join("")}</div>
     <div class="kv-wrap">
       <ol class="kv-list">${L.map(x => `<li><button type="button" data-h="${x.id}" aria-current="${x.id === h.id}"><b>${esc(x.t)}</b><span class="kv-cov${x.full ? " full" : ""}">${esc(x.cov)}</span><span class="kv-g">${glyphs(x)}</span></button></li>`).join("")}</ol>
       <div class="kv-main">
         <div class="kv-wheel">${wheel({label:"Protectors of " + h.t, sel:kvState.dir, centre: [h.d.UP && ["Above", plain(h.d.UP[0])], h.d.DN && ["Below", plain(h.d.DN[0])]].filter(Boolean).concat(h.d.UP || h.d.DN ? [] : [["", "—"]]), cell: k => { const e = h.d[k], dd = KV_DIRS.find(x => x && x[0] === k); return {name: e ? plain(e[0]) : "not named", cls: "w-" + (e ? e[2] : "none"), tag: h.rel ? dd[2] : k}; }})}</div>
         <p class="kv-key"><span><span class="kk kc-c"></span>Confirmed in a source</span><span><span class="kk kc-t"></span>From an English translation</span><span><span class="kk kc-m"></span>From memory — not confirmed</span><span><span class="kk kc-none"></span>Not named</span></p>
         ${h.all ? `<p class="kv-allround"><span class="label">All around</span>${esc(plain(h.all[0]))} — ${esc(h.all[1])}</p>` : ""}
         <h3 class="kv-title">${esc(h.t)}</h3>
         <p class="muted small" style="margin:0 0 var(--s3)">${esc(h.src)}${h.by ? " · " + esc(h.by) : ""}${h.sa ? " · " + esc(h.sa) : ""} · ${glyphs(h)}</p>
         ${h.note ? `<p class="kv-note">${esc(h.note)}</p>` : ""}
         ${h.v ? verse(h.v, "", "", "Source · " + esc(h.src) + (h.by ? " · " + esc(h.by) : "")) : ""}
         ${h.rec ? `<div class="recs">${rec({yt:h.rec, title:"Sri " + h.t, by:"Geethanjali"})}</div>` : ""}
         <div class="table"><table class="cards"><thead><tr><th>${h.rel ? "Side" : "Direction"}</th><th>Protector</th><th>Meaning</th><th>How sure</th></tr></thead><tbody>
           ${KV_ALL.filter(([k]) => h.d[k]).map(([k, nm]) => { const e = h.d[k], dd = KV_DIRS.find(x => x && x[0] === k); return `<tr><td>${h.rel && dd ? dd[2] : nm}</td><td data-l="Protector"><b>${esc(plain(e[0]))}</b></td><td data-l="Meaning">${esc(e[1])}</td><td data-l="How sure" class="muted small">${KV_SURE[e[2]]}</td></tr>`; }).join("")}</tbody></table></div>
       </div>
     </div>
     <div class="kv-cmp"><h3>Who guards the ${dname.toLowerCase()} in every hymn</h3>
       <p class="muted small">Its Vedic guardian is ${KV_DIK[kvState.dir]}.${kvState.g ? ` Showing hymns linked to ${esc(first(G[kvState.g].n))}.` : ""} Choose a row to open that hymn.</p>
       <div class="jk-filter" role="group" aria-label="Choose a direction">${KV_ALL.map(([k, nm]) => `<button type="button" data-d="${k}" aria-pressed="${kvState.dir === k}">${nm}</button>`).join("")}</div>
       <div class="table"><table class="cards"><thead><tr><th>Hymn</th><th>Protector</th><th>Meaning</th><th>How sure</th></tr></thead><tbody>
         ${L.map(x => { const e = x.d[kvState.dir]; return `<tr class="kv-row" data-h="${x.id}"><td>${esc(x.t)}${x.rel ? ' <span class="muted small">(body sides)</span>' : ""}</td><td data-l="Protector">${e ? `<b>${esc(plain(e[0]))}</b>` : '<span class="muted">not named</span>'}</td><td data-l="Meaning">${e ? esc(e[1]) : ""}</td><td data-l="How sure" class="muted small">${e ? KV_SURE[e[2]] : ""}</td></tr>`; }).join("")}</tbody></table></div></div>`;
    hydrate(box); if (window.AUTOLINK) window.AUTOLINK(box);
    $$("[data-g]", box).forEach(b => b.onclick = () => { kvState.g = b.dataset.g; draw(); });
    $$(".kv-list [data-h]", box).forEach(b => b.onclick = () => { kvState.h = b.dataset.h; draw(); });
    $$(".kv-wheel .ws", box).forEach(g => { const go = () => { kvState.dir = g.dataset.w; draw(); $(".kv-cmp", box).scrollIntoView({behavior:"smooth", block:"start"}); };
      g.onclick = go; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }; });
    $$("[data-d]", box).forEach(b => b.onclick = () => { kvState.dir = b.dataset.d; draw(); });
    $$(".kv-row", box).forEach(r => r.onclick = () => { kvState.h = r.dataset.h; draw(); $(".kv-wheel", box).scrollIntoView({behavior:"smooth", block:"center"}); });
  };
  window.kvOpen = (g, h) => { kvState.g = g; kvState.h = h; draw(); box.scrollIntoView({behavior:"smooth", block:"start"}); };
  draw();
}

/* ---------------- Jukebox: the melodic recordings of the whole site ---------------- */
/* left out: Vedic chanting and recitation, rituals, and the Kaal Bhairav Ashtakam (a cautioned remedy) */
const JUKE_SKIP = new Set(["Tm0TIh_aVeg","zufEizkaCnQ","o_cMw8q_A70","rURlsJmp2i4","PLebPQYXdjuU4KNMJyE22-3_9C00GqgJSI","9WqOMhEStTw"]);
let JUKE = null;
function jukeList(){
  if (JUKE) return JUKE;
  const by = {};
  GRAHAS.forEach(g => ["stotra","devi","bhajan"].forEach(k => (HYMNS[g.id][k] || []).forEach(x => {
    if (typeof x !== "object" || !x.yt || JUKE_SKIP.has(x.yt)) return;
    (by[x.yt] = by[x.yt] || {yt:x.yt, t:x.t.replace(/ — for strength$/, ""), by:x.by, start:x.start, dur:x.dur, g:[]}).g.push(g.id);
  })));
  const add = (yt, t, by_, dur, gs) => { if (!yt || JUKE_SKIP.has(yt)) return; const it = by[yt] = by[yt] || {yt, t, by:by_, dur, g:[]}; gs.forEach(g => { if (!it.g.includes(g)) it.g.push(g); }); };
  /* the Vaastu page: the Vedic chants of the Dikpalas, the Kaal Chakra prayers and the kavachams */
  DIK.forEach(d => d[7].forEach(([yt, t, dur]) => add(yt, t, GH, dur, [d[3], d[4]])));
  Object.entries(GRAHA_PRAYER).forEach(([g, kp]) => kp[1].forEach(([yt, t, by_]) => add(yt, t, by_, "", [g])));
  KAVACH.forEach(h => h.rec && add(h.rec, "Sri " + h.t, "Geethanjali", "", h.p));
  JUKE = [Object.assign({}, NAVA_STOTRAM, {g:GRAHAS.map(g => g.id)})].concat(Object.values(by));
  return JUKE;
}
const jukeGlyphs = it => it.g.length === 9 ? `<span class="jk-all">All nine</span>` : it.g.map(id => `<span class="glyph" style="--h:${G[id].hue}" title="${esc(first(G[id].n))}">${G[id].gl}</span>`).join("");
V.jukebox = () => { setTitle("Jukebox");
  const L = jukeList();
  return pagehead("Jukebox","Jukebox",`Stotrams, ashtakams, devotional songs, Vedic chants and kavachams from across the site — ${L.length} recordings to listen to with attention. Choose by graha, or let the jukebox choose for you.`) +
  `<section class="jk-stage" aria-label="Now playing">
     <div class="jk-screen" id="jk-screen"></div>
     <div class="jk-now">
       <p class="label" id="jk-label">Now playing</p>
       <h2 id="jk-title"></h2>
       <p class="jk-by" id="jk-by"></p>
       <p class="jk-g" id="jk-g"></p>
       <div class="jk-actions">
         <button type="button" class="jk-btn jk-primary" id="jk-random"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Play something for me</button>
         <a class="jk-btn" id="jk-yt" target="_blank" rel="noopener">Open on YouTube</a>
       </div>
       <p class="jk-hint muted">The random choice follows the graha you pick below.</p>
     </div>
   </section>
   <div class="jk-filter" role="group" aria-label="Choose by graha">
     <button type="button" data-g="" aria-pressed="true">All</button>
     ${GRAHAS.map(g => `<button type="button" data-g="${g.id}" aria-pressed="false" style="--h:${g.hue}"><span class="glyph">${g.gl}</span>${esc(first(g.n))}</button>`).join("")}
   </div>
   <p class="jk-count muted" id="jk-count"></p>
   <ol class="jk-list" id="jk-list"></ol>`;
};
function bindJukebox(){
  const L = jukeList(), list = $("#jk-list"); if (!list) return;
  let filter = "", current = null;
  const pool = () => filter ? L.filter(it => it.g.includes(filter)) : L;
  const thumb = it => `https://i.ytimg.com/vi/${it.yt}/hqdefault.jpg`;
  const ytUrl = it => `https://www.youtube.com/watch?v=${it.yt}${it.start ? `&t=${it.start}s` : ""}`;
  const show = (it, play) => {
    current = it;
    $("#jk-screen").innerHTML = play
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${it.yt}?autoplay=1&rel=0${it.start ? `&start=${it.start}` : ""}" title="${esc(it.t)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
      : `<button type="button" class="jk-poster" aria-label="Play ${esc(it.t)}"><img src="${thumb(it)}" alt=""><span class="jk-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></button>`;
    $("#jk-label").textContent = play ? "Now playing" : "Ready to play";
    $("#jk-title").textContent = it.t;
    $("#jk-by").textContent = [it.by, lenNote(it)].filter(Boolean).join(" · ");
    $("#jk-g").innerHTML = jukeGlyphs(it);
    $("#jk-yt").href = ytUrl(it);
    const poster = $(".jk-poster"); if (poster) poster.onclick = () => show(it, true);
    $$("#jk-list li").forEach(li => li.classList.toggle("on", li.dataset.yt === it.yt));
  };
  const draw = () => {
    const P = pool();
    $("#jk-count").textContent = `${P.length} recording${P.length === 1 ? "" : "s"}${filter ? ` for ${first(G[filter].n)}` : ""}`;
    list.innerHTML = P.map(it => `<li data-yt="${it.yt}"><button type="button" class="jk-item"><img loading="lazy" src="https://i.ytimg.com/vi/${it.yt}/mqdefault.jpg" alt=""><span><b>${esc(it.t)}</b><span class="muted">${esc([it.by, lenNote(it)].filter(Boolean).join(" · "))}</span><span class="jk-g">${jukeGlyphs(it)}</span></span></button></li>`).join("");
    $$("#jk-list .jk-item").forEach(b => b.onclick = () => { show(L.find(x => x.yt === b.parentNode.dataset.yt), true); $(".jk-stage").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start"}); });
    if (current) $$("#jk-list li").forEach(li => li.classList.toggle("on", li.dataset.yt === current.yt));
  };
  const pick = () => { const P = pool().filter(it => !current || it.yt !== current.yt || pool().length === 1); return P[Math.floor(Math.random() * P.length)]; };
  $("#jk-random").onclick = () => show(pick(), true);
  $$(".jk-filter button").forEach(b => b.onclick = () => {
    filter = b.dataset.g; $$(".jk-filter button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); draw();
  });
  draw(); show(pick(), false);
}

/* ---------------- Ishta Devata ---------------- */
V.ishta = () => { setTitle("Ishta Devata");
  const S = (yt, t, by) => rec({yt, t, by});
  const ISHTA = [
   [["surya","ketu"], "with", "Shiva", "", S("QvUF4LkmwKo","Shiva Tandava Stotram","Pt. Hari Nath")],
   [["chandra","ketu"], "with", "Gauri, or Shakta devotion", "", S("xJ_CqmL9MY8","Saundarya Lahari","T. S. Ranganathan")],
   [["shukra","ketu"], "with", "Lakshmi", "", S("CuLuqS2ad64","Mahalakshmi Ashtakam — Namastestu Mahamaye","Bhanumathi Narasimhan · Art of Living")],
   [["mangala","ketu"], "with", "Skanda, also called Kartikeya", "", S("SeVV9D8ktvA","Subrahmanya Bhujangam","Sooryagayathri")],
   [["budha","shani"], "and", "Vishnu, or Vaishnava devotion", "Pray to Krishna as the one who gave his instructions to Arjuna in the battle of the Mahabharata — Krishna of the Bhagavad Gita.", S("vn763oVGWZI","Gita Dhyanam — Krishna on the battlefield","Pramodini Rao")],
   [["guru"], "", "Shiva in BPHS, and Saambashiva in Jaimini", "Saambashiva is Shiva together with Amba, the Devi.", S("Ysuyboc0fnw","Shiva Manasa Puja","Uma Mohan")],
   [["rahu"], "", "Durga, or a fierce form of Devi", "", S("XKx4M9W8oSs","Mahishasura Mardini","Anandmurti Gurumaa")],
   [["ketu"], "alone", "Heramba Ganesha, or Skanda", "", S("guZR2_MS5ec","Maha Ganesha Pancharatnam","M. S. Subbulakshmi")]
  ];
  const combo = ([ids, join]) => ids.length > 1 ? `${lord(ids[0])} <span class="muted">${join}</span> ${lord(ids[1])}` : `${lord(ids[0])}${join ? ` <span class="muted">${join}</span>` : ""}`;
  return pagehead("Ishta Devata","Ishta Devata","Your chosen deity — the form of the Divine that guides your soul.") +
  sec("What is the Ishta Devata", "", `<p class="callout">The Ishta Devata is the deity a person first runs to when there is trouble.</p>`, "what") +
  sec("How it is decided", "Several parts of the chart are read together.", `<ol class="steps ishta-how">
     <li>The 5th house of the D1, the birth chart.</li>
     <li>The Lagna lord of the D1.</li>
     <li>The Moon sign in the D1.</li>
     <li>The Atmakaraka.</li>
     <li>The Vaisheshikamsha Bala of every graha.</li>
     <li>The D9 chart, the Navamsha.</li></ol>
    <p style="max-width:var(--measure);margin-top:var(--s5)">All of these are taken into consideration together. From them one comes to conclude what a person's Ishta Devata is, or should be.</p>`, "how") +
  sec("The devata for each graha or combination", "Special considerations for each devata, by the grahas involved — with a stotram for each devata.", PREP() + `<div class="table"><table class="cards ishta"><thead><tr><th>Graha or combination</th><th>Devata</th><th>Stotram</th></tr></thead><tbody>
    ${ISHTA.map(r => `<tr><td>${combo(r)}</td><td data-l="Devata"><b>${esc(r[2])}</b>${r[3] ? `<p class="muted small" style="margin:var(--s1) 0 0">${esc(r[3])}</p>` : ""}</td><td data-l="Stotram" style="min-width:250px">${r[4]}</td></tr>`).join("")}</tbody></table></div>`, "devata");
};

/* ---------------- Shaligram Puja ---------------- */
V.shaligram = () => { setTitle("Shaligram Puja");
  const r = (yt, t, by, dur) => rec({yt, t, by, dur});
  const src = (t, note, url) => `<li>${url ? `<a href="${url}" target="_blank" rel="noopener">${t}</a>` : `<b>${t}</b>`}${note ? ` <span class="muted">— ${note}</span>` : ""}</li>`;
  const STEPS = [
   ["Prepare", "Bathe and wear clean clothes. Sit facing east or north. Do Āchamana (sipping water three times with the names of Vishnu) and a short Sankalpa — your intention for the puja."],
   ["Invite Him in the mind", "Recite the Bhagavan Manasa Puja, or simply picture Sri Hari seated in the lotus of your heart. The inner worship comes first; the outer worship follows it."],
   ["Abhisheka", "Pour clean water over the Shaligram while chanting ‘Om Namo Nārāyaṇāya’ or the Purusha Sukta. On Ekadashi, Purnima or your birth nakshatra, bathe Him in panchamrita — milk, curd, ghee, honey and sugar — and rinse with clean water after."],
   ["Dry and adorn", "Wipe gently with a soft cloth and apply chandan (sandalwood paste)."],
   ["Tulsi and flowers", "Offer Tulsi leaves — the one offering Vishnu puja cannot do without — and flowers. Yellow flowers and lotus are favoured."],
   ["Dhupa and deepa", "Offer incense and a ghee lamp."],
   ["Naivedya", "Offer sattvic vegetarian food, without onion or garlic, with a Tulsi leaf placed on it."],
   ["Ārati and japa", "Do ārati, then japa of ‘Om Namo Bhagavate Vāsudevāya’ (twelve syllables) or ‘Om Namo Nārāyaṇāya’ (eight syllables). Add the Vishnu Sahasranama when there is time."],
   ["Charanāmṛta", "Take the water of the abhisheka as charanāmṛta. The Puranas praise it as among the most purifying of all waters."]];
  const DIFFER = [
   ["How many to keep", "Folk rules vary; some say not to keep exactly two. There is no one scriptural rule — follow your family or guru."],
   ["Akshata (raw rice)", "Many traditions do not offer akshata to Vishnu or the Shaligram."],
   ["Who may worship", "Some orthodox Smarta lineages restrict who may touch the Shaligram. Gaudiya and Sri Vaishnava traditions, and most teachers today, welcome any sincere devotee."],
   ["Tulsi leaves", "Pluck them the day before — not on Ekadashi or Dwadashi, and never after sunset."]];
  return pagehead("Vishnu Puja","Shaligram Puja","The Shaligram is Vishnu Himself, self-manifest in a stone from the Gandaki river. How it is worshipped at home, day by day — and the Manasa Pujas of Adi Shankaracharya to begin with.") +
  sec("Begin in the mind — Bhagavan Manasa Puja", "The Vishnu equivalent of the Shiva Manasa Puja: Krishna invited into the lotus of the heart and worshipped there, offering by offering. It is attributed to Adi Shankaracharya, though not every collection of his works includes it.",
    PREP() + `<div class="pair"><div>${verse("hṛdambhoje kṛṣṇaḥ sajalajaladaśyāmalatanuḥ sarojākṣaḥ sragvī mukuṭakaṭakādyābharaṇavān | śaradrākānāthapratimavadanaḥ śrīmuralikāṃ vahan dhyeyo gopīgaṇaparivṛtaḥ kuṅkumacitaḥ || 1 ||",
      "In the lotus of the heart meditate on Krishna — dark as a rain-filled cloud, lotus-eyed, garlanded, wearing crown and bracelets, his face like the full moon of autumn, holding the flute, surrounded by the gopis, marked with kumkum.", "", "Bhagavan Manasa Puja · verse 1")}
      <p class="muted small">The full text: <a href="https://sanskritdocuments.org/doc_z_misc_shankara/bhagavanmAnasapUjA.html" target="_blank" rel="noopener">sanskritdocuments.org</a>.</p></div>
      <div class="recs" style="grid-template-columns:1fr">${BHAGAVAN_MANASA.map(rec).join("")}</div></div>`, "manasa") +
  sec("The other Manasa Pujas", "Shiva Manasa Puja is Adi Shankaracharya's. The Devi Manasa Puja you know is from Uma Sahasram, by Kavyakantha Ganapati Muni.",
    `<div class="recs">${r("Ysuyboc0fnw","Shiva Manasa Puja","Uma Mohan")}${r("_uJkYMlxCxU","Shiva Manasa Pooja","Sooryagayathri","5:25")}${r("zukqadAe9N8","Shiv Manas Stotra","Madhvi Madhukar Jha","4:21")}${r("kC2vqV9wt2g","Shiv Manas Puja","Pujya Rameshbhai Oza","5:37")}${r("SD-PaDDTnm4","Manasa Puja — Uma Sahasram","Harini Rao")}</div>`, "others") +
  sec("What a Shaligram is", "", `<p class="callout" style="margin-bottom:var(--s5)">A Shaligram needs no prana-pratishtha. It is worshipped as Vishnu Himself.</p>
    <ol class="steps"><li>Once daily worship begins, do not let it stop. A short puja every day is better than a long one now and then.</li>
    <li>Keep Him on a cloth, a plate or a small throne — never on the bare floor — and rest Him on a Tulsi leaf.</li>
    <li>Tulsi is essential. Vishnu puja without Tulsi is held to be incomplete.</li></ol>`, "what") +
  sec("Daily puja, step by step", "Shodashopachara in a form a householder can keep every day — fifteen to thirty minutes.",
    BEFORE + `<p><a class="dl" href="${PUJA_PDF}" download><b>Download — Dainik Shaligram Puja</b> <span class="muted">(PDF, one page: the daily puja with the Nakshatramala Stotram, a short sankalpa, and what to do when rushed or travelling)</span></a></p>`  + `<ol class="steps">${STEPS.map(([h, p]) => `<li><span><b>${h}.</b> ${linkify(p)}</span></li>`).join("")}</ol>`, "steps") +
  sec("Where traditions differ", "Follow the custom of your family or your guru.",
    `<details class="fast" open><summary>Points on which the sources disagree</summary><dl>${DIFFER.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></details>`, "differ") +
  sec("Special days", "", `<ol class="steps"><li><span><b>Ekadashi</b> — panchamrita abhisheka and fasting.</span></li><li><span><b>The month of Kartika</b> — a lamp before the Shaligram every evening.</span></li><li><span><b>Tulsi–Shaligram Vivah</b> — on Kartika Shukla Ekadashi or Dwadashi, Tulsi is married to the Shaligram.</span></li></ol>`, "days") +
  sec("What Jyotish says", "", `<p style="max-width:var(--measure)">No well-known Jyotishi — classical or modern, B. V. Raman included — has set down a step-by-step Shaligram puja that could be found. The classical texts, Brihat Parashara Hora Shastra among them, prescribe worship of Vishnu and his avatars as remedies for the grahas, and leave the method of worship to the Agamas. Sanjay Rath's <i>Vedic Remedies in Astrology</i> gathers remedies from the sacred literature, but whether it covers the Shaligram could not be confirmed.</p>
    <p style="max-width:var(--measure)">The usual way to bring the chart in: choose the day — Wednesday, Thursday or Ekadashi — and the mantra, by the graha that needs help. The steps of the puja stay the same.</p>`, "jyotish") +
  sec("Sources", "The steps on this page follow these texts. The Puranas and the Hari Bhakti Vilasa are the authorities; the web pages are practical guides.",
    `<ul class="srcs">
      ${src("Hari Bhakti Vilāsa", "Gopala Bhatta Goswami. Chapter 5 deals at length with the Shaligram — the fullest single source.")}
      ${src("Padma Purana and Skanda Purana", "the Shaligram Māhātmya sections.")}
      ${src("Brahmavaivarta Purana", "the story of Tulsi and the Shaligram.")}
      ${src("Nitya Grantha of Sri Ramanuja", "the basis of Sri Vaishnava Tiruvārādhanam, daily worship at home.")}
      ${src("Nitya Karma Puja Prakash", "Gita Press, Gorakhpur. A practical Hindi manual of shodashopachara puja.")}
      ${src("Bhagavan Manasa Puja — full text", "sanskritdocuments.org", "https://sanskritdocuments.org/doc_z_misc_shankara/bhagavanmAnasapUjA.html")}
      ${src("Sri Krishna Manasa Puja", "Hindupedia, with translation and a note on its attribution", "https://hindupedia.com/en/Sri_Krishna_manasa_puja")}
      ${src("Saligram", "Wikipedia", "https://en.wikipedia.org/wiki/Saligram")}
      ${src("Vedic Remedies in Astrology", "Sanjay Rath, Sagar Publications", "https://www.exoticindia.com/book/details/vedic-remedies-in-astrology-idj596")}
      ${src("Shaligram Pooja Vidhi — a beginner's guide", "Nepa Rudraksha", "https://nepalirudraksha.com/blogs/blog/the-ultimate-beginners-guide-to-worshipping-shaligram-shaligram-pooja-vidhi-by-nepa-rudraksha")}
      ${src("How to worship the Shaligram stone", "Hindu Blog", "https://www.hindu-blog.com/2024/11/how-to-worship-shaligram-stone-in.html")}
    </ul>`, "sources");
};

/* ---------------- router ---------------- */
const BIND = {
  graha: () => { const s = $("#kg-sign"); if (s){ s.onchange = renderKetu; renderKetu(); } const g = G[location.hash.split("/")[1] || ""]; bindDeities(g ? g.hue : ""); },
  badhaka: () => { $$('input[name="bfrom"]').forEach(r => r.onchange = () => { const st = store.get("badhaka", {}); st.from = r.value; store.set("badhaka", st); renderBadhaka(); }); renderBadhaka(); },
  special: bindTapas,
  jukebox: bindJukebox,
  vaastu: bindVaastu,
  maraka: () => { const s = $("#m-lagna"); if (s){ s.onchange = renderMaraka; renderMaraka(); } }
};
function route(){
  const [v, a, b] = (location.hash.replace(/^#/,"") || "home").split("/");
  const fn = V[v] || V.home;
  const main = $("#view");
  main.innerHTML = fn(a ? decodeURIComponent(a) : undefined);
  $("#nav").innerHTML = NAV.map(x => {
    if (!x) return `<span class="sep" aria-hidden="true"></span>`;
    const on = x[0]===v || (x[0]==="navagraha" && (v==="graha" || v==="grahas"));
    const link = `<a href="#${x[0]}"${on ? ' aria-current="page"' : ""}>${x[1]}</a>`;
    if (x[0] !== "navagraha") return link;
    return `<span class="ndrop">${link}<button type="button" class="ncaret" aria-expanded="false" aria-controls="gmenu" aria-label="Show the nine grahas"></button>
      <span class="gmenu" id="gmenu"><a href="#navagraha"${v==="navagraha"||v==="grahas" ? ' aria-current="page"' : ""}>Navagraha — all nine</a>${GRAHAS.map(g => `<a href="#graha/${g.id}" style="--h:${g.hue}"${v==="graha" && a===g.id ? ' aria-current="page"' : ""}><span class="glyph">${g.gl}</span>${esc(first(g.n))}</a>`).join("")}</span></span>`;
  }).join("");
  /* the guideline above every section that holds a mantra, stotra or chant */
  if (BIND[v]) BIND[v]();
  hydrate(main);
  /* #special/papa or #graha/surya/tapas jump to that part of the page */
  const target = v === "graha" ? b : v === "daily" ? (a || "daily") : a, el = target && document.getElementById(target);
  const jump = () => { el.scrollIntoView(); window.scrollBy(0, -(($(".mast") || {}).offsetHeight || 110) - 16); };
  /* again once the Devanagari has been added above the target, which pushes it down */
  if (el) { jump(); requestAnimationFrame(() => requestAnimationFrame(jump)); setTimeout(jump, 350); } else window.scrollTo(0,0);
  $("#navt").checked = false;
}
/* after the Devanagari pass: Roman lines of shlokas in plain spelling */
window.AUTOLINK = root => { $$(".sk .rom", root).forEach(r => { if (!r.dataset.p){ r.dataset.p = "1"; r.textContent = plainVerse(r.textContent); } }); hydrate(root); };
window.addEventListener("hashchange", route);
function applyTheme(t){ if (t) document.documentElement.setAttribute("data-theme", t); }
applyTheme(store.get("theme", null));
/* the Grahas drop-down: hover or the caret on wide screens; always open inside the phone menu */
function bindGrahaMenu(){
  const nav = $("#nav"), wide = () => matchMedia("(min-width:901px)").matches, dd = () => $(".ndrop", nav);
  const open = on => { const d = dd(); if (!d) return; d.classList.toggle("open", on); $(".ncaret", d).setAttribute("aria-expanded", on);
    if (on && wide()) { const m = $(".gmenu", d), rr = d.getBoundingClientRect(); m.style.top = rr.bottom + "px"; m.style.left = Math.max(8, Math.min(rr.left, innerWidth - m.offsetWidth - 8)) + "px"; } };
  nav.addEventListener("mouseover", e => { if (wide() && e.target.closest(".ndrop")) open(true); });
  nav.addEventListener("mouseout", e => { const d = dd(); if (wide() && d && !d.contains(e.relatedTarget)) open(false); });
  nav.addEventListener("click", e => { if (e.target.closest(".ncaret")) open(!dd().classList.contains("open")); else if (e.target.closest(".gmenu a")) open(false); });
  nav.addEventListener("focusout", e => { const d = dd(); if (d && !d.contains(e.relatedTarget)) open(false); });
  nav.addEventListener("scroll", () => open(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") open(false); });
  document.addEventListener("click", e => { if (!e.target.closest(".ndrop")) open(false); });
}
/* the salutation to the Guru: Sanskrit, then its sound, then its meaning, in turn. Pauses on hover. */
function rotateInvocation(){
  const ps = $$(".inv-rot p"); if (ps.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let i = 0, paused = false; const box = $(".invocation");
  box.addEventListener("mouseenter", () => paused = true); box.addEventListener("mouseleave", () => paused = false);
  setInterval(() => { if (paused || document.hidden) return; ps[i].classList.remove("on"); i = (i + 1) % ps.length; ps[i].classList.add("on"); }, 6000);
}
/* go to top / go to bottom */
function bindJump(){
  const up = $("#jump-top"), down = $("#jump-bottom"); if (!up) return;
  const set = () => { const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    up.hidden = y < 400; down.hidden = max < 400 || y > max - 400; const m = $(".mast"); if (y > 140) m.classList.add("scrolled"); else if (y < 20) m.classList.remove("scrolled"); };
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  up.onclick = () => scrollTo({top:0, behavior:smooth});
  down.onclick = () => scrollTo({top:document.documentElement.scrollHeight, behavior:smooth});
  addEventListener("scroll", set, {passive:true}); addEventListener("resize", set); addEventListener("hashchange", () => setTimeout(set, 50)); set();
}
document.addEventListener("DOMContentLoaded", () => {
  $("#logo").innerHTML = mandala(30, true);
  bindJump(); rotateInvocation();
  bindGrahaMenu();
  /* Light → Dim → Dark, and round again; the button names the theme in use */
  const THEMES = ["light","dim","dark"], NAMES = {light:"Light", dim:"Dim", dark:"Dark"};
  const curTheme = () => document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const showTheme = () => { const c = curTheme(); $("#theme").textContent = NAMES[c]; $("#theme").setAttribute("aria-label", `Theme: ${NAMES[c]}. Switch to ${NAMES[THEMES[(THEMES.indexOf(c)+1)%3]]}`); };
  $("#theme").onclick = () => { const nx = THEMES[(THEMES.indexOf(curTheme())+1)%3]; document.documentElement.setAttribute("data-theme", nx); store.set("theme", nx); showTheme(); };
  showTheme();
  route();
});
})();
