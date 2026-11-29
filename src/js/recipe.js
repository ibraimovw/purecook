// Контроллер страницы рецепта
import { fetchRecipeById } from './api.js';
import { isFavorite, toggleFavorite } from './favorites.js';
import { getLanguage, getTranslations, translateCategory } from './language.js';
import { escapeHtml, icons, renderRecipeMedia, renderShell } from './ui.js';

const app = document.getElementById('app');
const recipeId = new URLSearchParams(window.location.search).get('id') || '';

let lang = getLanguage();
let recipe = null;
let loading = true;

function render() {
  const t = getTranslations(lang);
  document.title = recipe ? `${recipe.title} — PureCook` : t.recipe.pageTitle;

  let contentHtml = `
    <div class="state-box">
      <p>${escapeHtml(t.recipe.loading)}</p>
    </div>
  `;

  if (!loading && !recipe) {
    contentHtml = `
      <div class="state-box">
        <h1>${escapeHtml(t.recipe.notFoundTitle)}</h1>
        <p>${escapeHtml(t.recipe.notFoundDesc)}</p>
        <a href="recipes.html" class="btn btn-primary">
          ${escapeHtml(t.recipe.backToCatalog)}
        </a>
      </div>
    `;
  } else if (!loading && recipe) {
    const saved = isFavorite(recipe.id);
    const meta = [translateCategory(recipe.category, lang), recipe.area].filter(Boolean);
    const steps = (recipe.instructions || '')
      .split(/\r?\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const ingredientsHtml = recipe.ingredients.length
      ? `
        <ul class="ingredients-list">
          ${recipe.ingredients
            .map(
              (item) => `
                <li>
                  <span>${escapeHtml(item.name)}</span>
                  <span class="ingredient-measure">${escapeHtml(item.measure)}</span>
                </li>
              `
            )
            .join('')}
        </ul>
      `
      : `
        <p style="margin-top: 1rem; color: var(--ink-muted);">
          ${escapeHtml(t.recipe.noIngredients)}
        </p>
      `;

    const instructionsHtml = steps.length
      ? `
        <div class="instructions-steps">
          ${steps.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
        </div>
      `
      : `
        <p style="margin-top: 1rem; color: var(--ink-muted);">
          ${escapeHtml(t.recipe.noInstructions)}
        </p>
      `;

    contentHtml = `
      <section class="detail-hero">
        <div class="detail-hero-body">
          <div>
            ${
              meta.length
                ? `<div class="detail-meta">${meta.map(escapeHtml).join(' · ')}</div>`
                : ''
            }
            <h1 class="detail-title">${escapeHtml(recipe.title)}</h1>
          </div>

          <div>
            <button
              type="button"
              id="detail-fav-btn"
              class="btn ${saved ? 'btn-favorite-active' : 'btn-outline'}"
              aria-pressed="${saved}"
            >
              ${icons.heart(saved)}
              <span>${escapeHtml(saved ? t.recipe.removeFavorite : t.recipe.addFavorite)}</span>
            </button>
          </div>
        </div>

        <div class="detail-hero-media">
          ${renderRecipeMedia(recipe, lang)}
        </div>
      </section>

      <section class="detail-columns">
        <div class="surface-card">
          <h2>${escapeHtml(t.recipe.ingredientsTitle)}</h2>
          ${ingredientsHtml}
        </div>

        <div class="surface-card">
          <h2>${escapeHtml(t.recipe.instructionsTitle)}</h2>
          ${instructionsHtml}
        </div>
      </section>
    `;
  }

  const bodyHtml = `
    <a href="recipes.html" class="back-link">
      ${icons.arrowLeft}
      <span>${escapeHtml(t.recipe.backToCatalog)}</span>
    </a>
    ${contentHtml}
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

  document.getElementById('detail-fav-btn')?.addEventListener('click', () => {
    if (!recipe) {
      return;
    }
    toggleFavorite(recipe);
    render();
  });
}

async function init() {
  if (!recipeId) {
    loading = false;
    render();
    return;
  }

  render();
  recipe = (await fetchRecipeById(recipeId)).recipe;
  loading = false;
  render();
}

init();
