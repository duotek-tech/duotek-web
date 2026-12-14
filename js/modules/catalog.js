/**
 * Duotek — Interactive Services Catalog Controller
 * Handles category filtering and search
 */

export class CatalogController {
  constructor() {
    this.filterButtons = [...document.querySelectorAll('[data-filter]')];
    this.cards = [...document.querySelectorAll('.catalog-card, .service-modern-card')];
    this.groups = [...document.querySelectorAll('.catalog-group')];
    this.cardTimers = new WeakMap();
    this.init();
  }

  init() {
    if (this.filterButtons.length === 0) return;

    this.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.filter;

        this.filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        this.filterCards(category);
      });
    });
  }

  matchesFilter(card, filter) {
    if (filter === 'all') return true;
    return card.dataset.category === filter || card.dataset.subcategory === filter;
  }

  filterCards(filter) {
    this.cards.forEach((card) => {
      const pending = this.cardTimers.get(card);
      if (pending) {
        clearTimeout(pending);
        this.cardTimers.delete(card);
      }

      if (this.matchesFilter(card, filter)) {
        card.style.display = 'flex';
        const t = setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 20);
        this.cardTimers.set(card, t);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        const t = setTimeout(() => {
          card.style.display = 'none';
        }, 180);
        this.cardTimers.set(card, t);
      }
    });

    this.groups.forEach((group, idx) => {
      const groupCards = [...group.querySelectorAll('.catalog-card')];
      const hasMatch = groupCards.some((card) => this.matchesFilter(card, filter));
      group.style.display = hasMatch ? 'block' : 'none';
      if (hasMatch && filter !== 'all') {
        group.style.marginTop = '0';
        group.style.paddingTop = '0';
        group.style.borderTop = 'none';
      } else if (hasMatch && idx > 0) {
        group.style.marginTop = '';
        group.style.paddingTop = '';
        group.style.borderTop = '';
      }
    });

    if (window.ScrollTrigger) {
      setTimeout(() => window.ScrollTrigger.refresh(), 220);
    }
  }
}
