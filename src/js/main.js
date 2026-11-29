// Контроллер главной страницы
import {
  FALLBACK_RECIPES,
  fetchCategories,
  fetchPopularRecipes,
  MAIN_CATEGORIES
} from './api.js';
import { getLanguage, getTranslations, translateCategory } from './language.js';
import {
  bindFavoriteButtons,
  escapeHtml,
  icons,
  renderRecipeCard,
  renderShell,
  renderSkeletonCards
} from './ui.js';

const app = document.getElementById('app');

let lang = getLanguage();
let recipes = [];
let categories = MAIN_CATEGORIES;
let loading = true;
let offline = false;

function render() {
  const t = getTranslations(lang);
  const hero = FALLBACK_RECIPES[0];
  document.title = t.home.pageTitle;

  const offlineBanner = offline
    ? `
      <div class="notice-banner" style="margin-bottom: 1.25rem;">
        <span>${escapeHtml(t.catalog.offlineNotice)}</span>
        <button type="button" id="home-retry-btn" class="btn btn-outline">
          ${escapeHtml(t.catalog.retryBtn)}
        </button>
      </div>
    `
    : '';

  const popularContent = loading
    ? renderSkeletonCards(6)
    : recipes
        .slice(0, 6)
        .map((r) => renderRecipeCard(r, lang))
        .join('');

  const categoryCards = categories
    .slice(0, 8)
    .map(
      (cat) => `
        <a href="recipes.html?category=${encodeURIComponent(cat)}" class="category-card">
          <span class="category-card-title">
            ${escapeHtml(translateCategory(cat, lang))}
          </span>
          <span class="link-inline">
            <span>${escapeHtml(t.home.viewAll)}</span>
            ${icons.arrowRight}
          </span>
        </a>
      `
    )
    .join('');

  const bodyHtml = `
    <form id="home-search-form" class="search-bar search-bar--centered">
      <div class="search-field">
        ${icons.search}
        <input
          id="home-search-input"
          type="search"
          class="search-input"
          placeholder="${escapeHtml(t.home.searchPlaceholder)}"
        />
      </div>
      <button type="submit" class="btn btn-primary">
        ${escapeHtml(t.home.searchBtn)}
      </button>
    </form>

    <section class="hero-card">
      <div class="hero-body">
        <div>
          <p class="hero-kicker">${escapeHtml(t.home.heroKicker)}</p>
          <h1 class="hero-title">${escapeHtml(t.home.heroTitle)}</h1>
          <p class="hero-desc">${escapeHtml(t.home.heroDesc)}</p>
          <div class="hero-meta">
            ${escapeHtml(translateCategory(hero.category, lang))} · ${escapeHtml(hero.area)}
          </div>
        </div>

        <div class="hero-actions">
          <a href="recipe.html?id=${encodeURIComponent(hero.id)}" class="btn btn-primary">
            <span>${escapeHtml(t.home.heroCta)}</span>
            ${icons.arrowRight}
          </a>
          <a href="recipes.html" class="btn btn-outline">
            ${escapeHtml(t.home.heroAllCta)}
          </a>
        </div>
      </div>

      <div class="hero-media">
        <img
          src="${escapeHtml(hero.image)}"
          alt="${escapeHtml(hero.title)}"
          referrerpolicy="no-referrer"
        />
      </div>
    </section>

    <section>
      <div class="section-header">
        <div>
          <h2 class="section-title">${escapeHtml(t.home.popularTitle)}</h2>
          <p class="section-subtitle">${escapeHtml(t.home.popularSubtitle)}</p>
        </div>
        <a href="recipes.html" class="link-inline">
          <span>${escapeHtml(t.home.viewAll)}</span>
          ${icons.arrowRight}
        </a>
      </div>

      ${offlineBanner}

      <div id="popular-grid" class="recipe-grid">
        ${popularContent}
      </div>
    </section>

    <section id="categories">
      <div class="section-header">
        <div>
          <h2 class="section-title">${escapeHtml(t.home.categoriesTitle)}</h2>
          <p class="section-subtitle">${escapeHtml(t.home.categoriesSubtitle)}</p>
        </div>
      </div>

      <div class="categories-grid">
        ${categoryCards}
      </div>
    </section>
  `;

  renderShell({
    root: app,
    page: 'home',
    lang,
    bodyHtml,
    onLangChange: (next) => {
      lang = next;
      render();
    }
  });

  document.getElementById('home-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = (document.getElementById('home-search-input')?.value || '').trim();
    window.location.href = q
      ? `recipes.html?q=${encodeURIComponent(q)}`
      : 'recipes.html';
  });

  document.getElementById('home-retry-btn')?.addEventListener('click', load);

  const grid = document.getElementById('popular-grid');
  if (grid && !loading) {
    bindFavoriteButtons(grid, recipes, lang);
  }
}

async function load() {
  loading = true;
  render();

  const [recRes, catRes] = await Promise.all([
    fetchPopularRecipes(),
    fetchCategories()
  ]);

  recipes = recRes.recipes;
  offline = recRes.offline;
  categories = catRes.categories;
  loading = false;
  render();
}

load();
