/* ==========================================================================
   CONMIX SARL — Forum Technique & Solutions (Interactive Logic)
   ========================================================================== */
(function () {
  'use strict';

  const WHATSAPP_NUMBER = '237656019363';
  const CONTACT_EMAIL = 'conmix.rt@gmail.com';
  const SITE_BASE = 'https://www.conmix-sarl.com/forum.html';

  const FALLBACK_TOPICS = [
    {
      id: 'corrosion-charpente-douala-kribi',
      category: 'corrosion',
      categoryLabel: 'Inox & Corrosion',
      date: 'Décembre 2026',
      readTime: '4 min',
      author: 'Bureau d’Études CONMIX SARL',
      severity: 'Fréquent en zone côtière',
      title: 'Charpente métallique qui rouille vite à Douala ou Kribi : comment la protéger durablement ?',
      summary: 'L’air chaud, humide et salin du littoral camerounais accélère la corrosion de l’acier non préparé. Voici le protocole anticorrosion qui multiplie par 5 la durée de vie de votre hangar.',
      problem: 'De nombreux hangars et auvents métalliques posés à Douala, Bonabéri, Kribi ou Limbé présentent des cloques de peinture et de la rouille perforante moins de 18 mois après la livraison, surtout au niveau des pieds de poteaux, des soudures et des pannes.',
      causes: [
        'Application directe d’une peinture antirouille basique sur un acier encore couvert de calamine, de graisse ou d’humidité.',
        'Absence de couche primaire riche en zinc ou épaisseur de film sec trop faible.',
        'Zone de rétention d’eau en pied de poteau (platine noyée dans le sol sans pente d’évacuation).',
        'Soudures réalisées sur site non brossées et non retouchées après le levage.'
      ],
      solution: [
        'Préparation mécanique rigoureuse en atelier (dégraissage complet + décalaminage / brossage mécanique ou sablage Sa 2.5 pour sites industriels).',
        'Application d’un primaire anticorrosion époxy ou riche en zinc suivi d’une finition polyuréthane résistante aux UV tropicaux.',
        'Privilégier des pannes C/Z galvanisées à chaud pour la toiture et le bardage.',
        'Surélever les platines de pieds de poteaux sur un dé béton hors d’eau (+15 à +20 cm) et retoucher la peinture après serrage des boulons.'
      ],
      avoid: 'Ne jamais peindre un acier mouillé par la rosée du matin ni laisser des profilés en contact direct avec la terre humide avant montage.',
      tip: 'Un entretien visuel annuel des zones exposées coûte 10 fois moins cher qu’une réhabilitation lourde de charpente.'
    }
  ];

  let allTopics = [];
  let activeCategory = 'all';
  let searchQuery = '';
  let activeTopic = null;

  /* ------------------------------------------------------------------------
     DOM Elements
     ------------------------------------------------------------------------ */
  const topicsGrid = document.getElementById('topics-grid');
  const topicsCount = document.getElementById('topics-count');
  const searchInput = document.getElementById('forum-search');
  const filterBtns = document.querySelectorAll('[data-forum-filter]');

  const readerModal = document.getElementById('reader-modal');
  const readerClose = document.getElementById('reader-close');
  const readerCat = document.getElementById('reader-cat');
  const readerDate = document.getElementById('reader-date');
  const readerAuthor = document.getElementById('reader-author');
  const readerTitle = document.getElementById('reader-title');
  const readerProblem = document.getElementById('reader-problem');
  const readerCauses = document.getElementById('reader-causes');
  const readerSolution = document.getElementById('reader-solution');
  const readerAvoid = document.getElementById('reader-avoid');
  const readerTip = document.getElementById('reader-tip');
  const readerShareFb = document.getElementById('reader-share-fb');
  const readerShareWa = document.getElementById('reader-share-wa');
  const readerCopyBtn = document.getElementById('reader-copy-link');
  const readerDiagBtn = document.getElementById('reader-diag-wa');

  const askForm = document.getElementById('forum-ask-form');
  const btnAskWa = document.getElementById('btn-ask-wa');
  const btnAskEmail = document.getElementById('btn-ask-email');
  const askStatus = document.getElementById('ask-status');

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTopicShareUrl(topicId) {
    return SITE_BASE + '#' + encodeURIComponent(topicId);
  }

  /* ------------------------------------------------------------------------
     Render Topics List
     ------------------------------------------------------------------------ */
  function renderTopics() {
    if (!topicsGrid) return;
    const q = normalizeText(searchQuery.trim());

    const filtered = allTopics.filter(function (t) {
      const catMatch = activeCategory === 'all' || t.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = normalizeText(
        [t.title, t.summary, t.problem, t.categoryLabel, (t.causes || []).join(' '), (t.solution || []).join(' ')].join(' ')
      );
      return haystack.indexOf(q) !== -1;
    });

    if (topicsCount) {
      const n = filtered.length;
      topicsCount.textContent = n + (n > 1 ? ' fiches techniques' : ' fiche technique');
    }

    if (filtered.length === 0) {
      topicsGrid.innerHTML =
        '<div class="forum-empty">' +
        '<h3>Aucune fiche ne correspond encore à « ' + escapeHtml(searchQuery) + ' »</h3>' +
        '<p>Posez directement votre problème à nos ingénieurs ci-dessous : nous vous répondrons rapidement et publierons la solution pour aider d’autres maîtres d’ouvrage.</p>' +
        '<a href="#poser-question" class="btn btn-primary btn-sm">Poser ce problème maintenant</a>' +
        '</div>';
      return;
    }

    topicsGrid.innerHTML = filtered
      .map(function (t) {
        return (
          '<article class="topic-card" data-topic-id="' + escapeHtml(t.id) + '">' +
          '  <div class="topic-meta">' +
          '    <span class="topic-cat-badge">' + escapeHtml(t.categoryLabel) + '</span>' +
          '    <span class="topic-date">' + escapeHtml(t.date) + ' &bull; ' + escapeHtml(t.readTime) + '</span>' +
          '  </div>' +
          '  <h3>' + escapeHtml(t.title) + '</h3>' +
          '  <p class="topic-summary">' + escapeHtml(t.summary) + '</p>' +
          '  <div class="topic-footer">' +
          '    <span class="topic-author">' + escapeHtml(t.author) + '</span>' +
          '    <button type="button" class="topic-read-btn" data-open-topic="' + escapeHtml(t.id) + '">Lire la solution &#8594;</button>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');

    topicsGrid.querySelectorAll('[data-open-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openTopic(btn.getAttribute('data-open-topic'), true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Topic Reader Modal + Deep-link Hash
     ------------------------------------------------------------------------ */
  function openTopic(topicId, updateHash) {
    const topic = allTopics.find(function (t) {
      return t.id === topicId;
    });
    if (!topic || !readerModal) return;
    activeTopic = topic;

    if (readerCat) readerCat.textContent = topic.categoryLabel + ' • ' + (topic.severity || 'Fiche experte');
    if (readerDate) readerDate.textContent = topic.date + ' • Lecture ' + topic.readTime;
    if (readerAuthor) readerAuthor.textContent = topic.author;
    if (readerTitle) readerTitle.textContent = topic.title;
    if (readerProblem) readerProblem.textContent = topic.problem;

    if (readerCauses) {
      readerCauses.innerHTML = (topic.causes || [])
        .map(function (c) {
          return '<li>' + escapeHtml(c) + '</li>';
        })
        .join('');
    }

    if (readerSolution) {
      readerSolution.innerHTML = (topic.solution || [])
        .map(function (s) {
          return '<li>' + escapeHtml(s) + '</li>';
        })
        .join('');
    }

    if (readerAvoid) readerAvoid.textContent = topic.avoid || '';
    if (readerTip) {
      readerTip.innerHTML = '<strong>Conseil de l’ingénieur CONMIX :</strong> ' + escapeHtml(topic.tip || '');
    }

    const shareUrl = getTopicShareUrl(topic.id);
    if (readerShareFb) {
      readerShareFb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl);
    }
    if (readerShareWa) {
      readerShareWa.href =
        'https://wa.me/?text=' +
        encodeURIComponent('Fiche technique CONMIX SARL : ' + topic.title + '\n' + shareUrl);
    }
    if (readerDiagBtn) {
      readerDiagBtn.href =
        'https://wa.me/' +
        WHATSAPP_NUMBER +
        '?text=' +
        encodeURIComponent(
          'Bonjour CONMIX SARL, je viens de lire la fiche du forum « ' +
            topic.title +
            ' » et je rencontre un problème similaire sur mon ouvrage.'
        );
    }
    if (readerCopyBtn) {
      readerCopyBtn.textContent = 'Copier le lien';
    }

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + topic.id);
    }

    readerModal.classList.add('open');
    readerModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeTopic() {
    if (!readerModal) return;
    readerModal.classList.remove('open');
    readerModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.location.hash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  if (readerClose) readerClose.addEventListener('click', closeTopic);
  if (readerModal) {
    readerModal.addEventListener('click', function (e) {
      if (e.target === readerModal) closeTopic();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && readerModal && readerModal.classList.contains('open')) {
      closeTopic();
    }
  });

  if (readerCopyBtn) {
    readerCopyBtn.addEventListener('click', function () {
      if (!activeTopic) return;
      const url = getTopicShareUrl(activeTopic.id);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          readerCopyBtn.textContent = 'Lien copié !';
        });
      } else {
        window.prompt('Copiez le lien direct de cette fiche :', url);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Filters & Live Search
     ------------------------------------------------------------------------ */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCategory = btn.getAttribute('data-forum-filter') || 'all';
      filterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderTopics();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      renderTopics();
    });
  }

  /* ------------------------------------------------------------------------
     Ask a Technical Problem Form (WhatsApp / Email)
     ------------------------------------------------------------------------ */
  function collectQuestion() {
    if (!askForm) return null;
    if (!askForm.reportValidity()) return null;

    const now = new Date();
    const ref =
      'CM-FORUM-' +
      now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0') +
      '-' +
      String(Math.floor(100 + Math.random() * 900));

    return {
      ref: ref,
      name: (document.getElementById('f-name')?.value || '').trim(),
      phone: (document.getElementById('f-phone')?.value || '').trim(),
      city: (document.getElementById('f-city')?.value || '').trim() || 'Cameroun',
      category: (document.getElementById('f-category')?.value || '').trim(),
      title: (document.getElementById('f-title')?.value || '').trim(),
      details: (document.getElementById('f-details')?.value || '').trim()
    };
  }

  function buildQuestionMessage(d) {
    return [
      'Bonjour CONMIX SARL — Question Forum Technique (' + d.ref + ')',
      '---',
      'Auteur : ' + d.name + ' (' + d.city + ')',
      'Téléphone : ' + d.phone,
      'Catégorie : ' + d.category,
      'Problème : ' + d.title,
      'Description : ' + d.details,
      '---',
      '(Je peux aussi joindre une photo du problème ici si besoin.)'
    ].join('\n');
  }

  function showAskStatus(ref, channel) {
    if (!askStatus) return;
    askStatus.innerHTML =
      '<strong>Question prête (' +
      escapeHtml(ref) +
      ') :</strong> Votre message technique vient d’être ouvert via <strong>' +
      escapeHtml(channel) +
      '</strong>. N’hésitez pas à y joindre une photo de votre ouvrage pour un diagnostic encore plus précis.';
    askStatus.classList.add('visible');
  }

  if (btnAskWa) {
    btnAskWa.addEventListener('click', function () {
      const data = collectQuestion();
      if (!data) return;
      const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildQuestionMessage(data));
      window.open(url, '_blank', 'noopener,noreferrer');
      showAskStatus(data.ref, 'WhatsApp Technique CONMIX');
    });
  }

  if (btnAskEmail) {
    btnAskEmail.addEventListener('click', function () {
      const data = collectQuestion();
      if (!data) return;
      const subject = encodeURIComponent('[' + data.ref + '] Forum Technique — ' + data.title);
      const body = encodeURIComponent(buildQuestionMessage(data));
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
      showAskStatus(data.ref, 'votre messagerie Email');
    });
  }

  if (askForm) {
    askForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btnAskWa) btnAskWa.click();
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap: Fetch JSON & Check Deep Link Hash
     ------------------------------------------------------------------------ */
  function initForum(topics) {
    allTopics = Array.isArray(topics) && topics.length ? topics : FALLBACK_TOPICS;
    renderTopics();

    const hashId = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
    if (hashId && hashId !== 'poser-question' && hashId !== 'sujets') {
      openTopic(hashId, false);
    }
  }

  fetch('data/forum-topics.json')
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(initForum)
    .catch(function () {
      initForum(FALLBACK_TOPICS);
    });
})();
