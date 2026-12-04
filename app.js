/* ==========================================================================
   LAYOUT PANEL CORP — Interactive Portfolio, Services, Before/After & Quote
   ========================================================================== */

const SERVICES_DATA = {
  siding: {
    title: 'Architectural Siding Systems',
    tag: 'Featured: Salem, MA Waterfront Residence',
    img: 'assets/images/salem-dusk-hardie.jpg?v=2',
    crop: 'pos-upper',
    desc: 'Precision installation of James Hardie® fiber cement (Lap, Panel, Shake & Board and Batten), LP® SmartSide® engineered wood, classic clapboard, and low-maintenance vinyl siding — engineered to resist rot, impact, and harsh New England freeze-thaw cycles.',
    specs: [
      'James Hardie® Lap, Panel, Shake & Board and Batten',
      'LP® SmartSide® Lap Siding & Charcoal SmartPanel',
      'Vinyl Siding & Classic New England Clapboard',
      'Laser-leveled courses & manufacturer spec compliance'
    ],
    cta: 'Request a Siding Estimate',
    serviceChip: 'Siding'
  },
  windows: {
    title: 'Windows & Exterior Doors',
    tag: 'Featured: Greater Boston Modern Townhouse',
    img: 'assets/images/townhouse-charcoal.jpg?v=2',
    crop: 'pos-mid-upper',
    desc: 'Upgrade thermal performance and curb appeal with architectural black-frame or classic white-frame windows, exterior entry doors, and French balcony doors — flashed and sealed tightly into your siding envelope.',
    specs: [
      'Black-frame & white-frame replacement windows',
      'Front entry, patio & French balcony doors',
      'Watertight sill pan & perimeter flashing',
      'Seamless exterior AZEK® casing integration'
    ],
    cta: 'Request a Window & Door Estimate',
    serviceChip: 'Windows'
  },
  trim: {
    title: 'AZEK® PVC Trim & Weatherproofing',
    tag: 'Featured: Custom Curved Balconies & Pediment',
    img: 'assets/images/barnred-after.jpg?v=2',
    crop: 'pos-mid-upper',
    desc: 'Rot-proof cellular PVC trim and high-performance building envelope preparation. From crisp bay window paneling and custom curved balconies to spotless ZIP System® sheathing & flashing, every seam is built to last.',
    specs: [
      'AZEK® corner boards, fascia & window casings',
      'Custom bay window & multi-story balcony trim',
      'ZIP System® structural sheathing & seam taping',
      'Rot-free, crisp architectural shadow lines'
    ],
    cta: 'Request a Trim & Wrap Estimate',
    serviceChip: 'AZEK Trim'
  },
  decks: {
    title: 'Decks & Covered Porches',
    tag: 'Featured: Massachusetts Composite Porch Build',
    img: 'assets/images/ma-porch-deck-finished.jpg?v=2',
    crop: 'pos-center',
    desc: 'Extend your living space outdoors with durable composite decking, wood balconies, square AZEK® porch columns, recessed-lit beadboard ceilings, and modern black-baluster railings built for New England seasons.',
    specs: [
      'Low-maintenance composite & wood decking',
      'Covered front porches & beadboard ceilings',
      'Wrapped AZEK® structural columns & stair skirts',
      'Code-compliant footings, framing & railings'
    ],
    cta: 'Request a Deck or Porch Estimate',
    serviceChip: 'Decks & Porches'
  },
  commercial: {
    title: 'Multi-Family & Commercial Cladding',
    tag: 'Featured: 5-Story Commercial James Hardie® Build',
    img: 'assets/images/commercial-hardie-panels.jpg?v=2',
    crop: 'pos-center',
    desc: 'High-production crews equipped with boom lifts, scaffolding, and commercial safety protocols for 3-story urban triple-deckers, townhome developments, and 4-to-5 story mixed-use buildings across Massachusetts and New Hampshire.',
    specs: [
      '4- and 5-story multi-family architectural panels',
      'Greater Boston triple-decker full exterior remodels',
      'Boom-lift & scaffolding certified installation crew',
      'Tight schedule coordination for builders & GCs'
    ],
    cta: 'Request a Commercial Bid',
    serviceChip: 'Siding'
  }
};

const BEFORE_AFTER_DATA = {
  tripledecker: {
    loc: 'Greater Boston, Massachusetts',
    title: '3-Story Urban Triple-Decker Remodel',
    desc: 'Transformed from raw green ZIP System® structural sheathing into a sharp New England showcase featuring light-gray horizontal siding, crisp white AZEK® paneled bay window trim, and sleek black-frame windows.',
    before: 'assets/images/tripledecker-before.jpg?v=2',
    after: 'assets/images/tripledecker-after.jpg?v=2',
    tags: ['Horizontal Siding', 'AZEK® Bay Trim', 'ZIP System® Wrap', 'Black Windows']
  },
  barnred: {
    loc: 'Massachusetts Multi-Story Project',
    title: 'Barn-Red James Hardie® & Curved Balconies',
    desc: 'From HardieWrap® framing to a bold architectural statement: deep barn-red James Hardie® siding paired with custom-fabricated white AZEK® curved balcony fascia, columns, and a vertical board-and-batten gable pediment.',
    before: 'assets/images/barnred-before.jpg?v=2',
    after: 'assets/images/barnred-after.jpg?v=2',
    tags: ['James Hardie® Siding', 'Custom Curved Trim', 'Board & Batten Gable', 'HardieWrap®']
  },
  cape: {
    loc: 'Massachusetts Residential Home',
    title: 'Classic New England Cape Full Re-Side',
    desc: 'Full residential envelope renewal transitioning from exposed yellow weather barrier to timeless light-gray James Hardie® lap siding, Hardie® shake accents, crisp white trim, and dark exterior shutters.',
    before: 'assets/images/cape-before.jpg?v=2',
    after: 'assets/images/cape-after.jpg?v=2',
    tags: ['James Hardie® Lap', 'Hardie® Shake', 'AZEK® Trim', 'Full Residential Remodel']
  }
};

const PROJECTS_DATA = [
  {
    id: 'salem-dusk',
    title: 'Waterfront Modern Board & Batten',
    location: 'Salem, Massachusetts',
    category: 'hardie',
    categories: ['hardie', 'decks', 'trim'],
    badge: 'James Hardie®',
    img: 'assets/images/salem-dusk-hardie.jpg?v=2',
    crop: 'pos-upper',
    lbPos: 'center 35%',
    summary: 'Deep navy James Hardie® vertical Board & Batten siding, crisp white AZEK® trim, glass deck railings, and warm exterior architectural lighting.',
    materials: ['James Hardie® Board & Batten', 'Hardie® Panel', 'AZEK® White Trim', 'Multi-Level Deck']
  },
  {
    id: 'hampton-gable',
    title: '4-Story Multi-Family LP® SmartSide®',
    location: 'Hampton, New Hampshire',
    category: 'smartside',
    categories: ['smartside', 'multifamily', 'trim'],
    badge: 'LP® SmartSide®',
    img: 'assets/images/hampton-smartside-gable.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'Large-scale multi-family development clad in light-gray LP® SmartSide® lap siding, charcoal SmartPanel accents, custom gable trim, and black-frame windows.',
    materials: ['LP® SmartSide® Lap', 'LP® Charcoal SmartPanel', 'LP® SmartTrim', 'Black-Frame Windows']
  },
  {
    id: 'ma-porch',
    title: 'Covered Front Porch & Composite Deck',
    location: 'Massachusetts',
    category: 'decks',
    categories: ['decks', 'hardie', 'trim'],
    badge: 'Decks & Trim',
    img: 'assets/images/ma-porch-deck-finished.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'Complete curb-appeal upgrade featuring gray composite decking and stairs, white AZEK® square porch columns, recessed-lit beadboard ceiling, and James Hardie® lap siding.',
    materials: ['Composite Decking', 'AZEK® Porch Columns', 'James Hardie® Lap', 'Exterior Entry Door']
  },
  {
    id: 'townhouse-charcoal',
    title: '3-Story Modern Charcoal Townhouse',
    location: 'Greater Boston, Massachusetts',
    category: 'multifamily',
    categories: ['multifamily', 'trim', 'hardie'],
    badge: 'Multi-Family',
    img: 'assets/images/townhouse-charcoal.jpg?v=2',
    crop: 'pos-mid-upper',
    lbPos: 'center 35%',
    summary: 'Contemporary 3-story urban townhome finished with charcoal horizontal siding, bold wide white AZEK® corner & window trim, black windows, and entry door.',
    materials: ['Charcoal Lap Siding', 'Wide AZEK® Trim', 'Black-Frame Windows', 'Garage & Entry Trim']
  },
  {
    id: 'commercial-panels',
    title: '5-Story Commercial Hardie® Panels',
    location: 'New England Commercial Build',
    category: 'multifamily',
    categories: ['multifamily', 'hardie'],
    badge: 'Commercial',
    img: 'assets/images/commercial-hardie-panels.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'High-elevation commercial installation pairing warm wood-tone James Hardie® lap siding with crisp white architectural Hardie® panels and black window assemblies.',
    materials: ['James Hardie® Panels', 'Wood-Tone Hardie® Lap', 'Commercial Scaffolding', 'Black Windows']
  },
  {
    id: 'barnred-balconies',
    title: 'Barn-Red Hardie® & Curved Balconies',
    location: 'Massachusetts',
    category: 'hardie',
    categories: ['hardie', 'trim', 'multifamily'],
    badge: 'Custom Trim',
    img: 'assets/images/barnred-after.jpg?v=2',
    crop: 'pos-mid-upper',
    lbPos: 'center 35%',
    summary: 'Multi-story residence featuring deep barn-red James Hardie® siding contrasted by custom curved white balcony trim, pilasters, and board-and-batten gable detailing.',
    materials: ['Barn-Red James Hardie®', 'Custom Curved AZEK®', 'Board & Batten Gable', 'HardieWrap®']
  },
  {
    id: 'triple-decker',
    title: 'Urban Triple-Decker Bay Facade',
    location: 'Greater Boston, Massachusetts',
    category: 'multifamily',
    categories: ['multifamily', 'trim'],
    badge: 'Triple-Decker',
    img: 'assets/images/tripledecker-after.jpg?v=2',
    crop: 'pos-mid-upper',
    lbPos: 'center 35%',
    summary: 'Full exterior renovation over green ZIP System® sheathing with light-gray siding, white paneled AZEK® three-story bay window facade, and black-frame windows.',
    materials: ['ZIP System® Prep', 'Paneled AZEK® Bay', 'Gray Lap Siding', 'Black Windows']
  },
  {
    id: 'vinyl-balcony',
    title: 'Vertical Vinyl Siding & Balcony Deck',
    location: 'Massachusetts',
    category: 'trim',
    categories: ['trim', 'decks'],
    badge: 'Vinyl & Deck',
    img: 'assets/images/vinyl-deck-balcony.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'Charcoal-gray vertical vinyl board-and-batten siding paired with crisp white AZEK® trim, French balcony doors, double black garage doors, and elevated deck framing.',
    materials: ['Vertical Vinyl Siding', 'AZEK® White Trim', 'French Balcony Doors', 'Elevated Wood Deck']
  },
  {
    id: 'townhouse-white',
    title: 'Modern White Townhome Exterior',
    location: 'Greater Boston, Massachusetts',
    category: 'trim',
    categories: ['trim', 'multifamily'],
    badge: 'Windows & Trim',
    img: 'assets/images/townhouse-white.jpg?v=2',
    crop: 'pos-mid-upper',
    lbPos: 'center 35%',
    summary: 'Clean 3-story contemporary white siding and architectural trim package highlighting high-contrast black window banks and modern entry lines.',
    materials: ['White Exterior Siding', 'AZEK® Corner Trim', 'Black-Frame Windows', 'Modern Facade']
  },
  {
    id: 'cape-remodel',
    title: 'Classic New England Cape Remodel',
    location: 'Massachusetts',
    category: 'hardie',
    categories: ['hardie', 'trim'],
    badge: 'Residential',
    img: 'assets/images/cape-after.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'Full residential transformation with light-gray James Hardie® lap siding, Hardie® shake gables, crisp white AZEK® bay window trim, and dark shutters.',
    materials: ['James Hardie® Lap', 'Hardie® Shake', 'White AZEK® Trim', 'Shutter Accents']
  },
  {
    id: 'cottage-porch',
    title: 'Cape Cottage Siding & Front Porch',
    location: 'Massachusetts',
    category: 'decks',
    categories: ['decks', 'hardie'],
    badge: 'Porch & Siding',
    img: 'assets/images/ma-cottage-porch-front.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'Full front elevation showing soft-gray horizontal siding, crisp white gable trim, white-framed windows, and covered porch construction.',
    materials: ['Gray Lap Siding', 'Covered Porch Build', 'White Gable Trim', 'Window Casing']
  },
  {
    id: 'hampton-front',
    title: 'Hampton Multi-Family Front Elevation',
    location: 'Hampton, New Hampshire',
    category: 'smartside',
    categories: ['smartside', 'multifamily'],
    badge: 'LP® SmartSide®',
    img: 'assets/images/hampton-smartside-front.jpg?v=2',
    crop: 'pos-center',
    lbPos: 'center center',
    summary: 'Front elevation of our 4-story Hampton, NH project blending crisp light-gray LP® SmartSide® gables, charcoal architectural panels, and masonry ground-floor transitions.',
    materials: ['LP® SmartSide®', 'Charcoal SmartPanel', 'Masonry Transitions', 'Multi-Family Crew']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initMobileDock();
  initServiceTabs();
  initBeforeAfter();
  initPortfolio();
  initEstimateForm();
  initScrollReveal();
});

/* ---------- Sticky Header State ---------- */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 18);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile Navigation ---------- */
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  const setMenu = (open) => {
    drawer.classList.toggle('open', open);
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => {
    setMenu(!drawer.classList.contains('open'));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
}

/* ---------- Sticky Mobile Bottom Dock ---------- */
function initMobileDock() {
  const dock = document.getElementById('mobileCtaDock');
  const estimateSection = document.getElementById('estimate');
  if (!dock || !estimateSection) return;

  const updateDock = () => {
    const pastHero = window.scrollY > 360;
    const rect = estimateSection.getBoundingClientRect();
    const inEstimate = rect.top < window.innerHeight * 0.75 && rect.bottom > 120;
    const modalOpen = document.getElementById('lightbox')?.classList.contains('open');
    dock.classList.toggle('visible', pastHero && !inEstimate && !modalOpen);
  };

  window.addEventListener('scroll', updateDock, { passive: true });
  window.addEventListener('resize', updateDock, { passive: true });
  updateDock();
}

/* ---------- Interactive Services Spotlight ---------- */
function initServiceTabs() {
  const tabs = document.querySelectorAll('.service-tab');
  const img = document.getElementById('spotlightImg');
  const tag = document.getElementById('spotlightTag');
  const title = document.getElementById('spotlightTitle');
  const desc = document.getElementById('spotlightDesc');
  const specs = document.getElementById('spotlightSpecs');
  const cta = document.getElementById('spotlightCta');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.service;
      const data = SERVICES_DATA[key];
      if (!data) return;

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      img.style.opacity = '0.35';
      setTimeout(() => {
        img.src = data.img;
        img.alt = data.title + ' by Layout Panel Corp';
        img.className = data.crop;
        img.style.opacity = '1';
      }, 120);

      tag.textContent = data.tag;
      title.textContent = data.title;
      desc.textContent = data.desc;
      specs.innerHTML = data.specs.map((item) => `<li>${item}</li>`).join('');
      cta.textContent = data.cta;

      cta.onclick = () => preselectServiceChip(data.serviceChip);

      if (window.innerWidth <= 900) {
        const spotlight = document.getElementById('serviceSpotlight');
        if (spotlight) {
          spotlight.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  });
}

function preselectServiceChip(val) {
  const chips = document.querySelectorAll('#serviceChips .select-chip');
  chips.forEach((c) => {
    if (c.dataset.val === val) {
      c.classList.add('active');
    }
  });
}

/* ---------- Interactive Before & After Slider ---------- */
function initBeforeAfter() {
  const slider = document.getElementById('baSlider');
  const beforeClip = document.getElementById('baBeforeClip');
  const handle = document.getElementById('baHandle');
  const beforeImg = document.getElementById('baBeforeImg');
  const afterImg = document.getElementById('baAfterImg');
  const locEl = document.getElementById('baLoc');
  const titleEl = document.getElementById('baTitle');
  const descEl = document.getElementById('baDesc');
  const tagsEl = document.getElementById('baTags');
  const switchBtns = document.querySelectorAll('.ba-switch-btn');

  let pct = 50;
  let dragging = false;

  function setPosition(nextPct) {
    pct = Math.max(4, Math.min(96, nextPct));
    beforeClip.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = `${pct}%`;
    slider.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function updateFromClientX(clientX) {
    const rect = slider.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(ratio);
  }

  slider.addEventListener('pointerdown', (e) => {
    dragging = true;
    slider.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  slider.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  slider.addEventListener('pointerup', () => {
    dragging = false;
  });

  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setPosition(pct - 5);
    if (e.key === 'ArrowRight') setPosition(pct + 5);
  });

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = BEFORE_AFTER_DATA[btn.dataset.ba];
      if (!data) return;

      switchBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      beforeImg.src = data.before;
      afterImg.src = data.after;
      locEl.textContent = data.loc;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      tagsEl.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
      setPosition(50);
    });
  });

  setPosition(50);
}

/* ---------- Portfolio Filter & Lightbox ---------- */
function initPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCategory = document.getElementById('lightboxCategory');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbLocation = document.getElementById('lightboxLocation');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbMaterials = document.getElementById('lightboxMaterials');
  const lbClose = document.getElementById('lightboxClose');
  const lbBackdrop = document.getElementById('lightboxBackdrop');
  const lbQuoteBtn = document.getElementById('lightboxQuoteBtn');

  function renderCards(filter) {
    const items =
      filter === 'all'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.categories.includes(filter));

    grid.innerHTML = items
      .map(
        (p) => `
      <article class="project-card" data-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
        <div class="project-thumb">
          <img src="${p.img}" alt="${p.title} — ${p.location}" class="${p.crop}" loading="lazy" />
          <span class="project-pill">${p.badge}</span>
          <span class="project-zoom-hint" aria-hidden="true">↗</span>
        </div>
        <div class="project-body">
          <span class="project-loc">${p.location}</span>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      const open = () => {
        const project = PROJECTS_DATA.find((x) => x.id === card.dataset.id);
        if (project) openLightbox(project);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openLightbox(project) {
    lbImg.src = project.img;
    lbImg.alt = `${project.title} — ${project.location}`;
    lbImg.style.objectPosition = project.lbPos || 'center center';
    lbCategory.textContent = project.badge;
    lbTitle.textContent = project.title;
    lbLocation.textContent = project.location;
    lbDesc.textContent = project.summary;
    lbMaterials.innerHTML = project.materials.map((m) => `<span>${m}</span>`).join('');
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('mobileCtaDock')?.classList.remove('visible');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    window.dispatchEvent(new Event('scroll'));
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCards(btn.dataset.filter);
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lbBackdrop.addEventListener('click', closeLightbox);
  lbQuoteBtn.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  renderCards('all');
}

/* ---------- Estimate Form & Multi-Select Chips ---------- */
function initEstimateForm() {
  const form = document.getElementById('estimateForm');
  const formWrap = document.getElementById('estimateFormWrap');
  const successBox = document.getElementById('estimateSuccess');
  const summaryText = document.getElementById('successSummaryText');
  const mailtoBtn = document.getElementById('mailtoDirectBtn');
  const resetBtn = document.getElementById('resetFormBtn');
  const chips = document.querySelectorAll('#serviceChips .select-chip');

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const city = document.getElementById('clientCity').value.trim();
    const propertyType = document.getElementById('propertyType').value;
    const material = document.getElementById('preferredMaterial').value;
    const notes = document.getElementById('projectNotes').value.trim();

    const selectedServices = Array.from(chips)
      .filter((c) => c.classList.contains('active'))
      .map((c) => c.dataset.val);

    const servicesLabel = selectedServices.length ? selectedServices.join(', ') : 'Exterior Solutions';

    summaryText.textContent = `Thank you, ${name}! Your free estimate summary for ${servicesLabel} (${propertyType} in ${city}) has been prepared. Click below to send it directly to layoutpanelscorp@yahoo.com or call (339) 241-1725 right now.`;

    const subject = encodeURIComponent(`Free Estimate Request — ${servicesLabel} (${city})`);
    const body = encodeURIComponent(
      `Hello Layout Panel Corp,\n\n` +
      `I would like to request a free exterior estimate:\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Location: ${city}\n` +
      `Property Type: ${propertyType}\n` +
      `Services: ${servicesLabel}\n` +
      `Preferred Material: ${material}\n` +
      `Notes: ${notes || 'N/A'}\n`
    );

    mailtoBtn.href = `mailto:layoutpanelscorp@yahoo.com?subject=${subject}&body=${body}`;
    formWrap.hidden = true;
    successBox.hidden = false;
  });

  resetBtn.addEventListener('click', () => {
    successBox.hidden = true;
    formWrap.hidden = false;
  });
}

/* ---------- Subtle Scroll Reveal ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}
