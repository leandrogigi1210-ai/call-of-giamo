import { sprong } from './sprong.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], klem = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), rustig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const iphone = /iPhone|iPod|iPad/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, OPSLAG = 'leandrogigi1210-ai/call-of-giamo';
const el = (n, t) => { const e = document.createElement(n); if (t != null) e.textContent = t; return e; };

// ---- the jump ----
const kreten = $$('.kreet').map(e => ({ e, v: +e.dataset.v, t: +e.dataset.t })), meter = $('#hoogte b'), getal = new Intl.NumberFormat('nl-BE');
const gelukt = sprong($('#doek'), { rustig, naFrame({ p, H, hart }) {
  const z = $('#zegel'); if (hart) { z.style.transform = `translate(${hart.x}px,${hart.y}px) scale(${hart.r / 50 * .86})`; z.style.opacity = hart.alfa; } else z.style.opacity = 0;
  const los = klem(p / .13); $('#naam').style.transform = `translateY(${-los * los * 55}vh) scale(${1 - los * .35})`; $('#naam').style.opacity = 1 - klem((los - .45) / .5);
  for (const k of kreten) { const q = (p - k.v) / (k.t - k.v), a = klem(q * 4) * klem((1 - q) * 4); k.e.style.opacity = a; k.e.style.visibility = a ? 'visible' : 'hidden'; if (a) k.e.style.transform = `scale(${.72 * Math.pow(2.1, q)})`; }
  $('#hoogte').style.opacity = klem((p - .24) / .04) * klem((.9 - p) / .04); meter.textContent = getal.format(Math.max(0, Math.round((H - 7) * 2.4)));
} });
if (!gelukt) { $('.sprong').style.height = '100svh'; $('#zegel').style.transform = 'translate(50vw,34vh) scale(2.4)'; }

// ---- operators ----
const WIE = [['fenrax', 'Fenrax'], ['reaper', 'Pale Reaper'], ['chupa', 'Chupa'], ['giamo', 'Giamo'], ['giamo_shogun', 'Giamo Shogun'], ['ringmaster', 'Ringmaster Rot'], ['widow', 'Widow Ash'], ['ronin', 'Neon Ronin']], groot = $('#grootnaam');
function pas() { groot.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(groot); groot.style.fontSize = Math.min(innerWidth * .95 / r.getBoundingClientRect().width * 100, innerHeight * .42) + 'px'; }
function kies(b) { if (b.getAttribute('aria-pressed') === 'true') return; $$('#rij button').forEach(x => x.setAttribute('aria-pressed', x === b)); groot.textContent = b.getAttribute('aria-label'); pas(); }
WIE.forEach(([id, naam]) => { const b = el('button'), i = el('img'); b.type = 'button'; b.setAttribute('aria-label', naam); b.setAttribute('aria-pressed', id === 'giamo'); i.src = `op_${id}.webp`; i.alt = ''; b.append(i); b.onclick = b.onfocus = () => { kies(b); if (innerWidth <= 760) $('#rij').scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - innerWidth / 2, behavior: rustig ? 'auto' : 'smooth' }); }; b.onpointerenter = e => { if (e.pointerType === 'mouse') kies(b); }; $('#rij').append(b); });
const rij = $('#rij'); rij.addEventListener('scroll', () => { const m = rij.scrollLeft + innerWidth / 2; kies($$('#rij button').reduce((a, b) => Math.abs(b.offsetLeft + b.offsetWidth / 2 - m) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - m) ? b : a)); }, { passive: true });
const midden = () => { const b = $('#rij [aria-pressed=true]'); rij.scrollLeft = b.offsetLeft + b.offsetWidth / 2 - innerWidth / 2; pas(); }; midden(); document.fonts?.ready.then(midden); addEventListener('resize', pas);

// ---- maps ----
const KAART = [['giamo_island', 'Giamo Island'], ['chupa_city', 'Chupa City'], ['urban_chaos', 'Centrum'], ['desert_strike', 'Woestijn'], ['blackout', 'Blackout'], ['frozen_front', 'Poolbasis'], ['night_city', 'By Night'], ['military_base', 'Kazerne'], ['island_war', 'Eiland'], ['high_rise', 'Toren'], ['giamo_yard', 'Yard'], ['giamo_villa', 'Villa'], ['giamo_arena', 'Arena'], ['giamo_depot', 'Depot'], ['giamo_kade', 'Kade'], ['giamo_bazaar', 'Bazaar'], ['giamo_steeg', 'Steeg'], ['giamo_tempel', 'Tempel'], ['giamo_fabriek', 'Fabriek'], ['giamo_kamp', 'Kamp']];
let nuMap = ''; function toonMap(id) { if (nuMap === id) return; nuMap = id; $$('#mapnamen button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === id)); const i = new Image(); i.onload = () => { if (nuMap === id) $('#kaart').src = i.src; }; i.src = `map_${id}.webp`; $('#kaart').alt = KAART.find(k => k[0] === id)[1]; }
KAART.forEach(([id, naam]) => { const li = el('li'), b = el('button', naam); b.type = 'button'; b.dataset.m = id; b.onclick = b.onfocus = () => toonMap(id); b.onpointerenter = e => { if (e.pointerType === 'mouse') toonMap(id); }; li.append(b); $('#mapnamen').append(li); }); toonMap('giamo_island');
if (matchMedia('(hover:none)').matches) { const o = new IntersectionObserver(l => l.forEach(x => x.isIntersecting && toonMap(x.target.dataset.m)), { rootMargin: '-58% 0px -38% 0px' }); $$('#mapnamen button').forEach(b => o.observe(b)); }

// ---- install steps ----
function toon(k) { $$('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); $$('[data-l]').forEach(l => l.hidden = l.dataset.l !== k); }
$$('[data-k]').forEach(b => b.onclick = () => toon(b.dataset.k)); if (iphone) toon('iphone');

// ---- everything that changes per release lives in versies.json; the count comes live from GitHub ----
const dag = d => new Date(d + 'T12:00').toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' });
fetch('versies.json', { cache: 'no-cache' }).then(r => r.json()).then(v => {
  if (v.android) { $('#android').href = v.android.url; $('#android small').textContent = `${v.android.versie}, ${v.android.grootte}`; }
  if (v.iphone) {
    if (!iphone) $('#iphone').href = v.iphone.url; $('#iphone small').textContent = iphone ? 'Bekijk hoe het werkt' : `${v.iphone.versie}, ${v.iphone.grootte}`; $('#ios').replaceChildren();
    ['Dit gaat via een computer, dat moet van Apple. Open deze pagina daar en klik onderaan op iPhone.', 'Sluit je iPhone aan met een kabel. Open Sideloadly, sleep het bestand erin en log in met je eigen Apple ID.', 'Zet op je iPhone de ontwikkelaarsmodus aan en vertrouw je Apple ID bij Instellingen, Algemeen, VPN en apparaatbeheer.', 'Na zeven dagen moet je dit herhalen. Je account in het spel blijft bestaan.'].forEach(t => $('#ios').append(el('li', t)));
  }
  v.updates.forEach(u => { const a = el('article'), k = el('div'), t = el('time', dag(u.datum)), l = el('ul'); t.dateTime = u.datum; k.append(el('h3', u.versie), t); u.punten.forEach(p => l.append(el('li', p))); a.append(k, l); $('#lijst').append(a); });
}).catch(() => $('#nieuw').remove());
function telOp(n) {
  const bak = $('#cijfers'); bak.replaceChildren(); bak.setAttribute('aria-label', getal.format(n)); const s = String(n); if (s.length > 3) bak.style.fontSize = `min(${95 / s.length}vw,58vh)`;
  const rol = [...s].map(c => { const h = el('span'), i = el('i'); for (let d = 0; d <= 9; d++) i.append(el('b', d)); h.append(i); bak.append(h); return [i, +c]; });
  $('#telzin').textContent = n === 0 ? 'keer gedownload. Wees de eerste.' : 'keer gedownload'; new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { rol.forEach(([i, c]) => i.style.transform = `translateY(${-c * 10}%)`); o.disconnect(); } }, { threshold: .4 }).observe(bak);
}
fetch(`https://api.github.com/repos/${OPSLAG}/releases?per_page=100`).then(r => r.ok ? r.json() : Promise.reject()).then(l => telOp(l.flatMap(r => r.assets).filter(a => /\.(apk|ipa)$/.test(a.name)).reduce((s, a) => s + a.download_count, 0))).catch(() => $('#teller').remove());

// ---- the two buttons ----
const gestart = t => { $('#uitleg').textContent = t; $('#gestart').classList.add('op'); };
$('#android').addEventListener('click', () => gestart('Open het bestand als het binnen is. Vraagt je telefoon om toestemming, sta installeren dan toe.'));
$('#iphone').addEventListener('click', e => { toon('iphone'); if ($('#iphone').getAttribute('href') === '#zo') { e.preventDefault(); $('#zo').scrollIntoView({ behavior: rustig ? 'auto' : 'smooth' }); return; } gestart('Zet het bestand op je iPhone met Sideloadly. De stappen staan op deze pagina bij Zo zet je hem erop.'); });
$('#sluit').onclick = () => $('#gestart').classList.remove('op');
