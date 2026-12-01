/* IAST (Roman) → Devanagari for every mantra on the site.
   The data keeps the Roman (IAST) text; Devanagari is generated at render time so both always match.
   - Dedicated mantra blocks (.sk / .sa) get a full Devanagari line above the Roman.
   - In running prose, quoted Sanskrit (‘…’) and unquoted ‘Om … Namaḥ/Svāhā/Phaṭ’ runs get an inline Devanagari rendering.
   English notes in parentheses, verse references (RV 3.62.5) and placeholders ([Name]) are left out of the Devanagari. */
(function(){
"use strict";
const V = {"a":"अ","ā":"आ","i":"इ","ī":"ई","u":"उ","ū":"ऊ","ṛ":"ऋ","ṝ":"ॠ","ḷ":"ऌ","ḹ":"ॡ","e":"ए","ai":"ऐ","o":"ओ","au":"औ"};
const M = {"a":"","ā":"ा","i":"ि","ī":"ी","u":"ु","ū":"ू","ṛ":"ृ","ṝ":"ॄ","ḷ":"ॢ","ḹ":"ॣ","e":"े","ai":"ै","o":"ो","au":"ौ"};
const C = {"kh":"ख","gh":"घ","ch":"छ","jh":"झ","ṭh":"ठ","ḍh":"ढ","th":"थ","dh":"ध","ph":"फ","bh":"भ",
  "k":"क","g":"ग","ṅ":"ङ","c":"च","j":"ज","ñ":"ञ","ṭ":"ट","ḍ":"ड","ṇ":"ण","t":"त","d":"द","n":"न",
  "p":"प","b":"ब","m":"म","y":"य","r":"र","l":"ल","v":"व","ś":"श","ṣ":"ष","s":"स","h":"ह","ḻ":"ळ"};
const VIR = "्";
const VK = Object.keys(V).sort((a,b)=>b.length-a.length), CK = Object.keys(C).sort((a,b)=>b.length-a.length);
const DIG = "०१२३४५६७८९";

function norm(s){
  return s.normalize("NFC")
    .replace(/r̥̄|ṝ/g,"ṝ").replace(/r̥/g,"ṛ").replace(/l̥/g,"ḷ")
    .replace(/ṁ/g,"ṃ").replace(/m̐/g,"ँ")
    .replace(/(\p{L})’(?=\p{L})/gu, "$1'");          /* avagraha typed as ’ (namo’stu) */
}

/* one Sanskrit word (lower-case IAST) → Devanagari */
function word(w){
  let out = "", pend = false, i = 0;
  while (i < w.length){
    let hit = null;
    for (const k of VK) if (w.startsWith(k, i)) { hit = ["v",k]; break; }
    if (!hit) for (const k of CK) if (w.startsWith(k, i)) { hit = ["c",k]; break; }
    if (hit && hit[0]==="v"){ out += pend ? M[hit[1]] : V[hit[1]]; pend = false; i += hit[1].length; continue; }
    if (hit && hit[0]==="c"){ if (pend) out += VIR; out += C[hit[1]]; pend = true; i += hit[1].length; continue; }
    const ch = w[i];
    if (ch === "ṃ"){ out += "ं"; pend = false; }
    else if (ch === "ḥ"){ out += "ः"; pend = false; }
    else if (ch === "ँ"){ out += "ँ"; pend = false; }
    else if (ch === "'"){ if (pend) out += VIR; out += "ऽ"; pend = false; }
    else if (ch === "-"){ /* compound joiner: keep the word together */ }
    else if (/[0-9]/.test(ch)){ if (pend) out += VIR; out += DIG[+ch]; pend = false; }
    else { if (pend) out += VIR; out += ch; pend = false; }
    i++;
  }
  if (pend) out += VIR;
  return out;
}

/* English words that never occur as Sanskrit words in IAST (Sanskrit 'no', 'me', 'so', 'he', 'te' deliberately absent) */
const STOP = new Set(("the of and to for with is in on at by from this that be your you all one who use used as or not if his her it its are was were which after before times also then than when where while into only each every other some any most more many yes do does done may can will would should must here there these those them they their our we she him has have had been being what why how about over under until again very just same such but an my us up out new till ends means gives brings remove removes weakness weaknesses protection evils person written fails tests syllable syllables daily recite recited chant chanted wear worship pray prayer give read form forms lord god goddess sun moon mars mercury jupiter venus saturn cf see etc common popular version reading ek").split(" "));
const WL = new Set("om oṃ tat sat tvam asi hari hare rama guru gurave namo namah sauh aim hrim srim klim gam ram ham yam vam lam so ham soham svaha phat hum".split(" "));
const DIA = /[āīūṛṝḷḹṃṁḥṅñṭḍṇśṣ]/i;

/* Spelling patterns that IAST Sanskrit never has inside one word — they mark English (or loose spellings such as 'Ganesha') */
const ENG_PAT = /sh|ee|oo|ou|ea|ie|io|oa|ue|ui|ua|oe|ae|ei|eu|w|[fqxz]|ck|ght|ed$|ing$|tion|'s$|n't$|[0-9]/;
function toks(s){
  return norm(s).replace(/[|।॥·…,;:!?.“”"()\[\]—–‘’]/g," ").split(/\s+/).filter(Boolean)
    .filter(t => !/^[0-9.\-]+$/.test(t) && !/^[A-Z]{2,}$/.test(t)).map(t => t.toLowerCase().replace(/^'+|'+$/g,""));
}
function engTok(t){ return STOP.has(t) || (!DIA.test(t) && !WL.has(t) && ENG_PAT.test(t)) || /[0-9]/.test(t); }
function sktScore(s){                      /* → [sanskrit tokens, english tokens, strict ok, loose ok] */
  const ts = toks(s); if (!ts.length) return [0,0,false,false];
  const eng = ts.filter(engTok).length;
  const strict = !eng && (ts.some(t => DIA.test(t)) || ts.every(t => WL.has(t)) || /\|/.test(s));
  return [ts.length - eng, eng, strict, strict || (!eng && ts.some(t => /^(om|oṃ)$/.test(t)))];
}
/* Is this stretch of Roman text Sanskrit? (used for quoted text in prose and parentheses inside mantras) */
function isSkt(s){ return sktScore(s)[2]; }

/* a Sanskrit phrase → Devanagari; acronyms, references and placeholders dropped */
/* Printed-text convention: a word ending in a consonant is joined to a following vowel-initial word
   (prapannam anuśādhi → प्रपन्नमनुशाधि), and a final r always joins (agnir mūrdhā → अग्निर्मूर्धा). */
const CONS_END = /[kgṅcjñṭḍṇtdnpbmyrlvśṣs]$/, VOW_START = /^[aāiīuūṛṝḷeo]/, SKT_TOK = /^[a-zāīūṛṝḷḹṃḥṅñṭḍṇśṣ'\-]+$/;
function shouldJoin(a, b){
  if (/^[A-Z]{2,}/.test(b) || /^[A-Z]{2,}/.test(a)) return false;
  const la = a.toLowerCase(), lb = b.toLowerCase().replace(/[…|।॥,;:.]+$/,"");
  if (!SKT_TOK.test(la) || !SKT_TOK.test(lb)) return false;
  if (/^(om|oṃ|auṃ)$/.test(la) || /^(om|oṃ|auṃ)$/.test(lb)) return false;
  if (/^'/.test(lb)) return true;                                  /* me 'nukāmaḥ → मेऽनुकामः */
  if (!CONS_END.test(la)) return false;
  return /r$/.test(la) || VOW_START.test(lb);
}
function phrase(s){
  s = norm(s).replace(/(\S+) (?=(\S+))/g, (m0, a, b) => shouldJoin(a, b) ? a : m0);
  return s.split(/(\s+|\|\||\||·|…|—|–|,|;|:)/).map(t => {
    if (!t) return "";
    if (/^\s+$/.test(t)) return " ";
    if (t === "||") return "॥";
    if (t === "|") return "।";
    if (/^(·|…|—|–|,|;|:)$/.test(t)) return t === "," || t === ";" || t === ":" ? "" : t;
    if (/^[A-Z]{2,}\.?$/.test(t)) return "\u0000";           /* RV, AV, VR … */
    if (/^[0-9][0-9.\-]*$/.test(t)) return "\u0000";          /* verse numbers */
    if (/[\[\]]/.test(t)) return t.replace(/\]([a-zāīūṛṃḥśṣṅñṭḍṇ\/]+)/gi, (m0, x) => "]" + x.split("/").map(word).join("/")).replace(/^([^\[]+)\[/, (m0, x) => word(x.toLowerCase()) + "[");  /* keep [Name] placeholders in Roman */
    let lw = t.toLowerCase().replace(/[‘’“”"!?.]/g,"").replace(/'+$/,"");
    if (/^(om|oṃ|auṃ|ॐ)$/.test(lw)) return "ॐ";
    if (/^'/.test(lw)) return "ऽ" + word(lw.replace(/^'+/,""));   /* me 'nukāmaḥ → मेऽनुकामः */
    return word(lw);
  }).join("").replace(/\u0000/g,"").replace(/\s+([।॥])/g," $1").replace(/\s{2,}/g," ").replace(/^\s*[·—–]\s*|\s*[·—–]\s*$/g,"").trim();
}

/* full text of a mantra block → Devanagari (drops English notes in brackets and English pieces) */
function block(s){
  s = norm(s).replace(/\[[A-Z]{2}[^\]]*\]/g,"");                  /* source tags */
  s = s.replace(/\([^()]*\)/g, " ");                              /* notes in brackets */
  s = s.replace(/\[[^\]]*\]/g, " ");                              /* [Name] placeholders */
  s = s.replace(/\b(e\.g\.|i\.e\.|cf\.|etc\.?)/g, " ");
  /* ' · ' separates alternative mantras; ' — ' usually separates a mantra from an English gloss */
  /* a piece wholly free of English is taken as mantra; otherwise only clearly Sanskrit parts are kept */
  const unlabel = x => x.replace(/^\s*[^:|]{1,40}:\s+/, "");     /* 'Inhale: …', 'Bīja: …', 'Saṃpuṭita: …' — headings, not mantra */
  return s.split(/\s+·\s+/).map(unlabel).map(big => {
    if (big.split(/\s+[—–]\s+|[,;]\s+/).every(x => sktScore(x)[3])) return phrase(big);
    return big.split(/\s+[—–]\s+/).map(unlabel).map(seg => {
    const subs = seg.split(/[,;]\s+/).map(x => [x, sktScore(x)]);
    if (subs.every(([,sc]) => sc[3])) return phrase(seg);
    const good = subs.filter(([,sc]) => sc[3]), gN = good.reduce((n,[,sc]) => n + sc[0], 0), bN = subs.filter(([,sc]) => !sc[3]).reduce((n,[,sc]) => n + sc[0] + sc[1], 0);
    if (good.length && gN >= bN) return good.map(([x]) => phrase(x)).join(", ");
    /* a mantra followed by an English gloss: keep the leading Sanskrit part if it is substantial */
    const lead = []; for (const sub of subs){ if (!sub[1][3]) break; lead.push(sub); }
    return lead.reduce((n,[,sc]) => n + sc[0], 0) >= 3 ? lead.map(([x]) => phrase(x)).join(", ") : "";
  }).filter(Boolean).join(" — "); }).filter(Boolean).join(" · ");
}

function toDeva(s){ return phrase(s); }

/* ---------- DOM ---------- */
const SKIP = "script,style,textarea,input,select,code,.dev,.dvn,.src,.sk,.sa,.prev,.nodev,.refs,.search,svg,button";
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c])); }

function fillBlocks(root){
  root.querySelectorAll(".sk:not(.prev):not([data-dv]), .sa:not([data-dv])").forEach(el => {
    el.setAttribute("data-dv","1");
    const c = el.cloneNode(true);
    c.querySelectorAll(".src, details, small").forEach(x => x.remove());
    const d = block(c.textContent);
    if (!d) return;
    const frag = document.createElement("span"); frag.className = "rom";
    while (el.firstChild && !(el.firstChild.nodeName === "DETAILS")) frag.appendChild(el.firstChild);
    const dv = document.createElement("span"); dv.className = "dvn"; dv.lang = "sa"; dv.textContent = d;
    el.insertBefore(frag, el.firstChild); el.insertBefore(dv, frag);
    /* meaning, unless a translation is already printed right after this block */
    const hasTr = el.nextElementSibling && el.nextElementSibling.classList.contains("tr");
    const mm = !hasTr && window.MEANING ? MEANING.meaningOf(c.textContent) : null;
    if (mm){ const me = document.createElement("span"); me.className = "mng"; me.innerHTML = "<b>Meaning</b>"; me.appendChild(document.createTextNode(mm)); frag.after(me); }
  });
}

/* quoted Sanskrit and unquoted Om-runs inside prose */
const QUOTE = /‘([^‘’]{2,400})’/g;
const OMRUN = /\b(?:Om|Oṃ)(?: [A-ZĀĪŪṚŚṢÑ][^\s,;.()—‘’:]*){1,16}/g;
/* a quoted single word is usually a technical term (‘Kriyā’), not a mantra — except a bīja (‘Vaṃ’, ‘Hrīṃ’) */
const worthIt = s => { const t = s.trim().split(/\s+/); return t.length > 1 || /^[^\s]{1,7}[ṃḥ]$/.test(t[0]) || /…$/.test(t[0]); };
function fillProse(root){
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode(n){
    if (!n.nodeValue || n.nodeValue.length < 3) return NodeFilter.FILTER_REJECT;
    if (!/[‘’]|O[mṃ] /.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
    if (n.parentElement && n.parentElement.closest(SKIP)) return NodeFilter.FILTER_REJECT;
    if (n.parentElement && n.parentElement.closest("[data-pv]")) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT; }});
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const t = n.nodeValue; const hits = [];
    let m; QUOTE.lastIndex = 0;
    while ((m = QUOTE.exec(t))) if (worthIt(m[1]) && isSkt(m[1])) hits.push([m.index, m.index + m[0].length, m[1]]);
    OMRUN.lastIndex = 0;
    while ((m = OMRUN.exec(t))) { const a = m.index, b = a + m[0].length; if (!hits.some(h => a < h[1] && b > h[0]) && isSkt(m[0], true)) hits.push([a, b, m[0]]); }
    if (!hits.length) return;
    hits.sort((x,y)=>x[0]-y[0]);
    let html = "", last = 0;
    hits.forEach(([a,b,s]) => {
      const d = phrase(s.replace(/\([^)]*\)/g," "));
      html += esc(t.slice(last, b));
      if (d && d !== "ॐ") html += `<span class="dvn inl" lang="sa">${esc(d)}</span>`;
      const mm = window.MEANING && (MEANING.lookup(s) || MEANING.auto(s));
      if (mm) html += `<span class="mi" tabindex="0" role="note" aria-label="Meaning: ${esc(mm)}" data-m="${esc(mm)}">ⓘ</span>`;
      last = b;
    });
    html += esc(t.slice(last));
    const span = document.createElement("span"); span.setAttribute("data-pv","1"); span.innerHTML = html;
    n.parentNode.replaceChild(span, n);
  });
}

function fill(root){ if (!root) return; try { fillBlocks(root); fillProse(root); } catch(e){ console.warn("translit", e); } }

/* script preference: both / deva / roman */
const MODES = ["both","deva","roman"], LABEL = {both:"अ+A", deva:"अ", roman:"A"};
function getMode(){ try { return localStorage.getItem("nv:script") || "both"; } catch(e){ return "both"; } }
function setMode(m){ document.documentElement.setAttribute("data-script", m); try { localStorage.setItem("nv:script", m); } catch(e){}
  const b = document.getElementById("scriptbtn"); if (b){ b.textContent = LABEL[m]; b.title = "Mantra script: " + ({both:"Devanagari + Roman", deva:"Devanagari only", roman:"Roman only"}[m]) + " (click to change)"; } }

window.DEVA = {toDeva, block, isSkt, fill, phrase};

document.addEventListener("DOMContentLoaded", () => {
  setMode(getMode());
  const b = document.getElementById("scriptbtn");
  if (b) b.onclick = () => setMode(MODES[(MODES.indexOf(getMode()) + 1) % MODES.length]);
  const view = document.getElementById("view");
  if (!view) return;
  let q = false;
  const run = () => { q = false; obs.disconnect(); try { if (window.WHY) window.WHY(view); } catch(e){ console.warn("why", e); } fill(view); try { if (window.AUTOLINK) window.AUTOLINK(view); } catch(e){ console.warn("autolink", e); } obs.observe(view, {childList:true, subtree:true}); };
  const obs = new MutationObserver(() => { if (!q){ q = true; setTimeout(run, 0); } });
  obs.observe(view, {childList:true, subtree:true});
  run();
});
})();
