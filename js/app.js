// Главный файл приложения: маршруты и отрисовка страниц
import {
  CATEGORIES,
  FALLBACK,
  loadByCategory,
  loadCategories,
  loadPopular,
  loadRecipe,
  searchByName
} from './api.js';
import { getFavorites, isFavorite, toggleFavorite } from './favorites.js';
import { catName, getLang, getText } from './i18n.js';
import {
  bindFavButtons,
  cardHtml,
  esc,
  icons,
  mediaHtml,
  renderPage,
  skeletonHtml
} from './ui.js';

const app = document.getElementById('app');

let lang = getLang();
let categories = CATEGORIES;
let recipes = [];
let activeRecipe = null;
let loading = true;
let offline = false;

function getRoute() {
  const raw = window.location.hash.slice(1) || 'home';
  const [page, queryString] = raw.split('?');
  return {
    page: page || 'home',
    params: new URLSearchParams(queryString || '')
  };
}

function goTo(hash) {
  if (window.location.hash === hash) {
    router();
  } else {
    window.location.hash = hash;
  }
}

function changeLang(next) {
  lang = next;
  const { page, params } = getRoute();
  if (page === 'recipes') showCatalog(params);
  else if (page === 'recipe') showRecipe();
  else if (page === 'favorites') showFavorites();
  else showHome();
}

// 1. Главная страница
function showHome() {
  const t = getText(lang);
  const hero = recipes[0] || FALLBACK[0];
  const heroMeta = [catName(hero.category, lang), hero.area].filter(Boolean).join(' · ');
  document.title = t.home.pageTitle;

  const offlineHtml = offline
    ? `
      <div class="notice-banner" style="margin-bottom: 1.25rem;">
        <span>${esc(t.catalog.offlineNotice)}</span>
        <button type="button" id="home-retry" class="btn btn-outline">${esc(t.catalog.retryBtn)}</button>
      </div>
    `
    : '';

  const popularHtml = loading
    ? skeletonHtml(6)
    : recipes.slice(0, 6).map((r) => cardHtml(r, lang)).join('');

  const categoriesHtml = categories
    .slice(0, 8)
    .map(
      (cat) => `
        <a href="#recipes?category=${encodeURIComponent(cat)}" class="category-card">
          <span class="category-card-title">${esc(catName(cat, lang))}</span>
          <span class="link-inline">${esc(t.home.viewAll)} ${icons.arrowRight}</span>
        </a>
      `
    )
    .join('');

  const heroMedia = loading
    ? '<div class="skeleton-block" style="width: 100%; height: 100%; min-height: 260px;"></div>'
    : mediaHtml(hero, lang);

  const html = `
    <form id="home-search" class="search-bar search-bar--centered">
      <div class="search-field">
        ${icons.search}
        <input id="home-input" type="search" class="search-input" placeholder="${esc(t.home.searchPlaceholder)}" />
      </div>
      <button type="submit" class="btn btn-primary">${esc(t.home.searchBtn)}</button>
    </form>

    <section class="hero-card">
      <div class="hero-body">
        <div>
          <p class="hero-kicker">${esc(t.home.heroKicker)}</p>
          <h1 class="hero-title">${esc(loading ? t.home.heroTitle : hero.title)}</h1>
          <p class="hero-desc">${esc(t.home.heroDesc)}</p>
          ${heroMeta ? `<div class="hero-meta">${esc(heroMeta)}</div>` : ''}
        </div>
        <div class="hero-actions">
          <a href="#recipe?id=${encodeURIComponent(hero.id)}" class="btn btn-primary">
            ${esc(t.home.heroCta)} ${icons.arrowRight}
          </a>
          <a href="#recipes" class="btn btn-outline">${esc(t.home.heroAllCta)}</a>
        </div>
      </div>
      <div class="hero-media">${heroMedia}</div>
    </section>

    <section>
      <div class="section-header">
        <div>
          <h2 class="section-title">${esc(t.home.popularTitle)}</h2>
          <p class="section-subtitle">${esc(t.home.popularSubtitle)}</p>
        </div>
        <a href="#recipes" class="link-inline">${esc(t.home.viewAll)} ${icons.arrowRight}</a>
      </div>
      ${offlineHtml}
      <div id="popular-grid" class="recipe-grid">${popularHtml}</div>
    </section>

    <section id="home-categories">
      <div class="section-header">
        <div>
          <h2 class="section-title">${esc(t.home.categoriesTitle)}</h2>
          <p class="section-subtitle">${esc(t.home.categoriesSubtitle)}</p>
        </div>
      </div>
      <div class="categories-grid">${categoriesHtml}</div>
    </section>
  `;

  renderPage(app, 'home', lang, html, changeLang);

  document.getElementById('home-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('home-input').value.trim();
    goTo(q ? `#recipes?q=${encodeURIComponent(q)}` : '#recipes');
  });

  document.getElementById('home-retry')?.addEventListener('click', openHome);

  const grid = document.getElementById('popular-grid');
  if (grid && !loading) {
    bindFavButtons(grid, recipes, lang);
  }
}

// 2. Страница каталога
function showCatalog(params) {
  const t = getText(lang);
  const query = params.get('q') || '';
  const category = params.get('category') || 'all';
  document.title = t.catalog.pageTitle;

  let gridHtml = '';
  if (loading) {
    gridHtml = `<div class="recipe-grid">${skeletonHtml(6)}</div>`;
  } else if (recipes.length === 0) {
    gridHtml = `
      <div class="state-box">
        <h2>${esc(t.catalog.emptyTitle)}</h2>
        <p>${esc(t.catalog.emptyDesc)}</p>
        <button type="button" id="reset-btn" class="btn btn-primary">${esc(t.catalog.resetBtn)}</button>
      </div>
    `;
  } else {
    gridHtml = `<div id="catalog-grid" class="recipe-grid">${recipes.map((r) => cardHtml(r, lang)).join('')}</div>`;
  }

  const catButtons = categories
    .map(
      (cat) => `
        <button type="button" data-cat="${esc(cat)}" class="filter-tab ${category === cat ? 'is-active' : ''}">
          ${esc(catName(cat, lang))}
        </button>
      `
    )
    .join('');

  const html = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${esc(t.catalog.title)}</h1>
        <p class="page-subtitle">${esc(t.catalog.subtitle)}</p>
      </div>
      <p class="tabular-nums" style="font-size: 0.875rem; color: var(--ink-muted);">
        ${esc(t.catalog.resultsCount)} <strong>${loading ? '...' : recipes.length}</strong>
      </p>
    </div>

    <form id="cat-search" class="search-bar">
      <div class="search-field">
        ${icons.search}
        <input id="cat-input" type="search" class="search-input" value="${esc(query)}" placeholder="${esc(t.catalog.searchPlaceholder)}" />
      </div>
      <button type="submit" class="btn btn-primary">${esc(t.catalog.searchBtn)}</button>
      ${query || category !== 'all' ? `<button type="button" id="clear-btn" class="btn btn-outline">${esc(t.catalog.clearSearch)}</button>` : ''}
    </form>

    <div class="category-filter-bar">
      <button type="button" data-cat="all" class="filter-tab ${category === 'all' ? 'is-active' : ''}">
        ${esc(t.catalog.allCategories)}
      </button>
      ${catButtons}
    </div>

    ${offline ? `<div class="notice-banner"><span>${esc(t.catalog.offlineNotice)}</span><button type="button" id="retry-btn" class="btn btn-outline">${esc(t.catalog.retryBtn)}</button></div>` : ''}
    ${gridHtml}
  `;

  renderPage(app, 'recipes', lang, html, changeLang);

  document.getElementById('cat-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('cat-input').value.trim();
    goTo(q ? `#recipes?q=${encodeURIComponent(q)}` : '#recipes');
  });

  document.getElementById('clear-btn')?.addEventListener('click', () => goTo('#recipes'));
  document.getElementById('reset-btn')?.addEventListener('click', () => goTo('#recipes'));
  document.getElementById('retry-btn')?.addEventListener('click', () => openCatalog(params));

  app.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      goTo(cat === 'all' ? '#recipes' : `#recipes?category=${encodeURIComponent(cat)}`);
    });
  });

  const grid = document.getElementById('catalog-grid');
  if (grid && !loading) {
    bindFavButtons(grid, recipes, lang);
  }
}

// 3. Страница рецепта
function showRecipe() {
  const t = getText(lang);
  document.title = activeRecipe ? `${activeRecipe.title} — PureCook` : t.recipe.pageTitle;

  let content = `<div class="state-box"><p>${esc(t.recipe.loading)}</p></div>`;

  if (!loading && !activeRecipe) {
    content = `
      <div class="state-box">
        <h1>${esc(t.recipe.notFoundTitle)}</h1>
        <p>${esc(t.recipe.notFoundDesc)}</p>
        <a href="#recipes" class="btn btn-primary">${esc(t.recipe.backToCatalog)}</a>
      </div>
    `;
  } else if (!loading && activeRecipe) {
    const saved = isFavorite(activeRecipe.id);
    const meta = [catName(activeRecipe.category, lang), activeRecipe.area].filter(Boolean).join(' · ');
    const steps = activeRecipe.instructions.split(/\r?\n+/).map((s) => s.trim()).filter(Boolean);

    const ingredientsHtml = activeRecipe.ingredients.length
      ? `<ul class="ingredients-list">${activeRecipe.ingredients.map((i) => `<li><span>${esc(i.name)}</span><span class="ingredient-measure">${esc(i.measure)}</span></li>`).join('')}</ul>`
      : `<p style="margin-top: 1rem; color: var(--ink-muted);">${esc(t.recipe.noIngredients)}</p>`;

    const stepsHtml = steps.length
      ? `<div class="instructions-steps">${steps.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`
      : `<p style="margin-top: 1rem; color: var(--ink-muted);">${esc(t.recipe.noInstructions)}</p>`;

    content = `
      <section class="detail-hero">
        <div class="detail-hero-body">
          <div>
            ${meta ? `<div class="detail-meta">${esc(meta)}</div>` : ''}
            <h1 class="detail-title">${esc(activeRecipe.title)}</h1>
          </div>
          <div>
            <button type="button" id="detail-fav" class="btn ${saved ? 'btn-favorite-active' : 'btn-outline'}">
              ${icons.heart(saved)}
              <span>${esc(saved ? t.recipe.removeFavorite : t.recipe.addFavorite)}</span>
            </button>
          </div>
        </div>
        <div class="detail-hero-media">${mediaHtml(activeRecipe, lang)}</div>
      </section>

      <section class="detail-columns">
        <div class="surface-card">
          <h2>${esc(t.recipe.ingredientsTitle)}</h2>
          ${ingredientsHtml}
        </div>
        <div class="surface-card">
          <h2>${esc(t.recipe.instructionsTitle)}</h2>
          ${stepsHtml}
        </div>
      </section>
    `;
  }

  const html = `
    <a href="#recipes" class="back-link">${icons.arrowLeft}<span>${esc(t.recipe.backToCatalog)}</span></a>
    ${content}
  `;

  renderPage(app, 'recipes', lang, html, changeLang);

  document.getElementById('detail-fav')?.addEventListener('click', () => {
    if (!activeRecipe) return;
    toggleFavorite(activeRecipe);
    showRecipe();
  });
}

// 4. Страница избранного
function showFavorites() {
  const t = getText(lang);
  const favs = getFavorites();
  document.title = t.favorites.pageTitle;

  const listHtml = favs.length === 0
    ? `
      <div class="state-box">
        <h2>${esc(t.favorites.emptyTitle)}</h2>
        <p>${esc(t.favorites.emptyDesc)}</p>
        <a href="#recipes" class="btn btn-primary">${esc(t.favorites.browseBtn)}</a>
      </div>
    `
    : `<div id="fav-grid" class="recipe-grid">${favs.map((r) => cardHtml(r, lang)).join('')}</div>`;

  const html = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${esc(t.favorites.title)}</h1>
        <p class="page-subtitle">${esc(t.favorites.subtitle)}</p>
      </div>
      <p class="tabular-nums" style="font-size: 0.875rem; color: var(--ink-muted);">
        ${esc(t.favorites.countLabel)} <strong>${favs.length}</strong>
      </p>
    </div>
    ${listHtml}
  `;

  renderPage(app, 'favorites', lang, html, changeLang);

  const grid = document.getElementById('fav-grid');
  if (grid) {
    bindFavButtons(grid, favs, lang, showFavorites);
  }
}

// Загрузка данных с API
async function openHome(scrollToCats = false) {
  loading = true;
  showHome();

  const [pop, cats] = await Promise.all([loadPopular(), loadCategories()]);
  recipes = pop.recipes;
  offline = pop.offline;
  categories = cats;
  loading = false;
  showHome();

  if (scrollToCats) {
    document.getElementById('home-categories')?.scrollIntoView({ behavior: 'smooth' });
  }
}

async function openCatalog(params) {
  const q = params.get('q') || '';
  const cat = params.get('category') || 'all';

  loading = true;
  showCatalog(params);

  const [cats, res] = await Promise.all([
    loadCategories(),
    q ? searchByName(q) : cat !== 'all' ? loadByCategory(cat) : loadPopular()
  ]);

  categories = cats;
  recipes = res.recipes;
  offline = res.offline;
  loading = false;
  showCatalog(params);
}

async function openRecipe(id) {
  activeRecipe = null;
  loading = true;
  showRecipe();

  if (id) {
    activeRecipe = await loadRecipe(id);
  }

  loading = false;
  showRecipe();
}

function router() {
  const { page, params } = getRoute();

  if (page === 'recipes') {
    window.scrollTo(0, 0);
    openCatalog(params);
  } else if (page === 'recipe') {
    window.scrollTo(0, 0);
    openRecipe(params.get('id') || '');
  } else if (page === 'favorites') {
    window.scrollTo(0, 0);
    showFavorites();
  } else {
    openHome(page === 'categories');
  }
}

window.addEventListener('hashchange', router);
router();
