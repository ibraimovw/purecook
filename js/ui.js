// Общие элементы интерфейса: шапка, подвал, карточки и иконки
import { isFavorite, toggleFavorite } from './favorites.js';
import { catName, getText, setLang } from './i18n.js';

export function esc(text) {
  return String(text || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export const icons = {
  logo: `
    <svg width="32" height="32" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M18 35C12.5 34.4 9 30 9.6 24.8C10.2 20 14.5 17 19.4 18.2C21.6 13.2 26.5 10.2 31.6 10.6C37 11 41.2 14.6 42.4 19.2C46.8 18.4 50.8 21.6 51 26.2C51.2 31 47.4 34.6 42.2 35L40.8 42.4C34.4 39.4 26 39.4 19.6 42.4L18 35Z" stroke="#18311F" stroke-width="3" stroke-linejoin="round" fill="#FFFDF8"/>
      <path d="M21 44.8C27 42.4 33.8 42.4 39.8 44.8" stroke="#18311F" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M46.5 41.5C46.5 36.2 50.8 31.8 56.5 31.8C56.5 37 52.2 41.5 46.5 41.5Z" fill="#5F7E2E"/>
      <path d="M48.5 45.2C50.2 41.6 54 39.8 57.8 40.8C56.1 44.4 52.3 46.2 48.5 45.2Z" fill="#6E8D38"/>
      <path d="M14 51.5C24.5 56.8 38.5 56.8 49 51.5" stroke="#18311F" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
  search: `
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8"/>
      <path d="m21 21-4.3-4.3"/>
    </svg>
  `,
  heart: (filled = false) => `
    <svg class="icon" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
    </svg>
  `,
  arrowLeft: `
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m12 19-7-7 7-7"/>
      <path d="M19 12H5"/>
    </svg>
  `,
  arrowRight: `
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14"/>
      <path d="m12 5 7 7-7 7"/>
    </svg>
  `,
  arrowUp: `
    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m5 12 7-7 7 7"/>
      <path d="M12 19V5"/>
    </svg>
  `,
  home: `
    <svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    </svg>
  `,
  book: `
    <svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>
    </svg>
  `,
  grid: `
    <svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="7" height="7" x="3" y="3" rx="1"/>
      <rect width="7" height="7" x="14" y="3" rx="1"/>
      <rect width="7" height="7" x="14" y="14" rx="1"/>
      <rect width="7" height="7" x="3" y="14" rx="1"/>
    </svg>
  `
};

export function mediaHtml(recipe, lang) {
  const label = catName(recipe.category, lang) || getText(lang).recipe.noPhoto;
  if (!recipe.image) {
    return `<div class="media-fallback"><span>${esc(label)}</span></div>`;
  }

  return `
    <img
      src="${esc(recipe.image)}"
      alt="${esc(recipe.title)}"
      loading="lazy"
      referrerpolicy="no-referrer"
      onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
    />
    <div class="media-fallback hidden">
      <span>${esc(label)}</span>
    </div>
  `;
}

export function cardHtml(recipe, lang) {
  const t = getText(lang);
  const saved = isFavorite(recipe.id);
  const meta = [catName(recipe.category, lang), recipe.area].filter(Boolean).join(' · ');
  const url = `#recipe?id=${encodeURIComponent(recipe.id)}`;

  return `
    <article class="recipe-card">
      <a href="${url}" class="card-media">
        ${mediaHtml(recipe, lang)}
      </a>

      <div class="card-body">
        <div>
          ${meta ? `<div class="card-meta">${esc(meta)}</div>` : ''}
          <a href="${url}">
            <h3 class="card-title">${esc(recipe.title)}</h3>
          </a>
        </div>

        <div class="card-footer">
          <a href="${url}" class="link-inline">
            <span>${esc(t.home.heroCta)}</span>
            ${icons.arrowRight}
          </a>

          <button
            type="button"
            class="icon-btn ${saved ? 'is-active' : ''}"
            data-fav-id="${esc(recipe.id)}"
            aria-label="${esc(saved ? t.recipe.removeFavorite : t.recipe.addFavorite)}"
          >
            ${icons.heart(saved)}
          </button>
        </div>
      </div>
    </article>
  `;
}

export function skeletonHtml(count = 6) {
  let out = '';
  for (let i = 0; i < count; i++) {
    out += `
      <div class="skeleton-card">
        <div class="card-media skeleton-block"></div>
        <div class="card-body">
          <div class="skeleton-block" style="height: 14px; width: 45%; border-radius: 4px;"></div>
          <div class="skeleton-block" style="height: 22px; width: 85%; border-radius: 4px; margin-top: 8px;"></div>
        </div>
      </div>
    `;
  }
  return out;
}

export function renderPage(app, activeNav, lang, bodyHtml, onLangChange) {
  const t = getText(lang);
  document.documentElement.lang = lang;

  const navClass = (name) => (activeNav === name ? 'nav-link is-active' : 'nav-link');
  const tabClass = (name) => (activeNav === name ? 'mobile-tab is-active' : 'mobile-tab');
  const footerCats = ['Breakfast', 'Pasta', 'Seafood', 'Dessert']
    .map((cat) => `<a href="#recipes?category=${encodeURIComponent(cat)}">${esc(catName(cat, lang))}</a>`)
    .join('');

  app.innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#home" class="brand-link">
          ${icons.logo}
          <span class="brand-wordmark">PureCook</span>
        </a>

        <nav class="desktop-nav">
          <a href="#home" class="${navClass('home')}">${esc(t.nav.home)}</a>
          <a href="#recipes" class="${navClass('recipes')}">${esc(t.nav.recipes)}</a>
          <a href="#categories" class="nav-link">${esc(t.nav.categories)}</a>
          <a href="#favorites" class="${navClass('favorites')}">${esc(t.nav.favorites)}</a>
        </nav>

        <div class="lang-switch">
          <button type="button" data-lang="ru" class="lang-btn ${lang === 'ru' ? 'is-active' : ''}">RU</button>
          <button type="button" data-lang="en" class="lang-btn ${lang === 'en' ? 'is-active' : ''}">EN</button>
        </div>
      </div>
    </header>

    <main class="main-content">
      <div class="container page-stack">
        ${bodyHtml}
      </div>
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="#home" class="brand-link">
              ${icons.logo}
              <span class="brand-wordmark">PureCook</span>
            </a>
            <p class="footer-brand-desc">${esc(t.footer.description)}</p>
            <p class="footer-slogan">${esc(t.slogan)}</p>
          </div>

          <div>
            <h4 class="footer-heading">${esc(t.footer.exploreTitle)}</h4>
            <nav class="footer-nav">
              <a href="#home">${esc(t.nav.home)}</a>
              <a href="#recipes">${esc(t.nav.recipes)}</a>
              <a href="#categories">${esc(t.nav.categories)}</a>
              <a href="#favorites">${esc(t.nav.favorites)}</a>
            </nav>
          </div>

          <div>
            <h4 class="footer-heading">${esc(t.footer.categoriesTitle)}</h4>
            <nav class="footer-nav">
              ${footerCats}
            </nav>
          </div>

          <div>
            <h4 class="footer-heading">${esc(t.footer.aboutTitle)}</h4>
            <div class="footer-nav">
              <p class="footer-note">${esc(t.footer.sourceText)}</p>
              <button type="button" id="footer-top-btn" class="footer-link-btn">
                ${icons.arrowUp}
                <span>${esc(t.footer.backToTop)}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${esc(t.footer.copyright)}</span>
          <span>${esc(t.footer.closingNote)}</span>
        </div>
      </div>
    </footer>

    <nav class="mobile-bottom-nav">
      <a href="#home" class="${tabClass('home')}">
        ${icons.home}
        <span>${esc(t.nav.home)}</span>
      </a>
      <a href="#recipes" class="${tabClass('recipes')}">
        ${icons.book}
        <span>${esc(t.nav.recipes)}</span>
      </a>
      <a href="#categories" class="mobile-tab">
        ${icons.grid}
        <span>${esc(t.nav.categories)}</span>
      </a>
      <a href="#favorites" class="${tabClass('favorites')}">
        ${icons.heart(activeNav === 'favorites')}
        <span>${esc(t.nav.favorites)}</span>
      </a>
    </nav>
  `;

  app.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onLangChange(setLang(btn.dataset.lang));
    });
  });

  document.getElementById('footer-top-btn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

export function bindFavButtons(container, recipes, lang, onToggle) {
  const t = getText(lang);

  container.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const recipe = recipes.find((r) => r.id === btn.dataset.favId);
      if (!recipe) {
        return;
      }

      const saved = toggleFavorite(recipe);
      btn.classList.toggle('is-active', saved);
      btn.setAttribute('aria-label', saved ? t.recipe.removeFavorite : t.recipe.addFavorite);
      btn.innerHTML = icons.heart(saved);

      if (onToggle) {
        onToggle();
      }
    });
  });
}
