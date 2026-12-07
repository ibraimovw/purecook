// Работа с избранными рецептами через localStorage
const FAV_KEY = 'purecook_favorites';

export function getFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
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
  const index = list.findIndex((item) => item.id === id);

  if (index >= 0) {
    list.splice(index, 1);
  } else {
    list.unshift({
      id,
      title: recipe.title,
      category: recipe.category,
      area: recipe.area,
      image: recipe.image
    });
  }

  localStorage.setItem(FAV_KEY, JSON.stringify(list));
  return index < 0;
}
