(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = n => `assets/img/${n}.jpg`;
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/* ---------- Reveal on scroll ---------- */
const revealer = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); }
}), { threshold: .08 });
const reveal = root => $$('.reveal:not(.in)', root).forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`; revealer.observe(el);
});

/* ---------- Dialog ---------- */
const modal = $('#modal');
const openModal = html => { $('#modalBody').innerHTML = html; modal.showModal(); };
$$('dialog').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('.close') || e.target.closest('#modal a[href^="#"]')) d.close();
}));

/* ---------- Filter chips ---------- */
function chips(box, values, onPick) {
  box.innerHTML = values.map((v, i) => `<button type="button" aria-pressed="${!i}" data-v="${v}">${v}</button>`).join('');
  const pick = v => { $$('button', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); onPick(v); };
  box.addEventListener('click', e => e.target.dataset.v && pick(e.target.dataset.v));
  return pick;
}
const unique = i => list => ['All', ...new Set(list.map(x => x[i]))];

/* ---------- Programs ---------- */
function drawPrograms(cat) {
  const grid = $('#programGrid');
  grid.classList.toggle('filtered', cat !== 'All');
  grid.innerHTML = PROGRAMS.filter(p => cat === 'All' || p[1] === cat).map(([name, , pic, level, time, text]) => `
    <article class="program reveal"><img src="${img(pic)}" alt="${name}" loading="lazy">
      <h3>${name}</h3><div class="meta"><span>${level}</span><span>${time}</span></div><p>${text}</p>
      <button class="link" data-program="${name}">Explore program →</button></article>`).join('');
  reveal(grid);
}
const pickProgram = chips($('#programFilters'), unique(1)(PROGRAMS), drawPrograms);
drawPrograms('All');
$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  pickProgram(b.dataset.filter); b.blur(); closeMenu(); $('#programs').scrollIntoView();
}));

/* ---------- Trainers ---------- */
$('#trainerGrid').innerHTML = TRAINERS.map(([name, pic, role, spec, years], i) => `
  <article class="trainer reveal"><img src="${img(pic)}" alt="${name}, ${role}" loading="lazy">
    <div class="trainer-info"><h3>${name}</h3><p>${role}</p>
      <div class="more"><div><p>${spec} · ${years}</p><p class="social"><a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a><a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn</a></p></div></div>
      <button class="link" data-trainer="${i}">View profile →</button></div></article>`).join('');

/* ---------- Plans ---------- */
$('#planGrid').innerHTML = PLANS.map(([name, period, popular, perks]) => `
  <article class="plan reveal${popular ? ' popular' : ''}" data-card="${name}">
    ${popular ? '<span class="tag">Recommended</span>' : ''}
    <div><h3>${name}</h3><p>${period}</p></div><p class="price">Ask for price</p>
    <ul>${perks.map(p => `<li>${p}</li>`).join('')}</ul>
    <button class="btn btn-accent" data-plan="${name}">Join now</button></article>`).join('');
$('#compare').innerHTML = `<thead><tr><th>Feature</th>${PLANS.map(p => `<th>${p[0]}</th>`).join('')}</tr></thead><tbody>${
  COMPARE.map(([f, v]) => `<tr><th>${f}</th>${v.map(x => `<td>${x ? '✓<span class="skip">Included</span>' : '—'}</td>`).join('')}</tr>`).join('')}</tbody>`;

/* ---------- Facilities rail ---------- */
$('#rail').innerHTML = FACILITIES.map(([p, label]) => `<figure><img src="${img(p)}" alt="${label}" loading="lazy"><figcaption>${label}</figcaption></figure>`).join('');
$$('[data-rail]').forEach(b => b.addEventListener('click', () => $('#rail').scrollBy({ left: b.dataset.rail * 420, behavior: still ? 'auto' : 'smooth' })));

/* ---------- Schedule ---------- */
let day = (new Date().getDay() + 6) % 7;
const catSelect = $('#catSelect');
catSelect.innerHTML = unique(4)(SCHEDULE.flat()).map(c => `<option>${c}</option>`).join('');
function drawClasses() {
  const rows = SCHEDULE[day].filter(c => catSelect.value === 'All' || c[4] === catSelect.value);
  $('#classList').innerHTML = rows.map(([t, name, who, dur, cat]) => `
    <li><time>${t}</time><b>${name}</b><span>with ${TRAINERS[who][0]}</span><span>${dur}</span><span class="pill">${cat}</span></li>`).join('')
    || `<li><span></span><span>No ${catSelect.value.toLowerCase()} classes on ${DAYS[day]}. Try another day.</span></li>`;
}
const pickDay = chips($('#dayTabs'), DAYS, d => { day = DAYS.indexOf(d); drawClasses(); });
pickDay(DAYS[day]);
catSelect.addEventListener('change', drawClasses);

/* ---------- Before / after ---------- */
$('#stories').innerHTML = STORIES.map(([name, pic, time, win, quote]) => `
  <article class="story reveal"><div class="compare-img">
    <img src="${img(pic)}" alt="Demonstration after image" loading="lazy"><img class="before" src="${img(pic)}" alt="Demonstration before image" loading="lazy">
    <span class="lb">Before</span><span class="la">After</span><i></i>
    <input type="range" min="0" max="100" value="50" aria-label="Compare before and after for ${name}"></div>
    <h3>${name} · ${time}</h3><p><b>${win}</b></p><p>“${quote}”</p></article>`).join('');
$$('.compare-img input').forEach(r => r.addEventListener('input', () => r.parentElement.style.setProperty('--pos', r.value + '%')));

/* ---------- Testimonials carousel ---------- */
const track = $('#track'), dots = $('#dots');
track.innerHTML = TESTIMONIALS.map(([name, plan, pic, q]) => `
  <div class="slide"><blockquote><p>“${q}”</p><footer><img src="${img(pic)}" alt="" loading="lazy"><span><b>${name}</b><br>${plan}</span></footer></blockquote></div>`).join('');
let at = 0, paused = false;
const perView = () => innerWidth > 640 ? 2 : 1;
const pages = () => TESTIMONIALS.length - perView() + 1;
function go(n) {
  at = (n + pages()) % pages();
  track.style.transform = `translateX(-${at * 100 / perView()}%)`;
  dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Show testimonial ${i + 1}" aria-current="${i === at}" data-i="${i}"></button>`).join('');
}
dots.addEventListener('click', e => e.target.dataset.i && go(+e.target.dataset.i));
const car = $('#testimonials');
['pointerenter', 'focusin'].forEach(n => car.addEventListener(n, () => paused = true));
['pointerleave', 'focusout'].forEach(n => car.addEventListener(n, () => paused = false));
let sx = null;
track.addEventListener('pointerdown', e => sx = e.clientX);
addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(at + (e.clientX < sx ? 1 : -1)); sx = null; });
track.style.touchAction = 'pan-y';
addEventListener('resize', () => go(Math.min(at, pages() - 1)));
if (!still) setInterval(() => paused || go(at + 1), 6000);
go(0);

/* ---------- Gallery lightbox ---------- */
const lb = $('#lightbox');
let shot = 0;
$('#masonry').innerHTML = GALLERY.map(([p, label], i) => `<button class="reveal" data-shot="${i}" aria-label="Open ${label}"><img src="${img(p)}" alt="${label}" loading="lazy"></button>`).join('');
function show(i) {
  shot = (i + GALLERY.length) % GALLERY.length;
  const [p, label] = GALLERY[shot];
  $('#lbImg').src = img(p); $('#lbImg').alt = label; $('#lbCap').textContent = label;
}
$('.prev', lb).addEventListener('click', () => show(shot - 1));
$('.next', lb).addEventListener('click', () => show(shot + 1));
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(shot - 1); if (e.key === 'ArrowRight') show(shot + 1); });

/* ---------- Blog ---------- */
function drawPosts(cat) {
  const box = $('#posts');
  box.classList.toggle('filtered', cat !== 'All');
  box.innerHTML = POSTS.map((p, i) => [p, i]).filter(([p]) => cat === 'All' || p[1] === cat).map(([[title, c, pic], i]) => `
    <article class="post reveal"><img src="${img(pic)}" alt="" loading="lazy"><small>${c}</small><h3>${title}</h3>
    <button class="link" data-post="${i}">Read article →</button></article>`).join('');
  reveal(box);
}
chips($('#blogFilters'), unique(1)(POSTS), drawPosts);
drawPosts('All');

/* ---------- Contact details ---------- */
const tel = CONFIG.phone.replace(/[^+\d]/g, '');
const contactHtml = `<a href="tel:${tel}">${CONFIG.phone}</a><a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`;
$('#address').innerHTML = `<b>${CONFIG.address}</b>${contactHtml}`;
$('#footContact').innerHTML = contactHtml;
$('#hours').innerHTML = CONFIG.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join('');
$('#map').src = `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;
$('#whatsapp').href = waLink(`Hi ${CONFIG.name}, I would like to know more about membership.`);
$('#year').textContent = new Date().getFullYear();

/* ---------- Contact form ---------- */
const form = $('#contactForm'), select = $('#programSelect');
select.innerHTML = '<option value="">Choose one</option>' + [
  ['Programs', PROGRAMS.map(p => p[0])],
  ['Membership', PLANS.map(p => `${p[0]} membership`)],
  ['Consultation', ['Free fitness assessment', 'Consultation', 'Trainer consultation']]
].map(([g, list]) => `<optgroup label="${g}">${list.map(v => `<option>${v}</option>`).join('')}</optgroup>`).join('');

function ask(value) {
  select.value = value;
  select.removeAttribute('aria-invalid');
  if (modal.open) modal.close();
  $('#contact').scrollIntoView();
  $('#formStatus').textContent = `Selected: ${value}. Add your details below.`;
}
const check = el => {
  const ok = el.validity.valid && (!el.required || el.value.trim() !== '');
  el.setAttribute('aria-invalid', !ok);
  return ok;
};
form.addEventListener('input', e => e.target.hasAttribute('aria-invalid') && check(e.target));
form.addEventListener('submit', e => {
  e.preventDefault();
  const bad = $$('input,select,textarea', form).filter(el => !check(el));
  const status = $('#formStatus');
  if (bad.length) {
    status.textContent = 'Please check: ' + bad.map(el => el.closest('label').firstChild.textContent.trim().toLowerCase()).join(', ') + '.';
    return bad[0].focus();
  }
  const d = Object.fromEntries(new FormData(form));
  const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nInterest: ${d.program}\nPreferred time: ${d.time}\n\n${d.message}`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Gym enquiry: ' + d.program)}&body=${encodeURIComponent(body)}`;
  status.innerHTML = `Your email app should open. Press send there, or <a href="${waLink(body)}" target="_blank" rel="noopener"><u>send it on WhatsApp</u></a>.`;
});
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const field = $('#news'), status = $('.status', e.target);
  if (!check(field)) { status.textContent = 'Enter a valid email address.'; return; }
  location.href = `mailto:${CONFIG.email}?subject=Newsletter%20signup&body=${encodeURIComponent('Please add ' + field.value + ' to the newsletter.')}`;
  status.textContent = 'Press send in your email app to subscribe.';
});

/* ---------- All in-page actions ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-plan],[data-ask],[data-program],[data-trainer],[data-post],[data-shot]');
  if (!b) return;
  const d = b.dataset;
  if (d.plan) {
    $$('.plan').forEach(c => c.classList.toggle('selected', c.dataset.card === d.plan));
    ask(`${d.plan} membership`);
  } else if (d.ask) ask(d.ask);
  else if (d.program) {
    const [name, , pic, level, time, text] = PROGRAMS.find(p => p[0] === d.program);
    openModal(`<h2 id="modalTitle">${name}</h2><img src="${img(pic)}" alt=""><p>${text}</p><p><b>Level:</b> ${level} · <b>Session:</b> ${time}</p><button class="btn btn-accent" id="modalAsk">Enquire about this program</button>`);
    $('#modalAsk').onclick = () => ask(name);
  } else if (d.trainer) {
    const [name, pic, role, spec, years, cert, bio] = TRAINERS[d.trainer];
    openModal(`<h2 id="modalTitle">${name}</h2><p>${role}</p><img src="${img(pic)}" alt="${name}"><p>${bio}</p><p><b>Specialisation:</b> ${spec}<br><b>Experience:</b> ${years}<br><b>Certifications:</b> ${cert}</p><button class="btn btn-accent" data-ask="Trainer consultation">Book a consultation</button>`);
  } else if (d.post) {
    const [title, cat, pic, paras] = POSTS[d.post];
    openModal(`<p class="eyebrow">${cat}</p><h2 id="modalTitle">${title}</h2><img src="${img(pic)}" alt="">${paras.map(p => `<p>${p}</p>`).join('')}`);
  } else { show(+d.shot); lb.showModal(); }
});

/* ---------- BMI ---------- */
$('#bmiForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target.elements;
  const ok = [f.height, f.weight, f.age].map(check).every(Boolean);
  $('#bmiError').textContent = ok ? '' : 'Enter a height of 90–250 cm and a weight of 25–300 kg (age 2–110 if given).';
  if (!ok) return;
  const bmi = f.weight.value / (f.height.value / 100) ** 2;
  const minor = f.age.value && f.age.value < 20;
  const [cat, guide] = minor ? ['Under 20', 'Adult categories do not apply. A health professional can read this against age-based growth charts.']
    : bmi < 18.5 ? ['Underweight', 'Consider speaking with a health professional. Strength training and enough food support healthy gain.']
    : bmi < 25 ? ['Healthy range', 'Keep it up with a mix of strength, cardio and mobility each week.']
    : bmi < 30 ? ['Overweight', 'Regular activity and gradual nutrition changes help. Muscle mass can also raise BMI.']
    : ['Obesity range', 'Start gently and get support. A health professional and a coach can plan with you.'];
  $('#bmiValue').textContent = bmi.toFixed(1);
  $('#bmiRing').style.setProperty('--p', Math.min(100, bmi / 40 * 100).toFixed(0));
  $('#bmiCat').textContent = cat;
  $('#bmiGuide').textContent = guide;
});

/* ---------- Counters ---------- */
const counter = new IntersectionObserver(es => es.forEach(({ isIntersecting, target: el }) => {
  if (!isIntersecting) return;
  counter.unobserve(el);
  const end = +el.dataset.count, start = performance.now();
  const step = now => {
    const t = still ? 1 : Math.min(1, (now - start) / 1600);
    el.textContent = Math.round(end * (1 - (1 - t) ** 3)).toLocaleString() + (el.dataset.suffix || '');
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}), { threshold: .5 });
$$('[data-count]').forEach(el => counter.observe(el));

/* ---------- Navigation, themes ---------- */
const nav = $('#nav'), burger = $('#burger'), themeBtn = $('#themeBtn'), themes = $('#themes');
function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
function closeThemes() { themes.hidden = true; themeBtn.setAttribute('aria-expanded', false); }
burger.addEventListener('click', () => { closeThemes(); burger.setAttribute('aria-expanded', nav.classList.toggle('open')); });
$('#menu').addEventListener('click', e => e.target.closest('a') && closeMenu());
themeBtn.addEventListener('click', () => { closeMenu(); themes.hidden = !themes.hidden; themeBtn.setAttribute('aria-expanded', !themes.hidden); });
function setTheme(id) {
  document.documentElement.dataset.theme = id;
  $$('button', themes).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id));
  try { localStorage.setItem('theme', id); } catch {}
}
themes.innerHTML = THEMES.map(([id, label, a, b]) => `<button data-id="${id}"><i style="background:linear-gradient(135deg,${a} 50%,${b} 50%)"></i>${label}</button>`).join('');
themes.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTheme(b.dataset.id); });
setTheme(document.documentElement.dataset.theme);
document.addEventListener('click', e => { if (!e.target.closest('#themes,#themeBtn')) closeThemes(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeThemes(); } });

const links = $$('.menu>a,.drop>a');
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50%' });
links.forEach(a => spy.observe($(a.hash)));

/* ---------- Scroll: glass nav + parallax ---------- */
let queued = false;
function onScroll() {
  queued = false;
  nav.classList.toggle('scrolled', scrollY > 30);
  if (still || innerWidth < 800) return;
  $$('.parallax').forEach(el => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) el.style.transform = `translateY(${r.top * -.08}px)`;
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- Falling particles (hero only) ---------- */
const cv = $('#particles'), ctx = cv.getContext('2d');
if (!still) {
  let bits = [], running = false;
  const size = () => {
    cv.width = cv.clientWidth; cv.height = cv.clientHeight;
    bits = Array.from({ length: innerWidth < 700 ? 14 : 34 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 2 + .6, v: Math.random() * .4 + .15 }));
  };
  const draw = () => {
    if (!running) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = getComputedStyle(cv).getPropertyValue('--glow');
    ctx.globalAlpha = .55;
    for (const p of bits) {
      p.y += p.v; if (p.y > cv.height) p.y = -5;
      ctx.beginPath(); ctx.arc(p.x + Math.sin(p.y / 60) * 8, p.y, p.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  size(); addEventListener('resize', size);
  new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) draw(); }).observe(cv);
}

/* ---------- Demo notification ---------- */
const toast = $('#toast'), notes = ['A new member joined the Annual plan.', 'A HIIT class has spaces this evening.'];
let n = 0, dismissed = false;
$('button', toast).addEventListener('click', () => { dismissed = true; toast.hidden = true; });
function notify() {
  if (dismissed || n >= notes.length) return;
  $('#toastText').textContent = notes[n++]; toast.hidden = false;
  setTimeout(() => { toast.hidden = true; setTimeout(notify, 20000); }, 6000);
}
setTimeout(notify, 9000);

reveal(document);
})();
