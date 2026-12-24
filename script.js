const pages = [...document.querySelectorAll('.page')];
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const footerPage = document.getElementById('footerPage');
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');
const transitionScreen = document.getElementById('transitionScreen');
const transitionText = document.getElementById('transitionText');
const continueBtn = document.getElementById('continueBtn');

let currentPage = 0, pendingPage = 0, wrappedIndex = 0, selectedItem = null;
const placedIds = new Set();

const pageNames = [
  'A LITTLE SURPRISE',
  'OUR CHRISTMAS WRAPPED',
  'OUR FAVORITE MOMENTS',
  'SHOPPING + CINEMA',
  'A LETTER FOR YOU',
  'OUR SCRAPBOOK',
  'THE CHRISTMAS RECEIPT'
];
const transitions = [
  'Okay, let’s see what our year looked like...',
  'And that was our 2026... but I saved a few things.',
  'Some memories deserve more than a replay.',
  'One more thing you can actually look forward to...',
  'A little something I wanted you to keep.',
  'This is only the beginning of our next chapter.',
  'Thank you for being my favorite part of 2026.'
];

function showPage(n) {
  currentPage = n;
  pages.forEach((p, i) => p.classList.toggle('active', i === n));
  progressFill.style.width = (n / 6 * 100) + '%';
  progressLabel.textContent = `A LITTLE SURPRISE · 0${n + 1} / 07`;
  footerPage.textContent = pageNames[n];
  backBtn.disabled = n === 0;
  nextBtn.style.display = n === 6 ? 'none' : 'inline-block';
  nextBtn.textContent = n === 0 ? 'START ↗' : 'NEXT ↗';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function goNext() {
  if (currentPage >= 6) return;
  pendingPage = currentPage + 1;
  transitionText.textContent = transitions[currentPage];
  transitionScreen.classList.add('show');
}
function goBack() {
  if (currentPage > 0) showPage(currentPage - 1);
}
nextBtn.addEventListener('click', () => currentPage === 0 ? showPage(1) : goNext());
document.querySelectorAll('[data-next]').forEach(btn => btn.addEventListener('click', () => showPage(1)));
backBtn.addEventListener('click', goBack);
continueBtn.addEventListener('click', () => {
  transitionScreen.classList.remove('show');
  showPage(pendingPage);
});
document.getElementById('homeLink').addEventListener('click', e => {
  e.preventDefault();
  showPage(0);
});
document.getElementById('restart').addEventListener('click', () => {
  showPage(0);
  wrappedIndex = 0;
  updateWrapped();
});

// Wrapped slides
const slides = [...document.querySelectorAll('.wrapped-slide')],
  dots = document.getElementById('slideDots'),
  count = document.getElementById('wrappedCount');
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Go to slide ${i + 1}`);
  b.addEventListener('click', () => {
    wrappedIndex = i;
    updateWrapped();
  });
  dots.appendChild(b);
});
function updateWrapped() {
  slides.forEach((s, i) => s.classList.toggle('active', i === wrappedIndex));
  [...dots.children].forEach((d, i) => d.classList.toggle('active', i === wrappedIndex));
  count.textContent = `0${wrappedIndex + 1} / 08`;
  document.getElementById('wrappedPrev').disabled = wrappedIndex === 0;
  document.getElementById('wrappedNext').textContent = wrappedIndex === 7 ? 'CONTINUE ↗' : '→';
}
document.getElementById('wrappedPrev').addEventListener('click', () => {
  wrappedIndex = Math.max(0, wrappedIndex - 1);
  updateWrapped();
});
document.getElementById('wrappedNext').addEventListener('click', () => {
  if (wrappedIndex < 7) {
    wrappedIndex++;
    updateWrapped();
  } else goNext();
});
updateWrapped();

// Memory modal
const memories = {
  rome: {
    meta: 'FEBRUARY · ROME',
    title: 'Roma',
    message: 'un inceput de 2026 perfect, m am simtit atat de iubita sa vizitez un loc nou alaturi de tine.'
  },
  mondiala: {
    meta: 'ALWAYS WITH YOU',
    title: 'Mondiala',
    message: 'cu toate ca nu am fost alaturi de tine acolo, m am simtit de parca sunt. ma faci fericita si in cele mai triste momente ale mele'
  },
  graduation: {
    meta: 'JUNE 4 · GRADUATION',
    title: 'Absolvire',
    message: 'un moment pe care nu mi l as putea imagina fara tine alaturi de mine'
  },
  legoplants: {
    meta: 'OUR HOBBY',
    title: 'Lego Plants',
    message: 'activitatea mea preferata pe care o facem impreuna, urmeaza setul nr 3 de adaugat la colectie'
  },
  budapesta: {
    meta: 'BUDAPESTA & VIENA',
    title: 'Budapesta',
    message: 'o excursie de care nu am fost super incantata la inceput, dar nici ca mi puteam petrece mini vacanta altcumva decat cu tine, plimbandu ne prin frig in alte tari))'
  },
  viena: {
    meta: 'BUDAPESTA & VIENA',
    title: 'Viena',
    message: 'o excursie de care nu am fost super incantata la inceput, dar nici ca mi puteam petrece mini vacanta altcumva decat cu tine, plimbandu ne prin frig in alte tari))'
  },
  rome2: {
    meta: 'FEBRUARY · ROME',
    title: 'Roma (2)',
    message: 'un inceput de 2026 perfect, m am simtit atat de iubita sa vizitez un loc nou alaturi de tine.'
  },
  rome3: {
    meta: 'FEBRUARY · ROME',
    title: 'Roma (3)',
    message: 'un inceput de 2026 perfect, m am simtit atat de iubita sa vizitez un loc nou alaturi de tine.'
  }
};
const modal = document.getElementById('memoryModal');
document.querySelectorAll('[data-memory]').forEach(card => card.addEventListener('click', () => {
  const m = memories[card.dataset.memory];
  document.getElementById('modalMeta').textContent = m.meta;
  document.getElementById('modalTitle').textContent = m.title;
  document.getElementById('modalMessage').textContent = m.message;
  modal.classList.add('show');
}));
document.getElementById('closeModal').addEventListener('click', () => modal.classList.remove('show'));
modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('show');
});

// Coupon tear interaction
const range = document.getElementById('tearRange'), coupon = document.getElementById('coupon');
range.addEventListener('input', () => {
  if (Number(range.value) > 92) {
    coupon.classList.add('torn');
    document.getElementById('redeemed').classList.add('show');
    document.getElementById('tearHint').textContent = 'SUCCESSFULLY REDEEMED · JUST KIDDING, PICK A DATE ♡';
    range.disabled = true;
  }
});
document.getElementById('resetCoupon').addEventListener('click', () => {
  range.value = 0;
  range.disabled = false;
  coupon.classList.remove('torn');
  document.getElementById('redeemed').classList.remove('show');
  document.getElementById('tearHint').textContent = 'DRAG THE SLIDER TO TEAR YOUR COUPON ↗';
});

// Letter opening
const LETTER_TEXT = `Draga Alex,

Este al doilea Craciun pe care il petrec alaturi de tine, si aproape doi ani de cand am decis sa ne bucuram de viata impreuna. Nu exista cuvinte care sa exprime cat de mult ma bucura prezenta ta in viata mea. Am invatat atatea lucuri de la tine, si inca am de invatat o gramada. Stiu ca am mereu pe cineva aproape la care pot apela in orice moment, ca iti pot povesti absolut orice si sa ma asculti cu acelasi interes ca in prima zi, ca sunt fascinata de persoana ta in fiecare zi si ca ai reusit sa fii un model pentru mine in asa de putin timp. Iti multumesc pentru rabdarea ta, sufletul tau si iubirea pe care mi-o oferi in fiecare zi.`;

document.getElementById('letterText').textContent = LETTER_TEXT;
document.getElementById('openLetter').addEventListener('click', () => {
  const env = document.getElementById('openLetter');
  env.classList.add('open');
  document.getElementById('letterContent').classList.add('show');
  document.getElementById('letterHint').textContent = 'A LETTER, JUST FOR YOU ♡';
});

// Scrapbook drag-and-drop + tap-to-place for touchscreens
const scrapItems = [...document.querySelectorAll('.scrap-item')],
  scrapPage = document.getElementById('scrapPage'),
  placedContainer = document.getElementById('placedItems');

function itemMarkup(id) {
  const map = {
    photo1: '<span class="mini-photo">ROME<br>♡</span>',
    heart: '<span class="big-sticker">♡</span>',
    ticket: '<span class="ticket">ADMIT ONE<br>DATE NIGHT</span>',
    photo2: '<span class="mini-photo green-mini">2026<br>US</span>',
    star: '<span class="big-sticker">✳</span>',
    note: '<span class="note">more memories<br>to come...</span>',
    bow: '<span class="big-sticker">🎀</span>'
  };
  return map[id] || '';
}
function placeItem(id) {
  if (!id || placedIds.has(id)) return;
  placedIds.add(id);
  const el = document.createElement('div');
  el.className = 'placed-item';
  el.style.setProperty('--rot', `${Math.random() * 12 - 6}deg`);
  el.innerHTML = itemMarkup(id);
  placedContainer.appendChild(el);
  const source = document.querySelector(`[data-item="${id}"]`);
  source.classList.add('selected');
  source.style.opacity = '.35';
  source.setAttribute('aria-label', 'Placed');
  document.getElementById('scrapPlaceholder').style.display = 'none';
  document.getElementById('scrapCount').textContent = `${placedIds.size} / 7 pieces placed`;
  document.getElementById('scrapFill').style.width = (placedIds.size / 7 * 100) + '%';
  if (placedIds.size === 7) document.getElementById('physicalBtn').classList.remove('hidden');
}
scrapItems.forEach(item => {
  item.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text/plain', item.dataset.item);
    selectedItem = item.dataset.item;
  });
  item.addEventListener('click', () => {
    if (placedIds.has(item.dataset.item)) return;
    scrapItems.forEach(x => x.classList.remove('selected'));
    item.classList.add('selected');
    selectedItem = item.dataset.item;
  });
});
scrapPage.addEventListener('dragover', e => {
  e.preventDefault();
  scrapPage.classList.add('dragover');
});
scrapPage.addEventListener('dragleave', () => scrapPage.classList.remove('dragover'));
scrapPage.addEventListener('drop', e => {
  e.preventDefault();
  scrapPage.classList.remove('dragover');
  placeItem(e.dataTransfer.getData('text/plain'));
});
scrapPage.addEventListener('click', () => {
  if (selectedItem) {
    placeItem(selectedItem);
    selectedItem = null;
    scrapItems.forEach(x => x.classList.remove('selected'));
  }
});
document.getElementById('physicalBtn').addEventListener('click', () => document.getElementById('physicalMessage').classList.add('show'));
document.getElementById('backToScrap').addEventListener('click', () => document.getElementById('physicalMessage').classList.remove('show'));

// Sound toggle is decorative/optional; no audio starts automatically.
document.getElementById('soundToggle').addEventListener('click', e => {
  e.currentTarget.classList.toggle('on');
  e.currentTarget.textContent = e.currentTarget.classList.contains('on') ? '♪' : '♫';
});
showPage(0);
```[cite: 24]

Dacă tot nu merge nici butonul de jos (`START ↗`), spune-mi ce apare exact pe ecran (sau dacă îți dă vreo eroare) și verificăm imediat.
