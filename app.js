const CASE_STUDIES = [
  {
    id: 'hypergrowth-launch',
    index: '001',
    category: 'CAMPAIGN',
    badge: 'PERFORMANCE',
    title: 'HYPERGROWTH LAUNCH',
    summary:
      'Integrated TikTok & Instagram Reels growth campaign delivering 240% engagement surge and 35,000 email captures.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB7zlu-oqKZyTtdcdG1__mnwnBS_W04PM3uqboZ3sjeIf72KIYw37Iq-CslesBndWY1Fn-CuGxuvMSv__UG45ipadu7ZLfPnAe1SncaKbgsYUW4dw6s1oXibFSczQoasDvQ_zti-xqhgvyhLts2VDF49gb-uEbMF4-R3gGJ9Ib1sdM5mtjbEIyavYrD-FTgWNmICxrlXeMPRYGnx5ts1fuUgS5USY0mMOsCPwR-N80',
    imageAlt: 'HyperGrowth Organic Social Launch visual preview',
    tools: ['Meta Ads', 'CapCut Pro', 'GA4'],
    timeframe: 'Q3 2024 · 8 Weeks',
    role: 'Campaign Strategist & Short-Form Creative Lead',
    challenge:
      'Early-stage product launch faced stagnant organic reach and high paid acquisition costs on standard static ad creatives.',
    strategy:
      'Built a 24-asset short-form vertical storytelling sprint pairing rapid hook testing on TikTok/Reels with retargeting lead magnets tracked end-to-end in GA4.',
    outcomes: [
      { label: 'Engagement Lift', value: '+240%' },
      { label: 'Email Captures', value: '35,000' },
      { label: 'CPA Reduction', value: '-38%' },
    ],
  },
  {
    id: 'd2c-brand-redesign',
    index: '002',
    category: 'ECOMMERCE',
    badge: 'CRO & DESIGN',
    title: 'D2C BRAND REDESIGN',
    summary:
      'Revamped customer journey and landing page UX for a sustainable apparel company, uplifting conversion rate from 1.4% to 3.8%.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBG_p-yqcUyg7j6HctHAmvlBVhfNSzPGQjh-ipuwXysUGv_xkz_CTCw_MuEtSLkhGVNsbtwhDWZbQIZoDc1HZthj4H-vhffh6jXw-JAsV6-o_l1RUC_SAnpoepZkF3Bo7jWUnCEl_2Ivh1bx-8pek1L51Dc9eKMGX6gMeuE17eAcXGtNgofIhPsguV9LScjpXE0f8_d7s14zu5Y9MbRrEEumdgV-HN8POrWEFJllCM',
    imageAlt: 'D2C Brand Conversion Optimization preview',
    tools: ['Shopify', 'Figma', 'Hotjar'],
    timeframe: 'Q1 2025 · 6 Weeks',
    role: 'UX Conversion Analyst & Storefront Designer',
    challenge:
      'High mobile drop-off at product detail pages caused by buried sizing specs, slow media payloads, and multi-step cart friction.',
    strategy:
      'Audited scroll heatmaps in Hotjar, restructured above-the-fold product proof in Figma, and launched a streamlined one-drawer Shopify checkout flow.',
    outcomes: [
      { label: 'Conversion Rate', value: '1.4% → 3.8%' },
      { label: 'Cart Abandonment', value: '-27%' },
      { label: 'Avg. Order Value', value: '+19%' },
    ],
  },
  {
    id: 'ai-content-engine',
    index: '003',
    category: 'INNOVATION',
    badge: 'AUTOMATION',
    title: 'AI CONTENT ENGINE',
    summary:
      'Engineered an automated newsletter, LinkedIn post scheduler, and trend scraping dashboard saving 18 manual hours weekly.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCU5n9zrYbOH-x6NhTBI29VydNs9ixzG7HWlxtOqSUXEvDEqS6IvOZhlqTfvsoN4bHpGRrgibEA7mMIP_GMwCQWLNezOgtvNh0mWAtRxJ6ZYkqDyo4HWVRUtJ93jB-Bu_kfzrt-EfjYftxT2U_J7rSetICDNGq1D6ONo2S67uWcXcvfTM-5xfimZOgkrhrcEQBy9QjgOz4p1glTvzZcYSJGotfj-PlL02Cqgry2CwY',
    imageAlt: 'AI Automated Content Marketing System preview',
    tools: ['OpenAI API', 'Make.com', 'Notion'],
    timeframe: 'Q2 2025 · 4 Weeks',
    role: 'Business Tech & AI Workflow Architect',
    challenge:
      'Weekly editorial curation and multi-channel copy adaptation required repetitive manual synthesis across disconnected spreadsheets and docs.',
    strategy:
      'Connected curated RSS/trend feeds through Make.com and structured LLM prompt pipelines into a human-in-the-loop Notion approval board.',
    outcomes: [
      { label: 'Manual Hours Saved', value: '18 hrs/wk' },
      { label: 'Publishing Cadence', value: '3.5x' },
      { label: 'Draft Approval Speed', value: '< 15 min' },
    ],
  },
];

function initImageFallbacks() {
  const images = document.querySelectorAll('img[data-fallback-title]');
  images.forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied === 'true') return;
      img.dataset.fallbackApplied = 'true';

      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', img.getAttribute('alt') || 'Visual archive');

      const titleEl = document.createElement('span');
      titleEl.className = 'image-fallback-title';
      titleEl.textContent = img.dataset.fallbackTitle || 'VISUAL ARCHIVE';

      const subEl = document.createElement('span');
      subEl.className = 'image-fallback-sub';
      subEl.textContent = img.dataset.fallbackSubtitle || 'DARREN AISHER PORTFOLIO';

      fallback.appendChild(titleEl);
      fallback.appendChild(subEl);
      img.replaceWith(fallback);
    });
  });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  if (!toggleBtn || !mobileNav || !iconOpen || !iconClose) return;

  const setOpen = (open) => {
    mobileNav.hidden = !open;
    iconOpen.hidden = open;
    iconClose.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(mobileNav.hidden);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initSkillHighlighters() {
  const skillTabs = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('[data-skill-group]');
  const pillarButtons = document.querySelectorAll('[data-target-group]');
  const skillsSection = document.getElementById('skills');

  const applySkillFilter = (groupId) => {
    skillTabs.forEach((tab) => {
      const target = tab.getAttribute('data-skill-filter');
      const isSelected = target === groupId;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.classList.remove('is-active', 'is-active-crimson');
      if (isSelected) {
        tab.classList.add(groupId === 'all' ? 'is-active' : 'is-active-crimson');
      }
    });

    skillCards.forEach((card) => {
      const cardGroup = card.getAttribute('data-skill-group');
      card.classList.remove('is-highlighted', 'is-dimmed');
      if (groupId !== 'all') {
        if (cardGroup === groupId) {
          card.classList.add('is-highlighted');
        } else {
          card.classList.add('is-dimmed');
        }
      }
    });
  };

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const groupId = tab.getAttribute('data-skill-filter') || 'all';
      applySkillFilter(groupId);
    });
  });

  pillarButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetGroup = btn.getAttribute('data-target-group') || 'all';
      applySkillFilter(targetGroup);
      if (skillsSection) {
        skillsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initProjectFilter() {
  const filterTabs = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('[data-project-category]');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.getAttribute('data-project-filter') || 'ALL';

      filterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.setAttribute('aria-selected', String(isCurrent));
        t.classList.toggle('is-active', isCurrent);
      });

      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-project-category');
        card.hidden = selected !== 'ALL' && cat !== selected;
      });
    });
  });
}

function initCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const modalSheet = document.getElementById('modal-sheet');
  const closeBtn = document.getElementById('modal-close-btn');
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');

  const elIndex = document.getElementById('modal-index');
  const elCategory = document.getElementById('modal-category');
  const elTimeframe = document.getElementById('modal-timeframe');
  const elImg = document.getElementById('modal-img');
  const elBadge = document.getElementById('modal-badge');
  const elTitle = document.getElementById('modal-title');
  const elRole = document.getElementById('modal-role');
  const elSummary = document.getElementById('modal-summary');
  const elTools = document.getElementById('modal-tools');
  const elOutcomes = document.getElementById('modal-outcomes');
  const elChallenge = document.getElementById('modal-challenge');
  const elStrategy = document.getElementById('modal-strategy');

  if (!modal || !modalSheet || !closeBtn || !prevBtn || !nextBtn) return;

  let activeIndex = -1;

  const renderStudy = (studyIndex) => {
    const study = CASE_STUDIES[studyIndex];
    if (!study) return;
    activeIndex = studyIndex;

    if (elIndex) elIndex.textContent = study.index;
    if (elCategory) elCategory.textContent = study.category;
    if (elTimeframe) elTimeframe.textContent = study.timeframe;
    if (elBadge) elBadge.textContent = `${study.badge} · CASE STUDY`;
    if (elTitle) elTitle.textContent = study.title;
    if (elRole) elRole.textContent = `ROLE: ${study.role}`;
    if (elSummary) elSummary.textContent = study.summary;
    if (elChallenge) elChallenge.textContent = study.challenge;
    if (elStrategy) elStrategy.textContent = study.strategy;

    if (elImg instanceof HTMLImageElement) {
      elImg.src = study.imageUrl;
      elImg.alt = study.imageAlt;
    }

    if (elTools) {
      elTools.replaceChildren();
      study.tools.forEach((tool, idx) => {
        const span = document.createElement('span');
        span.textContent = tool;
        elTools.appendChild(span);
        if (idx < study.tools.length - 1) {
          const sep = document.createElement('span');
          sep.className = 'text-muted';
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '/';
          elTools.appendChild(sep);
        }
      });
    }

    if (elOutcomes) {
      elOutcomes.replaceChildren();
      study.outcomes.forEach((outcome) => {
        const cell = document.createElement('div');
        cell.className = 'modal-outcome-cell';

        const val = document.createElement('span');
        val.className = 'modal-outcome-val tabular-nums';
        val.textContent = outcome.value;

        const lbl = document.createElement('span');
        lbl.className = 'modal-outcome-lbl';
        lbl.textContent = outcome.label;

        cell.appendChild(val);
        cell.appendChild(lbl);
        elOutcomes.appendChild(cell);
      });
    }

    const prevStudy =
      CASE_STUDIES[(studyIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
    const nextStudy = CASE_STUDIES[(studyIndex + 1) % CASE_STUDIES.length];
    prevBtn.textContent = `← Prev: ${prevStudy.title}`;
    nextBtn.textContent = `Next: ${nextStudy.title} →`;
  };

  const openModal = (studyId) => {
    const idx = CASE_STUDIES.findIndex((item) => item.id === studyId);
    if (idx === -1) return;
    renderStudy(idx);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    activeIndex = -1;
  };

  document.querySelectorAll('[data-open-case-study]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-case-study');
      if (id) openModal(id);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  modalSheet.addEventListener('click', (event) => {
    event.stopPropagation();
  });

  prevBtn.addEventListener('click', () => {
    if (activeIndex === -1) return;
    renderStudy((activeIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  });

  nextBtn.addEventListener('click', () => {
    if (activeIndex === -1) return;
    renderStudy((activeIndex + 1) % CASE_STUDIES.length);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function initJourneyFilter() {
  const filterTabs = document.querySelectorAll('[data-journey-filter]');
  const items = document.querySelectorAll('[data-journey-category]');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selected = tab.getAttribute('data-journey-filter') || 'all';

      filterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.setAttribute('aria-selected', String(isCurrent));
        t.classList.toggle('is-active', isCurrent);
      });

      items.forEach((item) => {
        const cat = item.getAttribute('data-journey-category');
        item.hidden = selected !== 'all' && cat !== selected;
      });
    });
  });
}

function initContactSection() {
  const form = document.getElementById('contact-form');
  const confirmation = document.getElementById('contact-confirmation');
  const confirmationHeading = document.getElementById('confirmation-heading');
  const resetBtn = document.getElementById('send-another-btn');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');

  if (
    form instanceof HTMLFormElement &&
    confirmation &&
    confirmationHeading &&
    resetBtn &&
    nameInput instanceof HTMLInputElement &&
    emailInput instanceof HTMLInputElement &&
    messageInput instanceof HTMLTextAreaElement
  ) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();
      if (!nameVal || !emailVal || !messageVal) return;

      confirmationHeading.textContent = `THANK YOU, ${nameVal.toUpperCase()}.`;
      form.hidden = true;
      confirmation.hidden = false;
      form.reset();
    });

    resetBtn.addEventListener('click', () => {
      confirmation.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }

  document.querySelectorAll('[data-copy-value]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-value');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        window.setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 2000);
      } catch {
        btn.textContent = 'Copy';
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initImageFallbacks();
  initMobileMenu();
  initSkillHighlighters();
  initProjectFilter();
  initCaseStudyModal();
  initJourneyFilter();
  initContactSection();
});