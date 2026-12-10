/* ==========================================================================
   CONMIX SARL & CONMIXTURE — Interactions & Dynamic Logic
   ========================================================================== */
(function () {
  'use strict';

  const WHATSAPP_NUMBER = '237656019363';
  const CONTACT_EMAIL = 'conmix.rt@gmail.com';

  /* ------------------------------------------------------------------------
     1. CASE STUDIES DATA (Authentic CONMIX SARL Projects)
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = {
    adpharma: {
      client: 'ADPHARMA — Industrie Pharmaceutique',
      sector: 'Construction Métallique • Grande Portée',
      location: 'Douala, Cameroun',
      title: 'Montage d’un hangar industriel pharmaceutique de 109 × 64 m (6 976 m²)',
      stat: '6 976 m² livrés en 2 mois',
      image: 'assets/images/hero-levage-charpente.jpg',
      alt: 'Levage de charpente métallique grand format CONMIX SARL',
      need: 'Assembler et monter une charpente métallique importée de très grande envergure (6 976 m²) destinée à abriter une unité industrielle pharmaceutique avec des exigences strictes de délais.',
      solution: 'Planification rigoureuse des séquences de levage, mobilisation d’équipes certifiées en EPI, contrôle géométrique permanent et coordination grutage permettant une livraison opérationnelle en 2 mois seulement.',
      pole: 'Construction Métallique / Hangar Industriel'
    },
    kpdc: {
      client: 'KPDC — Kribi Power Development Company (Globeleq)',
      sector: 'Génie Civil & Énergie',
      location: 'Kribi & Pama, Cameroun',
      title: 'Parking aérien de 40 places, salle d’archives & dallages industriels',
      stat: '40 places • Phases I & II',
      image: 'assets/images/genie-civil-dallage-kpdc.jpg',
      alt: 'Ferraillage et coulage de dallage béton armé sur le site KPDC Kribi',
      need: 'Réaliser des infrastructures béton armé durables sur un site énergétique stratégique (parking aérien 40 places avec salle d’archives en sous-sol, ouvrages scolaires et réhabilitations à Pama) sous standard HSE international.',
      solution: 'Exécution complète du ferraillage, coulage de dallages armés et ouvrages mixtes en conformité absolue avec les protocoles sécurité Zéro Accident de Globeleq / KPDC.',
      pole: 'Génie Civil & Fondations Industrielles'
    },
    bonaberi: {
      client: 'SCI Emergence • SOACAM',
      sector: 'Construction Métallique • Logistique',
      location: 'Bonabéri, Douala',
      title: 'Halles métalliques industrielles — Portiques à jarrets & pannes C/Z',
      stat: 'Acier S235 • 100 % Boulonné',
      image: 'assets/images/charpente-ossature-portique.jpg',
      alt: 'Ossature portique métallique à jarrets et contreventements à Bonabéri',
      need: 'Construire des entrepôts industriels et logistiques offrant un volume utile maximal sans poteaux intermédiaires, avec maîtrise stricte du budget acier.',
      solution: 'Dimensionnement Eurocodes EN 1993 sur Robot Structural Analysis, modélisation Advance Steel zéro collision, préfabrication en atelier à Bekoko et montage boulonné sur massifs béton.',
      pole: 'Construction Métallique / Hangar Industriel'
    },
    cimencam: {
      client: 'CIMENCAM (via Primelec)',
      sector: 'Cimenterie • Ingénierie BIM 3D',
      location: 'Douala, Cameroun',
      title: 'Passerelle métallique en treillis de 22 m de portée',
      stat: 'Portée libre 22 m',
      image: 'assets/images/bim-3d-advance-steel.jpg',
      alt: 'Modélisation 3D Autodesk Advance Steel de structure treillis CONMIX',
      need: 'Concevoir, calculer et monter une passerelle industrielle franchissant 22 m d’un seul tenant pour supporter des chemins de câbles critiques en environnement cimentier.',
      solution: 'Note de calcul complète éléments finis aux Eurocodes, optimisation du tonnage acier en treillis, préfabrication contrôlée et levage sécurisé en site exploité.',
      pole: 'Études & Ingénierie BIM 3D (Advance Steel)'
    },
    dpdc: {
      client: 'DPDC — Centrale Électrique de Dibamba',
      sector: 'Énergie • Génie Civil Industriel',
      location: 'Dibamba, Douala',
      title: 'Bac de décantation béton armé, caniveaux techniques & préparation profilés',
      stat: 'Haute exigence HSE',
      image: 'assets/images/equipe-profils-ipe.jpg',
      alt: 'Équipe CONMIX en EPI préparant les profilés IPE sur chantier industriel',
      need: 'Exécuter des ouvrages hydrauliques et techniques en béton armé (bac de décantation, caniveaux et aménagements annexes) au sein d’une centrale électrique en activité.',
      solution: 'Déploiement d’une équipe dédiée formée aux procédures HSE des sites énergétiques, traçabilité des matériaux et réception sans réserve.',
      pole: 'Génie Civil & Fondations Industrielles'
    },
    dangote: {
      client: 'Dangote Cement Cameroun & SCDP Nsam',
      sector: 'Industrie, Chaudronnerie & Pétrole / Gaz',
      location: 'Yassa (Douala) & Nsam (Yaoundé)',
      title: 'Miradors 6 m, château d’eau 10 000 L & poste de dépotage GPL',
      stat: 'Industrie & Pétrole / Gaz',
      image: 'assets/images/atelier-usinage-conmix.jpg',
      alt: 'Usinage et perçage magnétique de précision sur platines acier par l’équipe CONMIX',
      need: 'Fabriquer des équipements métalliques de haute sécurité (miradors 6 m, château d’eau 10 000 L, menuiserie inox pour Dangote ; charpente, tuyauterie industrielle et réseau incendie GPL pour SCDP s/c TEF SARL).',
      solution: 'Fabrication industrielle en atelier (découpe plasma SAF PRO, perçage magnétique de précision, soudage MIG/MAG 400A/500A) suivie d’une installation certifiée sur site sensible.',
      pole: 'Chaudronnerie, Tuyauterie & Maintenance'
    },
    portail: {
      client: 'Gamme Conmixture — Résidentiel & Tertiaire',
      sector: 'Menuiserie Métallique & Sécurité',
      location: 'Douala & Yaoundé',
      title: 'Portail coulissant contemporain à lames acier anthracite',
      stat: 'Sur mesure • Motorisable',
      image: 'assets/images/menuiserie-portail-moderne.jpg',
      alt: 'Portail coulissant contemporain acier anthracite réalisé par Conmixture / CONMIX',
      need: 'Allier sécurité périmétrique renforcée, intimité et design architectural contemporain pour une résidence de standing.',
      solution: 'Conception sur mesure par la branche Conmixture : châssis acier forte épaisseur, lames brise-vue ventilées, traitement anticorrosion multicouche et rail préparé pour motorisation.',
      pole: 'Conmixture : Portail / Porte / Garde-corps / Mobilier'
    }
  };

  /* ------------------------------------------------------------------------
     2. BIM / WORKSHOP VIEWER TABS DATA
     ------------------------------------------------------------------------ */
  const VIEWER_MODES = {
    bim: {
      image: 'assets/images/bim-3d-advance-steel.jpg',
      alt: 'Modèle filaire BIM 3D Autodesk Advance Steel CONMIX SARL',
      title: 'Maquette 3D Autodesk Advance Steel',
      desc: 'Zéro collision, repérage automatique de chaque pièce, plans de fabrication atelier et métrés exacts au kilogramme près.'
    },
    render: {
      image: 'assets/images/rendu-3d-halle-30x60.jpg',
      alt: 'Rendu 3D photoréaliste halle industrielle 30x60 m CONMIX SARL',
      title: 'Visualisation 3D Photoréaliste (Halle 30 × 60 m)',
      desc: 'Validation architecturale et fonctionnelle avec le Maître d’Ouvrage avant lancement de la première coupe d’acier.'
    },
    workshop: {
      image: 'assets/images/atelier-usinage-conmix.jpg',
      alt: 'Équipe CONMIX en atelier — perçage magnétique de platines acier',
      title: 'Préfabrication Contrôlée — Atelier de Bekoko',
      desc: 'Découpe plasma SAF PRO, soudage MIG/MAG 400A/500A sous gaz et perçage magnétique de précision sous contrôle qualité.'
    }
  };

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL & MOBILE NAVIGATION
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const waFloat = document.querySelector('.wa-float');
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function onScroll() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }
    if (waFloat) {
      waFloat.classList.toggle('visible', window.scrollY > 420);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('open', !expanded);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. REALISATIONS FILTER TABS
     ------------------------------------------------------------------------ */
  const projectFilterBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('[data-project-category]');

  projectFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-project-filter');
      projectFilterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      projectCards.forEach(function (card) {
        const cats = (card.getAttribute('data-project-category') || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. CONMIXTURE CATALOG FILTER TABS
     ------------------------------------------------------------------------ */
  const catalogFilterBtns = document.querySelectorAll('[data-catalog-filter]');
  const catalogCards = document.querySelectorAll('[data-catalog-category]');

  catalogFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-catalog-filter');
      catalogFilterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });

      catalogCards.forEach(function (card) {
        const cat = card.getAttribute('data-catalog-category');
        const match = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. BIM / RENDER / WORKSHOP VISUAL SWITCHER
     ------------------------------------------------------------------------ */
  const viewerTabs = document.querySelectorAll('[data-viewer-mode]');
  const viewerImg = document.getElementById('viewer-img');
  const viewerTitle = document.getElementById('viewer-title');
  const viewerDesc = document.getElementById('viewer-desc');

  viewerTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const modeKey = tab.getAttribute('data-viewer-mode');
      const data = VIEWER_MODES[modeKey];
      if (!data) return;

      viewerTabs.forEach(function (t) {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });

      if (viewerImg) {
        viewerImg.src = data.image;
        viewerImg.alt = data.alt;
      }
      if (viewerTitle) viewerTitle.textContent = data.title;
      if (viewerDesc) viewerDesc.textContent = data.desc;
    });
  });

  /* ------------------------------------------------------------------------
     7. CASE STUDY MODAL (LIGHTBOX)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('case-study-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalClient = document.getElementById('modal-client');
  const modalSector = document.getElementById('modal-sector');
  const modalLocation = document.getElementById('modal-location');
  const modalTitle = document.getElementById('modal-title');
  const modalNeed = document.getElementById('modal-need');
  const modalSolution = document.getElementById('modal-solution');
  const modalQuoteBtn = document.getElementById('modal-quote-btn');
  const modalWaBtn = document.getElementById('modal-wa-btn');

  let activeCaseStudy = null;

  function openCaseStudy(id) {
    const study = CASE_STUDIES[id];
    if (!study || !modal) return;
    activeCaseStudy = study;

    if (modalImg) {
      modalImg.src = study.image;
      modalImg.alt = study.alt;
    }
    if (modalClient) modalClient.textContent = study.client;
    if (modalSector) modalSector.textContent = study.sector;
    if (modalLocation) modalLocation.textContent = study.location;
    if (modalTitle) modalTitle.textContent = study.title;
    if (modalNeed) modalNeed.textContent = study.need;
    if (modalSolution) modalSolution.textContent = study.solution;

    if (modalWaBtn) {
      const waText = encodeURIComponent(
        'Bonjour CONMIX SARL, je vous contacte depuis votre site web au sujet d’un projet similaire à : ' +
          study.title +
          ' (' +
          study.client +
          ').'
      );
      modalWaBtn.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waText;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseStudy() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-study]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openCaseStudy(trigger.getAttribute('data-open-study'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeCaseStudy);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeCaseStudy();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeCaseStudy();
    }
  });

  /* ------------------------------------------------------------------------
     8. PRE-FILL QUOTE FORM HELPER (from Case Studies & Conmixture Catalog)
     ------------------------------------------------------------------------ */
  const quoteForm = document.getElementById('quote-form');
  const fieldService = document.getElementById('q-service');
  const fieldDetails = document.getElementById('q-details');
  const fieldName = document.getElementById('q-name');

  function prefillQuote(serviceLabel, note) {
    if (fieldService && serviceLabel) {
      for (let i = 0; i < fieldService.options.length; i++) {
        if (fieldService.options[i].value === serviceLabel) {
          fieldService.selectedIndex = i;
          break;
        }
      }
    }
    if (fieldDetails && note) {
      fieldDetails.value = note;
    }
    const contactSec = document.getElementById('contact');
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () {
        if (fieldName) fieldName.focus();
      }, 450);
    }
  }

  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener('click', function () {
      if (!activeCaseStudy) return;
      const pole = activeCaseStudy.pole;
      const title = activeCaseStudy.title;
      closeCaseStudy();
      prefillQuote(
        pole,
        'Demande d’étude / devis inspirée de la réalisation : ' + title + '.\nDimensions / localisation souhaitées : '
      );
    });
  }

  document.querySelectorAll('[data-prefill-product]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const product = btn.getAttribute('data-prefill-product');
      const service = btn.getAttribute('data-prefill-service') || 'Conmixture : Portail / Porte / Garde-corps / Mobilier';
      prefillQuote(
        service,
        'Bonjour, je souhaite un devis Conmixture pour : ' + product + '.\nDimensions approximatives / finition souhaitée : '
      );
    });
  });

  /* ------------------------------------------------------------------------
     9. INTERACTIVE QUOTE SUBMISSION (WhatsApp Direct + Email + Reference)
     ------------------------------------------------------------------------ */
  const btnSendWa = document.getElementById('btn-send-wa');
  const btnSendEmail = document.getElementById('btn-send-email');
  const formStatus = document.getElementById('form-status');

  function collectFormData() {
    if (!quoteForm) return null;
    if (!quoteForm.reportValidity()) return null;

    const now = new Date();
    const ref =
      'CM-WEB-' +
      now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') +
      '-' +
      String(Math.floor(100 + Math.random() * 900));

    return {
      ref: ref,
      name: (document.getElementById('q-name')?.value || '').trim(),
      company: (document.getElementById('q-company')?.value || '').trim() || 'Particulier',
      phone: (document.getElementById('q-phone')?.value || '').trim(),
      email: (document.getElementById('q-email')?.value || '').trim() || 'Non renseigné',
      city: (document.getElementById('q-city')?.value || '').trim() || 'Cameroun',
      service: (fieldService?.value || '').trim(),
      details: (fieldDetails?.value || '').trim()
    };
  }

  function buildMessage(d) {
    return [
      'Bonjour CONMIX SARL,',
      'Demande de devis depuis le site web (Réf. ' + d.ref + ')',
      '---',
      'Nom : ' + d.name,
      'Société / Profil : ' + d.company,
      'Téléphone : ' + d.phone,
      'Email : ' + d.email,
      'Localisation chantier : ' + d.city,
      'Pôle concerné : ' + d.service,
      'Détails du projet : ' + d.details
    ].join('\n');
  }

  function showStatus(ref, channel) {
    if (!formStatus) return;
    formStatus.innerHTML =
      '<strong>Demande préparée (' +
      ref +
      ') :</strong> Votre récapitulatif vient d’être ouvert via <strong>' +
      channel +
      '</strong>. Vous pouvez aussi nous joindre directement au <strong>+237 656 019 363</strong>.';
    formStatus.classList.add('visible');
  }

  if (btnSendWa) {
    btnSendWa.addEventListener('click', function () {
      const data = collectFormData();
      if (!data) return;
      const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildMessage(data));
      window.open(url, '_blank', 'noopener,noreferrer');
      showStatus(data.ref, 'WhatsApp Direct');
    });
  }

  if (btnSendEmail) {
    btnSendEmail.addEventListener('click', function () {
      const data = collectFormData();
      if (!data) return;
      const subject = encodeURIComponent('[' + data.ref + '] Demande de devis — ' + data.service);
      const body = encodeURIComponent(buildMessage(data));
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
      showStatus(data.ref, 'votre messagerie Email');
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btnSendWa) btnSendWa.click();
    });
  }
})();
