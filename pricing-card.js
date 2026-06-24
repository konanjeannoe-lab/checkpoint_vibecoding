/**
 * Affiche un message temporaire en bas à droite
 */
function showToast(message, duration = 3000) {
  let toast = document.getElementById('toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, duration);
}

/**
 * Crée une carte de prix réutilisable
 *
 * @param {Object} config
 * @param {string}   config.id          - Identifiant unique du forfait
 * @param {string}   config.title       - Nom du forfait
 * @param {string}   config.price       - Montant (ex: "9,99 $")
 * @param {string}   config.period      - Période (ex: "/mois")
 * @param {string[]} config.features    - Liste des fonctionnalités
 * @param {string}   config.buttonText  - Texte du bouton
 * @param {boolean}  [config.featured]  - Mettre en avant cette carte
 * @param {string}   [config.badge]     - Badge optionnel (ex: "Populaire")
 * @param {Function} [config.onSelect]  - Callback async au clic
 * @returns {HTMLElement}
 */
export function createPricingCard({
  id,
  title,
  price,
  period = '/mois',
  features = [],
  buttonText = 'Choisir',
  featured = false,
  badge = null,
  onSelect = null,
}) {
  const article = document.createElement('article');
  article.className = 'pricing-card' + (featured ? ' pricing-card--featured' : '');
  article.setAttribute('aria-labelledby', `plan-${id}`);

  // Badge (optionnel)
  if (badge) {
    const badgeEl = document.createElement('span');
    badgeEl.className = 'pricing-card__badge';
    badgeEl.textContent = badge;
    article.appendChild(badgeEl);
  }

  // Titre
  const heading = document.createElement('h2');
  heading.className = 'pricing-card__title';
  heading.id = `plan-${id}`;
  heading.textContent = title;
  article.appendChild(heading);

  // Prix
  const priceEl = document.createElement('p');
  priceEl.className = 'pricing-card__price';
  priceEl.textContent = price;
  article.appendChild(priceEl);

  const periodEl = document.createElement('p');
  periodEl.className = 'pricing-card__period';
  periodEl.textContent = period;
  article.appendChild(periodEl);

  // Fonctionnalités
  const ul = document.createElement('ul');
  ul.className = 'pricing-card__features';
  features.forEach((feature) => {
    const li = document.createElement('li');
    li.textContent = feature;
    ul.appendChild(li);
  });
  article.appendChild(ul);

  // Bouton
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pricing-card__btn';
  btn.textContent = buttonText;
  btn.setAttribute('aria-label', `${buttonText} — ${title}`);

  btn.addEventListener('click', async () => {
    if (typeof onSelect !== 'function') return;

    const originalText = buttonText;
    btn.disabled = true;
    btn.classList.add('is-loading');
    btn.textContent = 'Chargement…';

    try {
      await onSelect({ id, title, price, period, features });
    } catch (err) {
      showToast(`Erreur : ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.classList.remove('is-loading');
      btn.textContent = originalText;
    }
  });

  article.appendChild(btn);
  return article;
}

/* ── Données des forfaits ── */
const PLANS = [
  {
    id: 'basic',
    title: 'Forfait de base',
    price: '9,99 $',
    period: '/mois',
    features: [
      '1 Go de stockage',
      'Assistance de base',
      'Toutes les fonctionnalités principales',
    ],
    buttonText: "Démarrer l'essai",
    onSelect: async (plan) => {
      // Simule un appel réseau (remplacez par votre vraie logique)
      await new Promise((resolve) => setTimeout(resolve, 1200));
      showToast(`Essai démarré pour « ${plan.title} » !`);
    },
  },
  {
    id: 'pro',
    title: 'Forfait Pro',
    price: '19,99 $',
    period: '/mois',
    featured: true,
    badge: 'Populaire',
    features: [
      '10 Go de stockage',
      'Assistance prioritaire',
      'Fonctionnalités avancées',
      'Rapports mensuels',
    ],
    buttonText: 'Choisir Pro',
    onSelect: async (plan) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      showToast(`Forfait « ${plan.title} » sélectionné !`);
      // Exemple : redirection vers une page d'inscription
      // window.location.href = `/signup?plan=${plan.id}`;
    },
  },
  {
    id: 'enterprise',
    title: 'Entreprise',
    price: '49,99 $',
    period: '/mois',
    features: [
      'Stockage illimité',
      'Assistance 24/7',
      'API & intégrations',
      'Gestion multi-utilisateurs',
    ],
    buttonText: 'Nous contacter',
    onSelect: async (plan) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      showToast(`Demande envoyée pour « ${plan.title} ».`);
    },
  },
];

/* ── Initialisation ── */
const grid = document.getElementById('pricing-grid');

PLANS.forEach((plan) => {
  grid.appendChild(createPricingCard(plan));
});