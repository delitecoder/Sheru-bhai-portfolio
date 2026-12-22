const $ = id => document.getElementById(id)

/* ---------- content ---------- */
const assets = [['Real estate', 19400, 'var(--d1)'], ['Gold reserves', 11300, 'var(--d2)'], ['Jets and yachts', 6850, 'var(--d3)'], ['Luxury cars', 4120, 'var(--d4)'], ['Art and jewels', 3900, 'var(--d5)'], ['Cash and investments', 2680, 'var(--d6)']]
const story = [
  ['2009', 'The canteen boy', 'Washing steel plates for ₹40 a day, Sheru caught his reflection in a plate and promised it a better view.', '/lion_then.png', 'dark'],
  ['2012', 'The girl with the jasmine', 'Tara walked in with an ice cream and a smile. Sheru dropped nineteen plates. Worth every one.', '/tara.jpg', ''],
  ['2015', 'Rain, a bicycle, a promise', 'He rode through the monsoon to bring her a single flower. “One day, I will bring you the whole street.”', '', 'q'],
  ['2019', 'The first Rolls', 'A maroon Rolls-Royce. Plate: SHERU BHAI 004. The traffic stopped. So did his heart.', '/phantom.webp', ''],
  ['2023', 'The don walks in', 'White suit. Gold chain. Panther bodyguards. The room goes quiet before he even enters.', '/lionwalk.webp', ''],
  ['2026', 'Sheru Bhai', 'Tara, three little cubs and ₹48,250 Cr. Still washes his own plate. Then buys the restaurant.', '/lion.png', 'gold']
]
const buys = [
  ['Watch', 'Patek Philippe Grandmaster Chime', 'Won at auction against three sheikhs. He raised his paw once.', '₹78 Cr', '3 days ago'],
  ['Yacht', '90 m superyacht “Tara”', 'Cinema, helipad and a deck with its own waterfall.', '₹1,150 Cr', '9 days ago'],
  ['Jewel', '212-carat golden diamond', 'Now on his gold chain. The chain also got a bigger chain.', '₹340 Cr', '12 days ago'],
  ['Jet', 'Gulfstream G800 “Pride One”', 'Seats arrive pre-warmed. Meetings arrive pre-won.', '₹540 Cr', '17 days ago'],
  ['Island', 'Private island, Maldives', 'Bought on a Tuesday because the view reminded him of his first plate.', '₹920 Cr', '22 days ago'],
  ['Art', '“The Lion of Venice”, 1642', 'Obviously a lion. Obviously his.', '₹210 Cr', '28 days ago']
]
const cars = [
  ['Rolls-Royce Cullinan Black Badge', 'Plate: SHERU BHAI, gold coachline', '₹14 Cr', '600 hp', '5.2 s', '/car.png'],
  ['Rolls-Royce Phantom EWB', 'Maroon, plate SHERU BAI 004', '₹11 Cr', '563 hp', '5.1 s', '/phantom.webp'],
  ['Bugatti Chiron, Gold Edition', 'One of one', '₹38 Cr', '1,500 hp', '2.4 s'],
  ['Lamborghini Revuelto', 'White and gold', '₹9 Cr', '1,015 hp', '2.5 s'],
  ['Maybach S 680 Guard', 'Armoured, panther-approved', '₹15 Cr', '621 hp', '4.5 s'],
  ['Rolls-Royce Spectre', 'Silent, like his entrance', '₹8 Cr', '577 hp', '4.4 s'],
  ['Mahindra Thar, 1998', 'His first ride. Never sold.', 'Priceless', '63 hp', 'Eventually']
]
const estates = [
  ['Lion Palace', 'Mumbai · 14 acres', 'The golden-lit mansion with its own helipad. Where the entrance was filmed.', '/mansion.webp', ['62 rooms', '3 helipads']],
  ['Sky Den', 'Dubai · tower penthouse', 'Three floors and one elevator that only knows his name.', '', ['3 floors']],
  ['Tara Bagh', 'Munnar · 400 acres of tea', 'Where he proposed. The tea is infused with gold leaf.', '', ['400 acres']],
  ['Pride Island', 'Maldives · private', 'No roads. Just one very good bridge.', '', ['1 bridge']],
  ['Canteen No. 1', 'Kochi · the original', 'He bought it. Free meals, forever.', '', ['Free meals']],
  ['Savannah Estate', 'Kenya · 9,000 acres', 'The family home. Obviously.', '', ['9,000 acres']]
]

/* ---------- render ---------- */
const tk = ['Net worth ₹48,250 Cr', '7 cars, 1 plate', '6 estates', '₹12.4 Cr earned daily', 'The king never asks price']
$('ticker').innerHTML = [...tk, ...tk, ...tk, ...tk].map(t => `<span>${t}</span>`).join('')
const sum = assets.reduce((t, a) => t + a[1], 0); let off = 0
$('donut').innerHTML = assets.map(([, v, c]) => { const len = v / sum * 314.16, s = `<circle cx="60" cy="60" r="50" fill="none" style="stroke:${c}" stroke-width="18" stroke-dasharray="${len - 1.5} ${314.16 - len + 1.5}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`; off += len; return s }).join('')
$('legend').innerHTML = assets.map(([n, v, c]) => `<li><span style="--c:${c}">${n}</span><b>₹${v.toLocaleString('en-IN')} Cr</b></li>`).join('')
$('tl').innerHTML = story.map(([y, t, x, img, k]) => `<article class="tc ${k} rv"><div class="tm">${img ? `<img src="${img}" alt="" loading="lazy">` : `<q>${x.split('“')[1].replace('”', '')}</q>`}</div><div class="tb"><span class="ty">${y}</span><h3>${t}</h3><p>${x}</p></div></article>`).join('')
$('buyGrid').innerHTML = buys.map(b => `<article class="card rv"><div class="ct"><span class="chip">${b[0]}</span><small>${b[4]}</small></div><h3>${b[1]}</h3><p>${b[2]}</p><b class="price">${b[3]}</b></article>`).join('')
$('estateGrid').innerHTML = estates.map((e, i) => `<article class="est ${i ? '' : 'f'} rv">${e[3] ? `<img src="${e[3]}" alt="${e[0]}" loading="lazy">` : ''}<div class="eb"><small>${e[1]}</small><h3>${e[0]}</h3><p>${e[2]}</p><div class="facts">${e[4].map(f => `<span class="chip">${f}</span>`).join('')}</div></div></article>`).join('')

/* garage tabs */
const showCar = i => {
  const c = cars[i]
  $('gStage').innerHTML = `${c[5] ? `<img src="${c[5]}" alt="${c[0]}">` : `<div class="mono" aria-hidden="true">${c[0].split(' ')[0]}</div>`}<div class="gi"><h3>${c[0]}</h3><p>${c[1]}</p><dl><div><dt>Price</dt><dd>${c[2]}</dd></div><div><dt>Power</dt><dd>${c[3]}</dd></div><div><dt>0–100</dt><dd>${c[4]}</dd></div></dl></div>`
  document.querySelectorAll('#gList button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i) })
}
$('gList').innerHTML = cars.map((c, i) => `<li><button role="tab" data-i="${i}"><span>${c[0]}</span><b>${c[2]}</b></button></li>`).join('')
$('gList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) showCar(+b.dataset.i) })
showCar(0)

/* ---------- hero: the exact video, scrubbed by scroll ---------- */
const vid = $('seq'), hero = $('hero'), beats = [...document.querySelectorAll('[data-b]')], wins = [[0, .2], [.12, .45], [.7, 1]]
let target = 0, shown = 0, seeking = false
await new Promise(res => { if (vid.readyState >= 2) res(); else vid.addEventListener('loadeddata', res, { once: true }); setTimeout(res, 8000) })
vid.pause(); $('ldbar').style.width = '100%'; $('loader').classList.add('done')
vid.addEventListener('seeked', () => seeking = false)
function frame() {
  const max = hero.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, (scrollY - hero.offsetTop) / max))   // scroll read once per frame
  target = p
  shown += (p - shown) * (window.__capture ? 1 : .18)
  if (vid.duration && !seeking && Math.abs(vid.currentTime - shown * (vid.duration - .05)) > 1 / 96) { seeking = true; vid.currentTime = shown * (vid.duration - .05) }
  beats.forEach((b, k) => b.classList.toggle('on', p >= wins[k][0] && p <= wins[k][1]))
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

/* ---------- counters, meters, reveals, nav ---------- */
let extra = 3.2; setInterval(() => { extra += Math.random() * .4; $('delta').textContent = '₹' + extra.toFixed(1) + ' crore' }, 1500)
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return
  e.target.classList.add('in'); io.unobserve(e.target)
  if (e.target.id === 'worth') {
    const t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 2600); $('counter').textContent = Math.round(48250 * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f)
    document.querySelectorAll('.meter em').forEach(m => m.style.width = m.dataset.w + '%')
  }
}), { threshold: .15 })
document.querySelectorAll('.rv,#worth').forEach(el => io.observe(el))
const links = [...document.querySelectorAll('#menu a')]
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)) }), { rootMargin: '-45% 0px -50% 0px' })
links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) so.observe(s) })
$('burger').onclick = () => $('menu').classList.toggle('open'); $('menu').onclick = () => $('menu').classList.remove('open')

/* sound */
const au = new Audio('/audio.m4a'); au.loop = true
$('sound').onclick = () => { if (au.paused) au.play().then(() => { $('sound').textContent = 'Sound on' }).catch(() => {}); else { au.pause(); $('sound').textContent = 'Sound off' } }

/* theme picker */
const themes = [['emerald', '#0b2a21', '#e0b44c'], ['ruby', '#2a0a10', '#e8b84a'], ['obsidian', '#0a0806', '#d4a93c'], ['ivory', '#faf5e8', '#d4a93c'], ['sunrise', '#eca83c', '#1b0f05']]
const setTheme = t => { document.documentElement.dataset.theme = t; try { localStorage.setItem('sheru-theme', t) } catch {} document.querySelectorAll('#themes button').forEach(b => b.classList.toggle('on', b.dataset.t === t)) }
$('themes').innerHTML = themes.map(([t, a, b]) => `<button data-t="${t}" aria-label="${t} theme" title="${t}" style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></button>`).join('')
$('themes').onclick = e => { const b = e.target.closest('button'); if (b) setTheme(b.dataset.t) }
setTheme((() => { try { return localStorage.getItem('sheru-theme') } catch {} })() || 'emerald')
