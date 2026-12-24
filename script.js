(function () {
  const pages = Array.from(document.querySelectorAll('.page'));
  const progressFill = document.getElementById('progressFill');
  const progressLabel = document.getElementById('progressLabel');
  const footerPage = document.getElementById('footerPage');
  const backBtn = document.getElementById('backBtn');
  const nextBtn = document.getElementById('nextBtn');
  const transitionScreen = document.getElementById('transitionScreen');
  const transitionText = document.getElementById('transitionText');
  const continueBtn = document.getElementById('continueBtn');

  let currentPage = 0;
  let pendingPage = 0;
  let wrappedIndex = 0;
  let selectedItem = null;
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
    pages.forEach(function (p, i) {
      p.classList.toggle('active', i === n);
    });
    if (progressFill) progressFill.style.width = (n / 6 * 100) + '%';
    if (progressLabel) progressLabel.textContent = 'A LITTLE SURPRISE · 0' + (n + 1) + ' / 07';
    if (footerPage) footerPage.textContent = pageNames[n] || '';
    if (backBtn) backBtn.disabled = n === 0;
    if (nextBtn) {
      nextBtn.style.display = n === 6 ? 'none' : 'inline-block';
      nextBtn.textContent = n === 0 ? 'START ↗' : 'NEXT ↗';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goNext() {
    if (currentPage >= 6) return;
    pendingPage = currentPage + 1;
    if (transitionText) transitionText.textContent = transitions[currentPage] || '';
    if (transitionScreen) transitionScreen.classList.add('show');
  }

  function goBack() {
    if (currentPage > 0) showPage(currentPage - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (currentPage === 0) showPage(1);
      else goNext();
    });
  }

  document.querySelectorAll('[data-next]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      showPage(1);
    });
  });

  if (backBtn) backBtn.addEventListener('click', goBack);

  if (continueBtn) {
    continueBtn.addEventListener('click', function () {
      if (transitionScreen) transitionScreen.classList.remove('show');
      showPage(pendingPage);
    });
  }

  const homeLink = document.getElementById('homeLink');
  if (homeLink) {
    homeLink.addEventListener('click', function (e) {
      e.preventDefault();
      showPage(0);
    });
  }

  const restartBtn = document.getElementById('restart');
  if (restartBtn) {
    restartBtn.addEventListener('click', function () {
      showPage(0);
      wrappedIndex = 0;
      updateWrapped();
    });
  }

  // Wrapped slides
  const slides = Array.from(document.querySelectorAll('.wrapped-slide'));
  const dots = document.getElementById('slideDots');
  const count = document.getElementById('wrappedCount');
  const wrappedPrev = document.getElementById('wrappedPrev');
  const wrappedNext = document.getElementById('wrappedNext');

  if (dots) {
    slides.forEach(function (_, i) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      b.addEventListener('click', function () {
        wrappedIndex = i;
        updateWrapped();
      });
      dots.appendChild(b);
    });
  }

  function updateWrapped() {
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === wrappedIndex);
    });
    if (dots) {
      Array.from(dots.children).forEach(function (d, i) {
        d.classList.toggle('active', i === wrappedIndex);
      });
    }
    if (count) count.textContent = '0' + (wrappedIndex + 1) + ' / 08';
    if (wrappedPrev) wrappedPrev.disabled = wrappedIndex === 0;
    if (wrappedNext) wrappedNext.textContent = wrappedIndex === 7 ? 'CONTINUE ↗' : '→';
  }

  if (wrappedPrev) {
    wrappedPrev.addEventListener('click', function () {
      wrappedIndex = Math.max(0, wrappedIndex - 1);
      updateWrapped();
    });
  }
  if (wrappedNext) {
    wrappedNext.addEventListener('click', function () {
      if (wrappedIndex < 7) {
        wrappedIndex++;
        updateWrapped();
      } else {
        goNext();
      }
    });
  }
  updateWrapped();

  // Memory modal
  const memories = {
    rome: { meta: 'FEBRUARY · ROME', title: 'Roma', message: 'un inceput de 2026 perfect, m am simtit atat de iubita sa vizitez un loc nou alaturi de tine.' },
    mondiala: { meta: 'ALWAYS WITH YOU', title: 'Mondiala', message: 'cu toate ca nu am fost alaturi de tine acolo, m am simtit de parca sunt. ma faci fericita si in cele mai triste momente ale mele' },
    graduation: { meta: 'JUNE 4 · GRADUATION', title: 'Absolvire', message: 'un moment pe care nu mi l as putea imagina fara tine alaturi de mine' },
    legoplants: { meta: 'OUR HOBBY', title: 'Lego Plants', message: 'activitatea mea preferata pe care o facem impreuna, urmeaza setul nr 3 de adaugat la colectie' },
    budapesta: { meta: 'BUDAPESTA & VIENA', title: 'Budapesta', message: 'o excursie de care nu am fost super incantata la inceput, dar nici ca mi puteam petrece mini vacanta altcumva decat cu tine, plimbandu ne prin frig in alte tari))' },
    viena: { meta: 'BUDAPESTA & VIENA', title: 'Viena', message: 'o excursie de care nu am fost super incantata la inceput, dar nici ca mi puteam petrece mini vacanta altcumva decat cu tine, plimbandu ne prin frig in alte tari))' },
    rome2: { meta: 'FEBRUARY · ROME', title: 'Roma (2)', message: 'un inceput de 2026 perfect, m am simtit atat de iubita sa vizitez un loc nou alaturi de tine.' },
    rome3: { meta: 'FEBRUARY · ROME', title: 'Roma (3)', message: 'un inceput de 2026 perfect, m am simtit atat de iubita sa vizitez un loc nou alaturi de tine.' }
  };

  const modal = document.getElementById('memoryModal');
  document.querySelectorAll('[data-memory]').forEach(function (card) {
    card.addEventListener('click', function () {
      const m = memories[card.dataset.memory];
      if (!m || !modal) return;
      document.getElementById('modalMeta').textContent = m.meta;
      document.getElementById('modalTitle').textContent = m.title;
      document.getElementById('modalMessage').textContent = m.message;
      modal.classList.add('show');
    });
  });

  const closeModal = document.getElementById('closeModal');
  if (closeModal && modal) {
    closeModal.addEventListener('click', function () { modal.classList.remove('show'); });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('show'); });
  }

  // Coupon tear interaction
  const range = document.getElementById('tearRange');
  const coupon = document.getElementById('coupon');
  if (range && coupon) {
    range.addEventListener('input', function () {
      if (Number(range.value) > 92) {
        coupon.classList.add('torn');
        document.getElementById('redeemed').classList.add('show');
        document.getElementById('tearHint').textContent = 'SUCCESSFULLY REDEEMED · JUST KIDDING, PICK A DATE ♡';
        range.disabled = true;
      }
    });
  }

  const resetCoupon = document.getElementById('resetCoupon');
  if (resetCoupon && range && coupon) {
    resetCoupon.addEventListener('click', function () {
      range.value = 0;
      range.disabled = false;
      coupon.classList.remove('torn');
      document.getElementById('redeemed').classList.remove('show');
      document.getElementById('tearHint').textContent = 'DRAG THE SLIDER TO TEAR YOUR COUPON ↗';
    });
  }

  // Letter opening
  const LETTER_TEXT = 'Draga Alex,\n\nEste al doilea Craciun pe care il petrec alaturi de tine, si aproape doi ani de cand am decis sa ne bucuram de viata impreuna. Nu exista cuvinte care sa exprime cat de mult ma bucura prezenta ta in viata mea. Am invatat atatea lucuri de la tine, si inca am de invatat o gramada. Stiu ca am mereu pe cineva aproape la care pot apela in orice moment, ca iti pot povesti absolut orice si sa ma asculti cu acelasi interes ca in prima zi, ca sunt fascinata de persoana ta in fiecare zi si ca ai reusit sa fii un model pentru mine in asa de putin timp. Iti multumesc pentru rabdarea ta, sufletul tau si iubirea pe care mi-o oferi in fiecare zi.';
  const letterTextEl = document.getElementById('letterText');
  if (letterTextEl) letterTextEl.textContent = LETTER_TEXT;

  const openLetterBtn = document.getElementById('openLetter');
  if (openLetterBtn) {
    openLetterBtn.addEventListener('click', function () {
      openLetterBtn.classList.add('open');
      const letterContent = document.getElementById('letterContent');
      if (letterContent) letterContent.classList.add('show');
      const letterHint = document.getElementById('letterHint');
      if (letterHint) letterHint.textContent = 'A LETTER, JUST FOR YOU ♡';
    });
  }

  // Scrapbook
  const scrapItems = Array.from(document.querySelectorAll('.scrap-item'));
  const scrapPage = document.getElementById('scrapPage');
  const placedContainer = document.getElementById('placedItems');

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
    if (!id || placedIds.has(id) || !placedContainer) return;
    placedIds.add(id);
    const el = document.createElement('div');
    el.className = 'placed-item';
    el.style.setProperty('--rot', (Math.random() * 12 - 6) + 'deg');
    el.innerHTML = itemMarkup(id);
    placedContainer.appendChild(el);
    const source = document.querySelector('[data-item="' + id + '"]');
    if (source) {
      source.classList.add('selected');
      source.style.opacity = '.35';
      source.setAttribute('aria-label', 'Placed');
    }
    const ph = document.getElementById('scrapPlaceholder');
    if (ph) ph.style.display = 'none';
    const sc = document.getElementById('scrapCount');
    if (sc) sc.textContent = placedIds.size + ' / 7 pieces placed';
    const sf = document.getElementById('scrapFill');
    if (sf) sf.style.width = (placedIds.size / 7 * 100) + '%';
    if (placedIds.size === 7) {
      const pb = document.getElementById('physicalBtn');
      if (pb) pb.classList.remove('hidden');
    }
  }

  scrapItems.forEach(function (item) {
    item.addEventListener('dragstart', function (e) {
      e.dataTransfer.setData('text/plain', item.dataset.item);
      selectedItem = item.dataset.item;
    });
    item.addEventListener('click', function () {
      if (placedIds.has(item.dataset.item)) return;
      scrapItems.forEach(function (x) { x.classList.remove('selected'); });
      item.classList.add('selected');
      selectedItem = item.dataset.item;
    });
  });

  if (scrapPage) {
    scrapPage.addEventListener('dragover', function (e) { e.preventDefault(); scrapPage.classList.add('dragover'); });
    scrapPage.addEventListener('dragleave', function () { scrapPage.classList.remove('dragover'); });
    scrapPage.addEventListener('drop', function (e) {
      e.preventDefault();
      scrapPage.classList.remove('dragover');
      placeItem(e.dataTransfer.getData('text/plain'));
    });
    scrapPage.addEventListener('click', function () {
      if (selectedItem) {
        placeItem(selectedItem);
        selectedItem = null;
        scrapItems.forEach(function (x) { x.classList.remove('selected'); });
      }
    });
  }

  const physicalBtn = document.getElementById('physicalBtn');
  if (physicalBtn) {
    physicalBtn.addEventListener('click', function () {
      document.getElementById('physicalMessage').classList.add('show');
    });
  }
  const backToScrap = document.getElementById('backToScrap');
  if (backToScrap) {
    backToScrap.addEventListener('click', function () {
      document.getElementById('physicalMessage').classList.remove('show');
    });
  }

  const soundToggle = document.getElementById('soundToggle');
  if (soundToggle) {
    soundToggle.addEventListener('click', function (e) {
      e.currentTarget.classList.toggle('on');
      e.currentTarget.textContent = e.currentTarget.classList.contains('on') ? '♪' : '♫';
    });
  }

  showPage(0);
})();
