(() => {
  // Fit the visible pixels at their original size (never zoomed > 1),
  // targeting ~75% of the arch width/height so they fit cleanly without overflowing.
  const specs = {
    "araignee-geante-attaque.gif":[512,512,160,195,340,315],
    "araignee-geante-repos.gif":[512,512,165,200,335,310],
    "arbre-attaque.gif":[512,512,169,158,342,355],
    "arbre-d\u00e9g\u00e2t.gif":[512,512,182,164,331,348],
    "arbre-repos.gif":[512,512,206,158,305,355],
    "arbre-saigne.gif":[512,512,177,159,334,353],
    "cheval-marin-nage-II.gif":[512,512,214,154,298,256],
    "cheval-marin-nage.gif":[512,512,211,155,301,256],
    "cheval-marin-repos.gif":[512,512,222,152,290,256],
    "cheval-noir-course.gif":[512,512,211,212,301,300],
    "cheval-noir-marche.gif":[512,512,216,218,297,294],
    "cheval-noir-repos.gif":[512,512,219,221,293,291],
    "chien-volant-marche.gif":[512,512,223,226,288,286],
    "chien-volant-repos.gif":[512,512,229,227,283,285],
    "chien-volant-vol.gif":[512,512,227,217,284,295],
    "cochon-bleu-course.gif":[512,512,224,201,287,256],
    "cochon-bleu-marche.gif":[512,512,226,207,286,256],
    "cochon-bleu-repos.gif":[512,512,231,210,281,256],
    "dame-blanche-pleure.gif":[512,512,233,180,279,256],
    "dame-blanche-repos.gif":[512,512,234,175,278,256],
    "dame-blanche-vol.gif":[512,512,226,199,285,256],
    "dragon-vol.gif":[512,512,183,168,318,256],
    "dragon-marche.gif":[512,512,205,170,306,256],
    "dragon-repos.gif":[512,512,205,170,306,256],
    "gnome-course.gif":[512,512,237,239,271,287],
    "gnome-marche.gif":[512,512,240,236,274,287],
    "gnome-repos.gif":[512,512,246,233,266,284],
    "griffon-course.gif":[512,512,192,118,320,256],
    "griffon-marche.gif":[512,512,201,153,310,256],
    "griffon-repos.gif":[512,512,205,170,306,256],
    "griffon-vol.gif":[512,512,185,112,327,256],
    "hippogriffe-course.gif":[512,512,205,155,306,256],
    "hippogriffe-marche.gif":[512,512,206,140,307,256],
    "hippogriffe-repos.gif":[512,512,208,155,305,256],
    "hippogriffe-vol.gif":[512,512,173,73,339,256],
    "jacks-mistigris-attaque.gif":[512,512,233,218,278,294],
    "jacks-mistigris-marche.gif":[512,512,234,223,277,289],
    "jacks-mistigris-repos.gif":[512,512,246,220,267,292],
    "kraken-repos.gif":[512,512,170,160,341,256],
    "kraken-nage.gif":[512,512,170,160,341,256],
    "lutin-course.gif":[512,512,241,218,271,256],
    "lutin-marche.gif":[512,512,242,218,271,256],
    "lutin-repos.gif":[512,512,245,217,267,256],
    "feu-follet-danse.gif":[512,512,238,225,274,287],
    "memphr\u00e9-nage-II.gif":[512,512,179,133,332,256],
    "memphr\u00e9-nage.gif":[512,512,165,151,346,256],
    "memphr\u00e9-repos.gif":[512,512,170,160,341,256],
    "nain-jaune-course.gif":[512,512,237,204,275,256],
    "nain-jaune-marche.gif":[512,512,239,202,273,256],
    "nain-jaune-repos.gif":[512,512,245,201,267,256],
    "pegase-marche.gif":[512,512,203,150,309,256],
    "pegase-repos.gif":[512,512,206,180,306,256],
    "pegase-vol.gif":[512,512,194,115,319,256],
    "phenix-marche.gif":[512,512,220,220,291,256],
    "phenix-repos.gif":[512,512,223,217,289,256],
    "phenix-vol.gif":[512,512,208,158,304,256],
    "ponik-nage-II.gif":[512,512,176,150,334,256],
    "ponik-nage.gif":[512,512,164,158,347,256],
    "ponik-repos.gif":[512,512,166,165,344,256],
    "sasquatch-attaque.gif":[512,512,225,178,288,286],
    "sasquatch-course.gif":[512,512,219,185,294,286],
    "sasquatch-repos.gif":[512,512,228,190,285,286],
    "serpent-de-mer-nage-II.gif":[512,512,179,133,332,256],
    "serpent-de-mer-nage.gif":[512,512,165,151,346,256],
    "serpent-de-mer-repos.gif":[512,512,170,160,341,256],
    "sirene-nage-II.gif":[512,512,211,200,303,284],
    "sirene-nage.gif":[512,512,211,211,304,284],
    "sirene-repos.gif":[512,512,211,236,301,284],
    "windigo-attaque.gif":[512,512,233,184,276,286],
    "windigo-marche.gif":[512,512,216,180,289,288],
    "windigo-repos.gif":[512,512,233,181,281,282]
  };

  function fit(niche) {
    const img = niche.querySelector('img');
    if (!img) return;
    const name = decodeURIComponent((img.getAttribute('src') || '').split('/').pop().split('?')[0]);
    const spec = specs[name];
    if (!spec) return;

    const [w, h, l, t, r, b] = spec;
    const boxW = Math.max(1, r - l);
    const boxH = Math.max(1, b - t);

    // Pas de zoom (scale <= 1) : réduit seulement si la créature dépasse 75% de l'arche
    const targetW = niche.clientWidth * 0.75;
    const targetH = niche.clientHeight * 0.65;
    const scale = Math.min(1, targetW / boxW, targetH / boxH);

    const spriteW = w * scale;
    const cx = -((l + r) / 2 / w) * 100;
    const cy = -((t + b) / 2 / h) * 100;

    img.style.setProperty('--sprite-width', spriteW.toFixed(1) + 'px');
    img.style.setProperty('--sprite-x', cx.toFixed(2) + '%');
    img.style.setProperty('--sprite-y', cy.toFixed(2) + '%');
  }

  const niches = document.querySelectorAll('.creature-niche, .niche');
  niches.forEach(fit);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(entries => entries.forEach(entry => fit(entry.target)));
    niches.forEach(niche => observer.observe(niche));
  } else {
    window.addEventListener('resize', () => niches.forEach(fit));
  }

  // Fenêtre modale carrée 768x768 px sans rectangle/bordure autour
  const dialog = document.createElement('dialog');
  dialog.className = 'animation-dialog';
  dialog.setAttribute('aria-label', 'Aperçu de l’animation');
  dialog.innerHTML =
    '<div class="animation-stage">' +
      '<button type="button" class="animation-close" aria-label="Fermer l’aperçu">Fermer ×</button>' +
      '<img alt="">' +
    '</div>';
  document.body.append(dialog);

  const preview = dialog.querySelector('img');
  let trigger;

  document.querySelectorAll('.niche-trigger, .card-preview').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img') || button.closest('.creature-niche')?.querySelector('img');
      if (!img) return;
      trigger = button;
      preview.removeAttribute('width');
      preview.removeAttribute('height');
      preview.src = button.dataset.gif || img.getAttribute('src');
      preview.alt = button.dataset.caption || img.alt;
      dialog.showModal();
    });
  });

  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.classList.contains('animation-stage')) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    preview.removeAttribute('src');
    if (trigger) trigger.focus();
  });
})();
