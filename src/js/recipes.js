// Контроллер каталога рецептов
import {
  fetchCategories,
  fetchPopularRecipes,
  fetchRecipesByCategory,
  MAIN_CATEGORIES,
  searchRecipesByName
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
const params = new URLSearchParams(window.location.search);

let lang = getLanguage();
let query = params.get('q') || '';
let category = params.get('category') || 'all';
let categories = MAIN_CATEGORIES;
let recipes = [];
let loading = true;
let offline = false;

function syncUrl() {
  const url = new URL(window.location.href);

  if (query) {
    url.searchParams.set('q', query);
  } else {
    url.searchParams.delete('q');
  }

  if (category !== 'all') {
    url.searchParams.set('category', category);
  } else {
    url.searchParams.delete('category');
  }

  window.history.replaceState({}, '', url);
}

function render() {
  const t = getTranslations(lang);
  document.title = t.catalog.pageTitle;

  let gridHtml = '';
  if (loading) {
    gridHtml = `
      <div class="recipe-grid">
        ${renderSkeletonCards(6)}
      </div>
    `;
  } else if (recipes.length === 0) {
    gridHtml = `
      <div class="state-box">
        <h2>${escapeHtml(t.catalog.emptyTitle)}</h2>
        <p>${escapeHtml(t.catalog.emptyDesc)}</p>
        <button type="button" id="catalog-reset-btn" class="btn btn-primary">
          ${escapeHtml(t.catalog.resetBtn)}
        </button>
      </div>
    `;
  } else {
    gridHtml = `
      <div id="catalog-grid" class="recipe-grid">
        ${recipes.map((r) => renderRecipeCard(r, lang)).join('')}
      </div>
    `;
  }

  const clearButton = query || category !== 'all'
    ? `
      <button type="button" id="catalog-clear-btn" class="btn btn-outline">
        ${escapeHtml(t.catalog.clearSearch)}
      </button>
    `
    : '';

  const categoryButtons = categories
    .map(
      (cat) => `
        <button
          type="button"
          data-cat="${escapeHtml(cat)}"
          class="filter-tab ${category === cat ? 'is-active' : ''}"
        >
          ${escapeHtml(translateCategory(cat, lang))}
        </button>
      `
    )
    .join('');

  const offlineBanner = offline
    ? `
      <div class="notice-banner">
        <span>${escapeHtml(t.catalog.offlineNotice)}</span>
        <button type="button" id="catalog-retry-btn" class="btn btn-outline">
          ${escapeHtml(t.catalog.retryBtn)}
        </button>
      </div>
    `
    : '';

  const bodyHtml = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t.catalog.title)}</h1>
        <p class="page-subtitle">${escapeHtml(t.catalog.subtitle)}</p>
      </div>
      <p class="tabular-nums" style="font-size: 0.875rem; color: var(--ink-muted);">
        ${escapeHtml(t.catalog.resultsCount)} <strong>${loading ? '...' : recipes.length}</strong>
      </p>
    </div>

    <form id="catalog-search-form" class="search-bar">
      <div class="search-field">
        ${icons.search}
        <input
          id="catalog-search-input"
          type="search"
          class="search-input"
          value="${escapeHtml(query)}"
          placeholder="${escapeHtml(t.catalog.searchPlaceholder)}"
        />
      </div>
      <button type="submit" class="btn btn-primary">
        ${escapeHtml(t.catalog.searchBtn)}
      </button>
      ${clearButton}
    </form>

    <div class="category-filter-bar" role="group">
      <button
        type="button"
        data-cat="all"
        class="filter-tab ${category === 'all' ? 'is-active' : ''}"
      >
        ${escapeHtml(t.catalog.allCategories)}
      </button>
      ${categoryButtons}
    </div>

    ${offlineBanner}
    ${gridHtml}
  `;

  renderShell({
    root: app,
    page: 'recipes',
    lang,
    bodyHtml,
    onLangChange: (next) => {
      lang = next;
      render();
    }
  });

  const reset = () => {
    query = '';
    category = 'all';
    syncUrl();
    loadRecipes();
  };

  document.getElementById('catalog-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    query = (document.getElementById('catalog-search-input')?.value || '').trim();
    category = 'all';
    syncUrl();
    loadRecipes();
  });

  document.getElementById('catalog-clear-btn')?.addEventListener('click', reset);
  document.getElementById('catalog-reset-btn')?.addEventListener('click', reset);
  document.getElementById('catalog-retry-btn')?.addEventListener('click', loadRecipes);

  app.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      category = btn.dataset.cat || 'all';
      query = '';
      syncUrl();
      loadRecipes();
    });
  });

  const grid = document.getElementById('catalog-grid');
  if (grid && !loading) {
    bindFavoriteButtons(grid, recipes, lang);
  }
}

async function loadRecipes() {
  loading = true;
  render();

  const res = query
    ? await searchRecipesByName(query)
    : category !== 'all'
      ? await fetchRecipesByCategory(category)
      : await fetchPopularRecipes();

  recipes = res.recipes;
  offline = res.offline;
  loading = false;
  render();
}

async function init() {
  categories = (await fetchCategories()).categories;
  await loadRecipes();
}

init();
