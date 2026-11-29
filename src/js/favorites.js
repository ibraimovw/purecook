// Хранение избранных рецептов в localStorage
const FAVORITES_KEY = 'purecook_favorites';

export function getFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function isFavorite(id) {
  return getFavorites().some((item) => item.id === String(id));
}

export function toggleFavorite(recipe) {
  const list = getFavorites();
  const id = String(recipe.id);
  const idx = list.findIndex((item) => item.id === id);

  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.unshift({
      id,
      title: recipe.title || 'Recipe',
      category: recipe.category || '',
      area: recipe.area || '',
      image: recipe.image || ''
    });
  }

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  return idx < 0;
}
