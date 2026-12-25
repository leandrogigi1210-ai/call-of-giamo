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

// ---- the crown opens onto the film ----
const film = $('#film'), video = $('#video'), gat = $('#gat');
function opent() { const r = film.getBoundingClientRect(), q = klem(-r.top / (r.height - innerHeight)), a = klem(q / .72), z = Math.pow(26, a * a); gat.style.transform = `scale(${z})`; gat.style.visibility = a >= 1 ? 'hidden' : ''; $('#filmkop').style.opacity = 1 - klem(q * 3.2 - .35); }
addEventListener('scroll', opent, { passive: true }); addEventListener('resize', opent); opent();
let start = !rustig; const speel = $('#speel'); speel.hidden = start; speel.onclick = () => { start = true; video.play(); }; video.onplay = () => { speel.hidden = true; };
new IntersectionObserver(l => { if (!l[0].isIntersecting) video.pause(); else if (start) video.play().catch(() => { speel.hidden = false; }); }).observe(film);

// ---- weapons: 36 pictures around each one, turned by dragging, arrow keys or scrolling ----
const WAPEN = [['omen_g', 'King Giamo', 'Rood, zwart en een gouden kroon om de loop. Mythisch.'], ['phantom_x', 'Lady Chupa', 'Demonentanden onder de loop. Het wapen van Chupa.'], ['saw_nomad', 'Hellmouth', 'Een machinegeweer met een bek vol tanden en stekels op zijn rug.'], ['mors47', 'Inferno Wyrm', 'De loop is een drakenkop, en die kijkt je aan.'], ['longbow50', 'Longbow .50', 'Zware sniper. Eén goed schot is genoeg.'], ['vk9_wolf', 'VK-9 Wolf', 'Hier begin je mee, en veel spelers blijven erbij.']];
const cv = $('#wapen'), cx = cv.getContext('2d'), rek = {}; let wapen = '', stand = 4, snel = 0, getekend = '';
const laad = id => rek[id] ??= Array.from({ length: 36 }, (_, i) => { const m = new Image(); m.src = `gun_${id}_${String(i).padStart(2, '0')}.webp`; return m; });
function wapenPas() { const e = $('#wapennaam'); e.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(e); e.style.fontSize = Math.min(innerWidth * .96 / r.getBoundingClientRect().width * 100, innerHeight * .4) + 'px'; }
function pakWapen(id) { wapen = id; const [, n, z] = WAPEN.find(w => w[0] === id); $('#wapennaam').textContent = n; $('#wapenzin').textContent = z; cv.setAttribute('aria-label', n + ' draaien'); $$('#wapenlijst button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === id)); laad(id); snel = rustig ? 0 : .55; wapenPas(); }
WAPEN.forEach(([id, n]) => { const li = el('li'), b = el('button'), i = el('img'); b.type = 'button'; b.dataset.w = id; i.src = `gun_${id}_00.webp`; i.loading = 'lazy'; i.alt = ''; b.append(i, n); b.onclick = () => pakWapen(id); li.append(b); $('#wapenlijst').append(li); });
let sleep = null, wapenZicht = false; cv.onpointerdown = e => { sleep = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (sleep == null) return; const d = (e.clientX - sleep) / cv.clientWidth * 40; sleep = e.clientX; stand += d; snel = d * .6; }; cv.onpointerup = cv.onpointercancel = () => sleep = null;
cv.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { stand += d; e.preventDefault(); } };
let vorigY = scrollY; function draaiWapen() { if (!wapenZicht) return; requestAnimationFrame(draaiWapen); if (sleep == null) { stand += snel; snel *= .95; if (!rustig) stand += (scrollY - vorigY) * .006; } vorigY = scrollY; const n = ((Math.round(stand) % 36) + 36) % 36, k = wapen + n, m = rek[wapen][n]; if (k !== getekend && m.complete && m.naturalWidth) { getekend = k; cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(m, 0, 0, cv.width, cv.height); cv.setAttribute('aria-valuenow', n); } }
new IntersectionObserver(l => { const z = l[0].isIntersecting; if (z && !wapen) pakWapen('omen_g'); if (z && !wapenZicht) { wapenZicht = true; vorigY = scrollY; draaiWapen(); } wapenZicht = z; }, { rootMargin: '60% 0px' }).observe($('#wapens')); addEventListener('resize', () => wapen && wapenPas());

// ---- modes, names and descriptions as they are in the game ----
const MODI = [['Clutch Kings Resurgence', 'Spring uit het vliegtuig, loot, koop en overleef. Zolang je squad leeft, kom je terug.'], ['Team Deathmatch', 'Schakel het vijandelijke team uit.'], ['Zombies', 'Overleef samen steeds zwaardere golven.'], ['Search & Destroy', 'Plaats of ontmantel de bom. Geen respawns.'], ['Free For All', 'Ieder voor zich.'], ['Gun Game', 'Elke kill een ander wapen. Twintig wapens, het laatste is je mes.'], ['Titan', 'Eén speler is de Titan. Versla hem en word het zelf.'], ['Clutch Kings Solo', 'Dertig spelers, één leven, één winnaar.'], ['Domination', 'Verover en houd drie zones.'], ['Moonwalk', 'Lage zwaartekracht, hoge snelheid.'], ['Infected', 'Overlevenden tegen geïnfecteerden met messen.'], ['Sniper 1v1', 'Jij tegen één tegenstander, alleen snipers. Eerste met vijf rondes wint.'], ['Kill Confirmed', 'Raap dog tags op om te scoren.'], ['Hardpoint', 'Bezet de roterende zone.'], ['Blades Only', 'Geen kogels. Alleen messen en snelheid.'], ['Capture The Flag', 'Breng de vijandelijke vlag naar je basis.'], ['Bounty', 'Hoe langer iemand leeft, hoe meer punten hij waard is.'], ['Weapon Roulette', 'Iedereen krijgt om de 30 seconden een nieuw wapen.'], ['One in the Chamber', 'Eén kogel, één kill. Drie levens.'], ['Clutch 2v2', 'Twee tegen twee, zelfde wapens, geen respawns.'], ['Hardcore', 'Weinig leven, geen herstel. Elke kogel telt.'], ['Last Man Standing', 'Eén leven, krimpende zone. De laatste wint.'], ['Headhunter', 'Alleen headshots en messen doen schade.'], ['Snipers Only', 'Alleen sniper rifles.'], ['Headquarters', 'Verover het HQ. Verdedigers respawnen niet.'], ['Frontline', 'Team Deathmatch met vaste basissen.'], ['Practice Range', 'Oefen zonder druk op stilstaande doelen.']];
const toonMode = b => { $$('#modilijst button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#modezin').textContent = MODI[b.dataset.i][1]; $('#modezin').dataset.n = MODI[b.dataset.i][0]; };
MODI.forEach(([n], i) => { const li = el('li'), b = el('button', n); b.type = 'button'; b.dataset.i = i; b.onclick = b.onfocus = () => toonMode(b); b.onpointerenter = e => { if (e.pointerType === 'mouse') toonMode(b); }; li.append(b); $('#modilijst').append(li); }); toonMode($('#modilijst button'));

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
    $('#iphone').href = v.iphone.url; $('#iphone small').textContent = `${v.iphone.versie}, ${v.iphone.grootte}`; $('#ios').replaceChildren();
    ['Tik op de knop iPhone om de game te downloaden. Installeren gaat via een computer, dat moet van Apple. Download hem dus het liefst meteen daar.', 'Sluit je iPhone aan met een kabel. Open Sideloadly, sleep het bestand erin en log in met je eigen Apple ID.', 'Zet op je iPhone de ontwikkelaarsmodus aan en vertrouw je Apple ID bij Instellingen, Algemeen, VPN en apparaatbeheer.', 'Na zeven dagen moet je dit herhalen. Je account in het spel blijft bestaan.'].forEach(t => $('#ios').append(el('li', t)));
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
$('#android').addEventListener('click', () => gestart(/Android/.test(navigator.userAgent) ? 'Open het bestand als het binnen is. Vraagt je telefoon om toestemming, sta installeren dan toe.' : 'Dit bestand is voor een Android-telefoon. Sneller: scan de code met je telefoon en download het daar.'));
$('#iphone').addEventListener('click', e => { toon('iphone'); if ($('#iphone').getAttribute('href') === '#zo') { e.preventDefault(); $('#zo').scrollIntoView({ behavior: rustig ? 'auto' : 'smooth' }); return; } gestart('Zet het bestand op je iPhone met Sideloadly. De stappen staan op deze pagina bij Zo zet je hem erop.'); });
$('#sluit').onclick = () => $('#gestart').classList.remove('op');

// ---- admin: the server links are encrypted with the password; nothing here knows it ----
const beheer = $('#beheer'), b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
$('#beheerknop').onclick = () => { beheer.showModal(); $('#code').focus(); }; $('#beheerdicht').onclick = () => beheer.close();
beheer.addEventListener('close', () => { $('#code').value = ''; $('#codefout').textContent = ''; $('#slot').hidden = false; $('#serverlinks').hidden = true; $('#serverlinks').replaceChildren(); });
$('#beheerform').addEventListener('submit', async e => {
  e.preventDefault(); const k = $('#open'); if (k.disabled) return; k.disabled = true; k.textContent = 'Even kijken'; $('#codefout').textContent = '';
  try {
    const r = await fetch('beheer.json', { cache: 'no-cache' }); if (!r.ok) throw 'net'; const d = await r.json(), S = crypto.subtle;
    const key = await S.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(d.salt), iterations: d.n }, await S.importKey('raw', new TextEncoder().encode($('#code').value), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    let t; try { t = await S.decrypt({ name: 'AES-GCM', iv: b64(d.iv) }, key, b64(d.data)); } catch { throw 'code'; }
    const l = JSON.parse(new TextDecoder().decode(t)); $('#serverlinks').replaceChildren(...[['android', 'Server voor Android'], ['iphone', 'Server voor iPhone']].map(([n, naam]) => { if (!l[n]) return el('p', naam + ' komt nog.'); const a = el('a', naam); a.href = l[n].url; a.append(el('small', 'Versie ' + l[n].versie)); return a; })); $('#slot').hidden = true; $('#serverlinks').hidden = false; $('#serverlinks a')?.focus();
  } catch (x) { $('#codefout').textContent = x === 'code' ? 'Dat wachtwoord klopt niet.' : 'De links laden niet. Kijk of je internet hebt en probeer het opnieuw.'; $('#code').select(); }
  k.disabled = false; k.textContent = 'Openen';
});
