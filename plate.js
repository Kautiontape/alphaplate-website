// The big plate, played the way the app plays it. Timings and words are from
// PlateParts.kt and Celebration.kt in the app repo.
(() => {
  const WORDS = {};
  `ACE AHA APLUS AWSUM AYEE BAM BINGO BOOM BOOYA BRAVO CHAMP CHEER CHING CLTCH COOL DANG DELUX DING DUDE DYNMT
   ELITE EPIC EXCEL EZPZ FAB FIRE FOUND FRESH FTW GNRLY GOAT GOLD GOTIT GR8 HEYO HI5 HOORA HOWDY HUZZA
   IGOT1 ISEEU ISPY IWIN JAZZY JKPOT JOLLY JOY KABAM KAPOW KOOL KUDOS LEGND LESGO LIT LOOKY LUCKY
   MAGIC MEGA MINT MVP NAILD NEAT NICE NOICE NOWAY OHYEA OLE OMG OOOH OSNAP PARTY PERF PHEW POW PRIMO
   QED QLTY QUACK QUEST QUICK RAD RAWR ROCKN ROGER SCORE SNAP SUPER SWEET SWISH TADA TOOT TOPS TURBO
   UBET UREKA UROCK UWIN VIP VIVA VOILA VROOM WAHOO WHOA WINNR WOOT WOW XACT XCITD XLNT XOXO XPERT XTRA
   YAY YEAH YES YIPEE YOWZA ZAP ZESTY ZING ZOOM ZOWIE`
    .trim().split(/\s+/).forEach(w => (WORDS[w[0]] ||= []).push(w));
  const PAINT = [['#fff', '#1B5E20'], ['#fff', '#1C4FA0'], ['#FFE27A', '#1C2F6B'], ['#BFE3FF', '#123C7C'],
    ['#FF8F7A', '#5B0F0A'], ['#fff', '#B3261E'], ['#1F3F8F', '#fff']];

  const $ = id => document.getElementById(id);
  const big = $('big'), letter = $('letter'), rest = $('rest'), word = $('word');
  const ask = $('ask'), then = $('then'), strip = $('strip'), spot = $('spot');
  const far = big.querySelectorAll('.far');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const abc = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const pick = from => from[Math.floor(Math.random() * from.length)];
  const sleep = ms => new Promise(done => setTimeout(done, ms));
  const an = c => ('AEFHILMNORSX'.includes(c) ? 'an ' : 'a ') + c;

  let at = 0;    // the letter being hunted; 26 once Z is found
  let turn = 0;  // goes up with every tap, so a quick second tap drops the last celebration
  strip.innerHTML = abc.map(c => `<li>${c}</li>`).join('');
  const boxes = [...strip.children];

  function show() {
    boxes.forEach((box, i) => { box.className = i < at ? 'on' : i === at ? 'now' : ''; });
    const done = at === 26;
    spot.textContent = done ? 'Start again at A' : `Spotted ${abc[at]} ✓`;
    ask.textContent = done ? 'That’s A to Z' : `Find a plate that starts with ${abc[at]}`;
    then.textContent = done ? 'It takes longer on the road.'
      : at === 25 ? 'It’s the last one.'
      : at === 0 ? 'Then B, all the way to Z. Alphaplate is an everyday license plate game for Android.'
      : `You got ${an(abc[at - 1])}. ${abc[at + 1]} is next.`;
  }

  function blank() {
    big.classList.remove('cheering');
    far.forEach(f => { f.style.opacity = 0; });
    rest.style.opacity = 1;
    word.textContent = '';
    [big, letter].forEach(el => el.getAnimations().forEach(a => a.cancel()));
  }

  function confetti() {
    const box = word.getBoundingClientRect();
    for (let i = 0; i < 34; i++) {
      const bit = document.createElement('span'), [face, ink] = pick(PAINT);
      bit.className = 'bit';
      bit.textContent = pick(abc) + pick(abc) + pick(abc);
      bit.style.cssText = `background:${face};color:${ink}`;
      document.body.append(bit);
      const x = Math.min(innerWidth - 40, box.left + Math.random() * Math.min(box.width, innerWidth));
      const y = box.top + box.height * (.2 + Math.random() * .6);
      const dx = (Math.random() - .5) * 380, up = 90 + Math.random() * 190, spin = (Math.random() - .5) * 900;
      const pose = (px, py, r) => `translate(${px}px,${py}px) rotate(${r}deg)`;
      bit.animate([
        { transform: pose(x, y, 0), easing: 'cubic-bezier(.1,.7,.4,1)' },
        { transform: pose(x + dx * .6, y - up, spin * .4), offset: .28, easing: 'cubic-bezier(.5,0,.8,.6)' },
        { transform: pose(x + dx, y + 420, spin), opacity: 1, offset: .85 },
        { transform: pose(x + dx * 1.05, y + 500, spin * 1.1), opacity: 0 },
      ], { duration: 1700 + Math.random() * 500 }).onfinish = () => bit.remove();
    }
  }

  async function cheer(from, mine) {
    const says = pick(WORDS[from]);
    const start = letter.getBoundingClientRect().left;
    word.innerHTML = [...says].map(c => `<span>${c}</span>`).join('');
    big.classList.add('cheering');
    rest.style.opacity = 0;
    far.forEach(f => { f.style.opacity = 1; });
    // Pull back until the whole plate is in view.
    const edge = big.getBoundingClientRect().left;
    const whole = (document.documentElement.clientWidth - edge * 2) / big.offsetWidth;
    const chars = [...word.children];
    const slide = start - chars[0].getBoundingClientRect().left;
    big.animate([{ transform: 'scale(1)' }, { transform: `scale(${whole})` }],
      { duration: 170, easing: 'ease-out', fill: 'forwards' });
    chars[0].animate([{ transform: `translateX(${slide}px)` }, { transform: 'none' }], { duration: 170, easing: 'ease-out' });
    chars.slice(1).forEach((c, i) => c.animate(
      [{ opacity: 0, transform: 'scale(1.6)' }, { opacity: 1, transform: 'none' }],
      { duration: 70, delay: 150 + 70 * i, easing: 'ease-in', fill: 'both' }));
    await sleep(210 + 70 * (says.length - 1));
    if (mine !== turn) return;
    big.animate([0, 1.6, -1.1, .6, 0].map(r => ({ transform: `scale(${whole}) rotate(${r}deg)` })), { duration: 420 });
    confetti();
    await sleep(900);
    if (mine !== turn || at === 26) return;
    await big.animate([{ transform: `scale(${whole})` }, { transform: `scale(${whole}) rotateX(90deg)` }],
      { duration: 150, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
  }

  spot.addEventListener('click', async () => {
    const mine = ++turn;
    blank();
    if (at === 26) {
      at = 0;
      letter.textContent = 'A';
      show();
      return;
    }
    const from = abc[at];
    letter.textContent = from;
    at++;
    show();
    if (!calm.matches) await cheer(from, mine);
    if (mine !== turn || (at === 26 && !calm.matches)) return;
    blank();
    if (at === 26) return;
    letter.textContent = abc[at];
    const some = () => pick([...'BCDFGHJKLMNPRSTVWXZ']);
    rest.textContent = `${some()}${some()} ${10000 + Math.floor(Math.random() * 90000)}`;
    if (calm.matches) return;
    big.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'none' }], { duration: 200, easing: 'ease-out' });
    letter.animate([{ opacity: 0, transform: 'scale(1.35)' }, { opacity: 1, transform: 'none' }],
      { duration: 140, delay: 200, easing: 'ease-in', fill: 'backwards' });
  });

  show();

  // The example widget works too. It only changes its own letter.
  const wletter = $('wletter'), wspot = $('wspot');
  wspot.disabled = false;
  wspot.addEventListener('click', () => {
    wletter.textContent = abc[(abc.indexOf(wletter.textContent) + 1) % 26];
  });
})();
