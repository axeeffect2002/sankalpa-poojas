import { POOJAS, TRADITIONS, MUHURAT_SLOTS } from './data/poojas.js';

const STORAGE_KEY = 'sankalpa_home_bookings_v1';
const DEITY_FILTERS = ['All', 'Ganesha', 'Vishnu', 'Shiva', 'Devi', 'Vastu', 'Navagraha'];

const state = {
  search: '',
  deity: 'All',
  occasion: 'All',
  activeDetailId: null,
  bookingStep: 1,
  bookings: loadBookings(),
  draft: {
    poojaId: POOJAS[0].id,
    traditionId: TRADITIONS[0].id,
    samagriMode: 'priest',
    muhuratId: MUHURAT_SLOTS[0].id
  }
};

const els = {
  deityFilters: document.getElementById('deityFilters'),
  searchInput: document.getElementById('searchInput'),
  occasionSelect: document.getElementById('occasionSelect'),
  resultsCount: document.getElementById('resultsCount'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  poojaGrid: document.getElementById('poojaGrid'),
  emptyCatalogState: document.getElementById('emptyCatalogState'),
  detailModal: document.getElementById('detailModal'),
  detailContent: document.getElementById('detailContent'),
  closeDetailBtn: document.getElementById('closeDetailBtn'),
  bookingModal: document.getElementById('bookingModal'),
  closeBookingBtn: document.getElementById('closeBookingBtn'),
  bookingForm: document.getElementById('bookingForm'),
  bookingStepper: document.getElementById('bookingStepper'),
  bookPoojaSelect: document.getElementById('bookPoojaSelect'),
  bookTraditionSelect: document.getElementById('bookTraditionSelect'),
  samagriFeeLabel: document.getElementById('samagriFeeLabel'),
  step1Estimate: document.getElementById('step1Estimate'),
  bookDate: document.getElementById('bookDate'),
  auspiciousHint: document.getElementById('auspiciousHint'),
  muhuratOptions: document.getElementById('muhuratOptions'),
  step2Error: document.getElementById('step2Error'),
  bookingReviewBox: document.getElementById('bookingReviewBox'),
  bookingSuccessView: document.getElementById('bookingSuccessView'),
  bookingsListModal: document.getElementById('bookingsListModal'),
  closeBookingsListBtn: document.getElementById('closeBookingsListBtn'),
  bookingsListContainer: document.getElementById('bookingsListContainer'),
  bookingsCountBadge: document.getElementById('bookingsCountBadge'),
  toast: document.getElementById('toast')
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookings(list) {
  state.bookings = list;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Storage quota fallback: state remains live in memory
  }
  updateBookingsBadge();
}

function updateBookingsBadge() {
  els.bookingsCountBadge.textContent = String(state.bookings.length);
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 3000);
}

function getPoojaById(id) {
  return POOJAS.find((p) => p.id === id) || POOJAS[0];
}

function getTraditionById(id) {
  return TRADITIONS.find((t) => t.id === id) || TRADITIONS[0];
}

function getMuhuratById(id) {
  return MUHURAT_SLOTS.find((m) => m.id === id) || MUHURAT_SLOTS[0];
}

function formatDateNice(isoDate) {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultFutureIso(daysAhead = 3) {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysAhead);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/* Catalog Rendering */
function renderDeityFilters() {
  els.deityFilters.innerHTML = DEITY_FILTERS.map((deity) => {
    const active = state.deity === deity;
    return `<button type="button" class="pill-btn ${active ? 'active' : ''}" data-deity="${escapeHtml(deity)}" role="tab" aria-selected="${active}">${escapeHtml(deity)}</button>`;
  }).join('');
}

function getFilteredPoojas() {
  const q = state.search.trim().toLowerCase();
  return POOJAS.filter((p) => {
    if (state.deity !== 'All' && p.deity !== state.deity) return false;
    if (state.occasion !== 'All' && !p.occasions.includes(state.occasion)) return false;
    if (!q) return true;
    const haystack = [
      p.name,
      p.sanskritName,
      p.deity,
      p.category,
      p.tagline,
      p.historicalFacts.summary,
      ...p.scripturalSources,
      ...p.occasions
    ].join(' ').toLowerCase();
    return haystack.includes(q);
  });
}

function renderCatalog() {
  const items = getFilteredPoojas();
  const hasFilters = state.deity !== 'All' || state.occasion !== 'All' || state.search.trim() !== '';

  els.resultsCount.textContent = `Showing ${items.length} of ${POOJAS.length} sacred poojas`;
  els.resetFiltersBtn.classList.toggle('hidden', !hasFilters);

  if (items.length === 0) {
    els.poojaGrid.innerHTML = '';
    els.emptyCatalogState.classList.remove('hidden');
    return;
  }

  els.emptyCatalogState.classList.add('hidden');
  els.poojaGrid.innerHTML = items.map((pooja) => `
    <article class="pooja-card" data-pooja-id="${escapeHtml(pooja.id)}">
      <div class="card-media">
        <img src="${escapeHtml(pooja.image)}" alt="${escapeHtml(pooja.name)}" loading="lazy" />
        <div class="card-badges">
          <span class="tag tag-deity">${escapeHtml(pooja.deity)}</span>
          <span class="tag tag-duration">${escapeHtml(pooja.duration)}</span>
        </div>
      </div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(pooja.name)}</h3>
        <div class="card-sanskrit">${escapeHtml(pooja.sanskritName)}</div>
        <p class="card-tagline">${escapeHtml(pooja.tagline)}</p>
        <div class="card-history-chip">
          <strong>Historical Source</strong>
          ${escapeHtml(pooja.scripturalSources[0])}
        </div>
        <div class="card-meta-row">
          <span class="card-priests">${escapeHtml(pooja.priests)}</span>
          <div class="card-price">${formatINR(pooja.baseDakshina)} <span>Dakshina</span></div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary" data-action="details" data-id="${escapeHtml(pooja.id)}">
            History &amp; Details
          </button>
          <button type="button" class="btn btn-primary" data-action="book" data-id="${escapeHtml(pooja.id)}">
            Book at Home
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

/* Detail Modal */
function openDetailModal(poojaId) {
  const pooja = getPoojaById(poojaId);
  state.activeDetailId = pooja.id;
  if (window.location.hash !== `#pooja=${pooja.id}`) {
    history.replaceState(null, '', `#pooja=${pooja.id}`);
  }

  els.detailContent.innerHTML = `
    <div class="detail-hero">
      <img class="detail-img" src="${escapeHtml(pooja.image)}" alt="${escapeHtml(pooja.name)}" />
      <div>
        <span class="eyebrow">${escapeHtml(pooja.deity)} Tradition • ${escapeHtml(pooja.category)}</span>
        <h2 class="detail-title" id="detailTitle">${escapeHtml(pooja.name)}</h2>
        <div class="detail-sanskrit">${escapeHtml(pooja.sanskritName)}</div>
        <p>${escapeHtml(pooja.significance)}</p>
        <div class="detail-meta-pills">
          <span class="meta-pill">Duration: ${escapeHtml(pooja.duration)}</span>
          <span class="meta-pill">${escapeHtml(pooja.priests)}</span>
          <span class="meta-pill">Dakshina: ${formatINR(pooja.baseDakshina)}</span>
          <span class="meta-pill">Optional Samagri Kit: +${formatINR(pooja.samagriFee)}</span>
        </div>
        <div class="detail-cta-bar">
          <button type="button" class="btn btn-primary" id="detailBookNowBtn" data-id="${escapeHtml(pooja.id)}">
            Book This Pooja at Home
          </button>
          <span class="card-priests">Performed at your residence in your chosen Vedic lineage</span>
        </div>
      </div>
    </div>

    <section class="detail-section">
      <h3>Historical Facts &amp; Scriptural Lineage</h3>
      <div class="history-banner">
        <div class="history-era">${escapeHtml(pooja.historicalFacts.originEra)}</div>
        <p style="margin: 0 0 0.65rem;">${escapeHtml(pooja.historicalFacts.summary)}</p>
        <p style="margin: 0; color: var(--ink-secondary); font-size: 0.93rem;">${escapeHtml(pooja.historicalFacts.evolution)}</p>
      </div>
      <div>
        <strong style="font-size: 0.85rem; color: var(--ink-primary);">Primary Scriptural Sources:</strong>
        <div class="sources-list">
          ${pooja.scripturalSources.map((src) => `<span class="source-chip">${escapeHtml(src)}</span>`).join('')}
        </div>
      </div>
      <strong style="font-size: 0.85rem; color: var(--ink-primary);">Cultural &amp; Historical Highlights:</strong>
      <ul class="highlights-list">
        ${pooja.historicalFacts.culturalHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
    </section>

    <section class="detail-section">
      <h3>Step-by-Step Home Vidhi (Ritual Sequence)</h3>
      <div class="vidhi-timeline">
        ${pooja.ritualSteps.map((step, idx) => `
          <div class="vidhi-step">
            <span class="vidhi-num">${idx + 1}</span>
            <div>
              <strong>${escapeHtml(step.title)}</strong>
              <p>${escapeHtml(step.detail)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="detail-section">
      <div class="section-head-inline">
        <h3 style="margin: 0;">Samagri (Sacred Items) Checklist</h3>
        <button type="button" class="btn btn-secondary btn-sm" id="copyChecklistBtn">Copy Home Checklist</button>
      </div>
      <div class="samagri-cols">
        <div class="samagri-box">
          <h4>Brought by the Vedic Pandit (Optional Kit)</h4>
          <ul>
            ${pooja.samagri.byPriest.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
        <div class="samagri-box">
          <h4>To Keep Ready at Home</h4>
          <ul>
            ${pooja.samagri.byHome.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="detail-section">
      <h3>Auspicious Days &amp; Muhurat Guidance</h3>
      <div class="sources-list">
        ${pooja.auspiciousDays.map((day) => `<span class="meta-pill">${escapeHtml(day)}</span>`).join('')}
      </div>
    </section>
  `;

  document.getElementById('detailBookNowBtn').addEventListener('click', () => {
    closeModal(els.detailModal, true);
    openBookingModal(pooja.id);
  });

  document.getElementById('copyChecklistBtn').addEventListener('click', async () => {
    const lines = [
      `${pooja.name} — Home Samagri Checklist`,
      '',
      'Keep Ready at Home:',
      ...pooja.samagri.byHome.map((i) => `- ${i}`),
      '',
      'Provided by Pandit (if full kit selected):',
      ...pooja.samagri.byPriest.map((i) => `- ${i}`)
    ].join('\n');
    try {
      await navigator.clipboard.writeText(lines);
      showToast('Samagri checklist copied to clipboard.');
    } catch {
      showToast('Checklist ready to view on screen.');
    }
  });

  openModal(els.detailModal);
}

/* Booking Flow */
function populateBookingSelects() {
  els.bookPoojaSelect.innerHTML = POOJAS.map((p) => `
    <option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${formatINR(p.baseDakshina)} (${escapeHtml(p.duration)})</option>
  `).join('');

  els.bookTraditionSelect.innerHTML = TRADITIONS.map((t) => `
    <option value="${escapeHtml(t.id)}">${escapeHtml(t.label)}</option>
  `).join('');

  els.muhuratOptions.innerHTML = MUHURAT_SLOTS.map((m, idx) => `
    <label class="radio-card">
      <input type="radio" name="muhuratId" value="${escapeHtml(m.id)}" ${idx === 0 ? 'checked' : ''} />
      <div class="radio-card-body">
        <strong>${escapeHtml(m.label)}</strong>
        <span>${escapeHtml(m.window)}</span>
      </div>
    </label>
  `).join('');
}

function updateBookingPricingUI() {
  const pooja = getPoojaById(els.bookPoojaSelect.value);
  const samagriMode = els.bookingForm.querySelector('input[name="samagriMode"]:checked')?.value || 'priest';
  const samagriCost = samagriMode === 'priest' ? pooja.samagriFee : 0;
  const total = pooja.baseDakshina + samagriCost;

  els.samagriFeeLabel.textContent = `+${formatINR(pooja.samagriFee)}`;
  els.step1Estimate.textContent = formatINR(total);
  els.auspiciousHint.textContent = `Auspicious days: ${pooja.auspiciousDays.slice(0, 2).join(', ')}`;
}

function setBookingStep(step) {
  state.bookingStep = step;
  const steps = els.bookingForm.querySelectorAll('.booking-step');
  steps.forEach((node) => {
    node.classList.toggle('hidden', Number(node.dataset.step) !== step);
  });

  const stepperVisible = step <= 3;
  els.bookingStepper.classList.toggle('hidden', !stepperVisible);
  els.bookingStepper.querySelectorAll('.stepper-item').forEach((item) => {
    const s = Number(item.dataset.step);
    item.classList.toggle('active', s === step);
    item.classList.toggle('done', s < step);
  });

  els.step2Error.classList.add('hidden');
}

function openBookingModal(poojaId = POOJAS[0].id) {
  els.bookingForm.reset();
  els.bookPoojaSelect.value = poojaId;
  els.bookTraditionSelect.value = state.draft.traditionId;

  const priestRadio = els.bookingForm.querySelector('input[name="samagriMode"][value="priest"]');
  if (priestRadio) priestRadio.checked = true;

  const firstMuhurat = els.bookingForm.querySelector('input[name="muhuratId"]');
  if (firstMuhurat) firstMuhurat.checked = true;

  const todayIso = getTodayIso();
  els.bookDate.min = todayIso;
  els.bookDate.value = getDefaultFutureIso(3);

  updateBookingPricingUI();
  setBookingStep(1);
  openModal(els.bookingModal);
}

function validateStep2() {
  const formData = new FormData(els.bookingForm);
  const date = String(formData.get('date') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const kartaName = String(formData.get('kartaName') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const address = String(formData.get('address') || '').trim();
  const city = String(formData.get('city') || '').trim();

  if (!date || date < getTodayIso()) {
    return 'Please select today or a future auspicious date for the home pooja.';
  }
  if (phone.replace(/\D/g, '').length < 8) {
    return 'Please enter a valid phone or WhatsApp number so the Pandit can coordinate arrival.';
  }
  if (kartaName.length < 2) {
    return 'Please enter the Karta (host) name for the Sankalpam.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Please enter a valid email address for your Samagri checklist and confirmation.';
  }
  if (address.length < 5 || city.length < 2) {
    return 'Please enter your complete home street address and city/PIN code.';
  }
  return null;
}

function collectDraftFromForm() {
  const fd = new FormData(els.bookingForm);
  const pooja = getPoojaById(String(fd.get('poojaId')));
  const tradition = getTraditionById(String(fd.get('traditionId')));
  const muhurat = getMuhuratById(String(fd.get('muhuratId')));
  const samagriMode = String(fd.get('samagriMode') || 'priest');
  const samagriCost = samagriMode === 'priest' ? pooja.samagriFee : 0;

  return {
    pooja,
    tradition,
    muhurat,
    samagriMode,
    samagriCost,
    totalDakshina: pooja.baseDakshina + samagriCost,
    date: String(fd.get('date') || ''),
    phone: String(fd.get('phone') || '').trim(),
    kartaName: String(fd.get('kartaName') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    address: String(fd.get('address') || '').trim(),
    city: String(fd.get('city') || '').trim(),
    gotra: String(fd.get('gotra') || '').trim(),
    notes: String(fd.get('notes') || '').trim()
  };
}

function renderReviewStep() {
  const d = collectDraftFromForm();
  els.bookingReviewBox.innerHTML = `
    <div class="review-grid">
      <div class="review-item">
        <span>Sacred Pooja</span>
        <strong>${escapeHtml(d.pooja.name)}</strong>
      </div>
      <div class="review-item">
        <span>Vedic Tradition</span>
        <strong>${escapeHtml(d.tradition.label)}</strong>
      </div>
      <div class="review-item">
        <span>Date &amp; Muhurat</span>
        <strong>${escapeHtml(formatDateNice(d.date))} • ${escapeHtml(d.muhurat.window)}</strong>
      </div>
      <div class="review-item">
        <span>Samagri Arrangement</span>
        <strong>${d.samagriMode === 'priest' ? 'Pandit Brings Complete Samagri' : 'Homeowner Arranges Samagri'}</strong>
      </div>
      <div class="review-item">
        <span>Karta (Host) &amp; Contact</span>
        <strong>${escapeHtml(d.kartaName)} (${escapeHtml(d.phone)})</strong>
      </div>
      <div class="review-item">
        <span>Home Address</span>
        <strong>${escapeHtml(d.address)}, ${escapeHtml(d.city)}</strong>
      </div>
      ${d.gotra ? `
        <div class="review-item">
          <span>Gotra / Nakshatra</span>
          <strong>${escapeHtml(d.gotra)}</strong>
        </div>` : ''}
      ${d.notes ? `
        <div class="review-item">
          <span>Sankalpa Notes</span>
          <strong>${escapeHtml(d.notes)}</strong>
        </div>` : ''}
    </div>

    <div class="dakshina-summary">
      <div class="dakshina-row">
        <span>Pandit Dakshina (${escapeHtml(d.pooja.priests)})</span>
        <span>${formatINR(d.pooja.baseDakshina)}</span>
      </div>
      <div class="dakshina-row">
        <span>Sacred Samagri Kit</span>
        <span>${d.samagriCost > 0 ? formatINR(d.samagriCost) : '₹0 (Home-arranged)'}</span>
      </div>
      <div class="dakshina-row dakshina-total">
        <span>Total Dakshina (Payable at Home after Pooja)</span>
        <span>${formatINR(d.totalDakshina)}</span>
      </div>
    </div>
  `;
}

function submitBooking(event) {
  event.preventDefault();
  const d = collectDraftFromForm();
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const record = {
    ref: `SNK-2026-${randomCode}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed — Vedic Pandit Assigned',
    poojaId: d.pooja.id,
    poojaName: d.pooja.name,
    traditionLabel: d.tradition.label,
    muhuratLabel: `${d.muhurat.label} (${d.muhurat.window})`,
    date: d.date,
    samagriMode: d.samagriMode,
    totalDakshina: d.totalDakshina,
    kartaName: d.kartaName,
    phone: d.phone,
    email: d.email,
    address: `${d.address}, ${d.city}`,
    gotra: d.gotra,
    notes: d.notes
  };

  saveBookings([record, ...state.bookings]);

  els.bookingSuccessView.innerHTML = `
    <div class="success-card">
      <span class="success-badge">✓ Home Pooja Reserved</span>
      <h3>Shubham Bhavatu — Booking Confirmed</h3>
      <p style="color: var(--ink-secondary); max-width: 52ch; margin: 0 auto;">
        Your <strong>${escapeHtml(record.poojaName)}</strong> is scheduled for <strong>${escapeHtml(formatDateNice(record.date))}</strong> during <strong>${escapeHtml(record.muhuratLabel)}</strong>.
      </p>
      <div class="ref-code">Ref: ${escapeHtml(record.ref)}</div>
      <p style="font-size: 0.87rem; color: var(--ink-muted); margin: 0;">
        Address: ${escapeHtml(record.address)} • Total Dakshina: ${formatINR(record.totalDakshina)}
      </p>
      <div class="success-actions">
        <button type="button" class="btn btn-primary" id="viewAllBookingsBtn">View in My Bookings</button>
        <button type="button" class="btn btn-secondary" id="doneBookingBtn">Return to Showcase</button>
      </div>
    </div>
  `;

  document.getElementById('viewAllBookingsBtn').addEventListener('click', () => {
    closeModal(els.bookingModal);
    openBookingsListModal();
  });
  document.getElementById('doneBookingBtn').addEventListener('click', () => {
    closeModal(els.bookingModal);
  });

  setBookingStep(4);
  showToast(`Booking ${record.ref} confirmed!`);
}

/* My Bookings Modal */
function renderBookingsList() {
  if (state.bookings.length === 0) {
    els.bookingsListContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" aria-hidden="true">🪔</div>
        <h3>No home poojas booked yet</h3>
        <p>Explore our curated Hindu poojas to read their Vedic history and schedule one at your home.</p>
        <button type="button" class="btn btn-primary" id="emptyBookNowBtn">Book Your First Home Pooja</button>
      </div>
    `;
    document.getElementById('emptyBookNowBtn').addEventListener('click', () => {
      closeModal(els.bookingsListModal);
      openBookingModal(POOJAS[0].id);
    });
    return;
  }

  els.bookingsListContainer.innerHTML = state.bookings.map((b) => `
    <article class="booking-record">
      <div class="booking-record-top">
        <span class="booking-status">${escapeHtml(b.status)}</span>
        <strong style="font-size: 0.84rem; color: var(--maroon);">${escapeHtml(b.ref)}</strong>
      </div>
      <h3>${escapeHtml(b.poojaName)}</h3>
      <div class="booking-meta">
        <span><strong>When:</strong> ${escapeHtml(formatDateNice(b.date))} • ${escapeHtml(b.muhuratLabel)}</span>
        <span><strong>Tradition:</strong> ${escapeHtml(b.traditionLabel)}</span>
        <span><strong>Home:</strong> ${escapeHtml(b.kartaName)} — ${escapeHtml(b.address)}</span>
        <span><strong>Samagri &amp; Dakshina:</strong> ${b.samagriMode === 'priest' ? 'Pandit brings Samagri' : 'Home-arranged Samagri'} • ${formatINR(b.totalDakshina)}</span>
      </div>
      <div class="booking-record-actions">
        <button type="button" class="btn btn-secondary btn-sm" data-view-pooja="${escapeHtml(b.poojaId)}">View Pooja History &amp; Checklist</button>
        <button type="button" class="btn btn-ghost-danger" data-cancel-ref="${escapeHtml(b.ref)}">Cancel Booking</button>
      </div>
    </article>
  `).join('');
}

function openBookingsListModal() {
  renderBookingsList();
  openModal(els.bookingsListModal);
}

/* Modal Helpers */
function openModal(backdropEl) {
  backdropEl.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(backdropEl, clearHash = false) {
  backdropEl.classList.add('hidden');
  const anyOpen = [els.detailModal, els.bookingModal, els.bookingsListModal].some(
    (m) => !m.classList.contains('hidden')
  );
  if (!anyOpen) {
    document.body.style.overflow = '';
  }
  if (clearHash && window.location.hash.startsWith('#pooja=')) {
    history.replaceState(null, '', '#catalog');
  }
}

/* Event Wiring */
function bindEvents() {
  els.deityFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-deity]');
    if (!btn) return;
    state.deity = btn.dataset.deity;
    renderDeityFilters();
    renderCatalog();
  });

  els.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  els.occasionSelect.addEventListener('change', (e) => {
    state.occasion = e.target.value;
    renderCatalog();
  });

  const resetAllFilters = () => {
    state.search = '';
    state.deity = 'All';
    state.occasion = 'All';
    els.searchInput.value = '';
    els.occasionSelect.value = 'All';
    renderDeityFilters();
    renderCatalog();
  };

  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);

  els.poojaGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'details') openDetailModal(id);
    if (action === 'book') openBookingModal(id);
  });

  document.getElementById('headerBookBtn').addEventListener('click', () => openBookingModal(POOJAS[0].id));
  document.getElementById('heroBookBtn').addEventListener('click', () => openBookingModal(POOJAS[0].id));
  document.getElementById('openBookingsNavBtn').addEventListener('click', openBookingsListModal);
  document.getElementById('footerBookingsBtn').addEventListener('click', openBookingsListModal);
  document.getElementById('bookingsNewBtn').addEventListener('click', () => {
    closeModal(els.bookingsListModal);
    openBookingModal(POOJAS[0].id);
  });

  els.closeDetailBtn.addEventListener('click', () => closeModal(els.detailModal, true));
  els.closeBookingBtn.addEventListener('click', () => closeModal(els.bookingModal));
  els.closeBookingsListBtn.addEventListener('click', () => closeModal(els.bookingsListModal));

  [els.detailModal, els.bookingModal, els.bookingsListModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop, backdrop === els.detailModal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!els.bookingModal.classList.contains('hidden')) closeModal(els.bookingModal);
    else if (!els.bookingsListModal.classList.contains('hidden')) closeModal(els.bookingsListModal);
    else if (!els.detailModal.classList.contains('hidden')) closeModal(els.detailModal, true);
  });

  els.bookPoojaSelect.addEventListener('change', updateBookingPricingUI);
  els.bookingForm.addEventListener('change', (e) => {
    if (e.target.name === 'samagriMode') updateBookingPricingUI();
  });

  document.getElementById('toStep2Btn').addEventListener('click', () => {
    setBookingStep(2);
  });

  document.getElementById('backToStep1Btn').addEventListener('click', () => {
    setBookingStep(1);
  });

  document.getElementById('toStep3Btn').addEventListener('click', () => {
    const err = validateStep2();
    if (err) {
      els.step2Error.textContent = err;
      els.step2Error.classList.remove('hidden');
      return;
    }
    renderReviewStep();
    setBookingStep(3);
  });

  document.getElementById('backToStep2Btn').addEventListener('click', () => {
    setBookingStep(2);
  });

  els.bookingForm.addEventListener('submit', submitBooking);

  els.bookingsListContainer.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('button[data-view-pooja]');
    if (viewBtn) {
      closeModal(els.bookingsListModal);
      openDetailModal(viewBtn.dataset.viewPooja);
      return;
    }
    const cancelBtn = e.target.closest('button[data-cancel-ref]');
    if (cancelBtn) {
      const ref = cancelBtn.dataset.cancelRef;
      const updated = state.bookings.filter((b) => b.ref !== ref);
      saveBookings(updated);
      renderBookingsList();
      showToast(`Booking ${ref} cancelled.`);
    }
  });
}

function handleInitialHash() {
  if (window.location.hash.startsWith('#pooja=')) {
    const id = window.location.hash.replace('#pooja=', '').trim();
    if (POOJAS.some((p) => p.id === id)) {
      openDetailModal(id);
    }
  }
}

/* Init */
renderDeityFilters();
renderCatalog();
populateBookingSelects();
updateBookingsBadge();
bindEvents();
handleInitialHash();
