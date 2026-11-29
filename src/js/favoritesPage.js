// Контроллер страницы избранного
import { getFavorites } from './favorites.js';
import { getLanguage, getTranslations } from './language.js';
import {
  bindFavoriteButtons,
  escapeHtml,
  renderRecipeCard,
  renderShell
} from './ui.js';

const app = document.getElementById('app');
let lang = getLanguage();

function render() {
  const t = getTranslations(lang);
  const favorites = getFavorites();
  document.title = t.favorites.pageTitle;

  const listHtml = favorites.length === 0
    ? `
      <div class="state-box">
        <h2>${escapeHtml(t.favorites.emptyTitle)}</h2>
        <p>${escapeHtml(t.favorites.emptyDesc)}</p>
        <a href="recipes.html" class="btn btn-primary">
          ${escapeHtml(t.favorites.browseBtn)}
        </a>
      </div>
    `
    : `
      <div id="favorites-grid" class="recipe-grid">
        ${favorites.map((r) => renderRecipeCard(r, lang)).join('')}
      </div>
    `;

  const bodyHtml = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${escapeHtml(t.favorites.title)}</h1>
        <p class="page-subtitle">${escapeHtml(t.favorites.subtitle)}</p>
      </div>
      <p class="tabular-nums" style="font-size: 0.875rem; color: var(--ink-muted);">
        ${escapeHtml(t.favorites.countLabel)} <strong>${favorites.length}</strong>
      </p>
    </div>
    ${listHtml}
  `;

  renderShell({
    root: app,
    page: 'favorites',
    lang,
    bodyHtml,
    onLangChange: (next) => {
      lang = next;
      render();
    }
  });

  const grid = document.getElementById('favorites-grid');
  if (grid) {
    bindFavoriteButtons(grid, favorites, lang, render);
  }
}

render();
