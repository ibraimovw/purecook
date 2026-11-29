// Локализация интерфейса (RU/EN) и сохранение языка
const LANG_KEY = 'purecook_lang';

export const TRANSLATIONS = {
  ru: {
    slogan: 'Someone cooked here.',
    nav: {
      home: 'Главная',
      recipes: 'Рецепты',
      categories: 'Категории',
      favorites: 'Избранное'
    },
    home: {
      pageTitle: 'PureCook — Современный каталог рецептов',
      heroKicker: 'Выбор редакции',
      heroTitle: 'Домашняя паста с томатами черри и базиликом',
      heroDesc: 'Простые проверенные блюда на каждый день: ищите рецепты по названию, выбирайте категории и сохраняйте любимое.',
      heroCta: 'Открыть рецепт',
      heroAllCta: 'Все рецепты',
      searchPlaceholder: 'Найти рецепт по названию...',
      searchBtn: 'Найти',
      popularTitle: 'Популярные рецепты',
      popularSubtitle: 'Подборка блюд из каталога PureCook',
      viewAll: 'Весь каталог',
      categoriesTitle: 'Категории блюд',
      categoriesSubtitle: 'Выберите направление для быстрого поиска'
    },
    catalog: {
      pageTitle: 'Каталог рецептов — PureCook',
      title: 'Каталог рецептов',
      subtitle: 'Ищите блюда по названию или выбирайте категорию.',
      searchPlaceholder: 'Введите название блюда (например, Pasta, Soup, Cake)...',
      searchBtn: 'Найти',
      clearSearch: 'Сбросить',
      allCategories: 'Все категории',
      emptyTitle: 'Ничего не найдено',
      emptyDesc: 'Попробуйте изменить запрос или сбросить фильтр категории.',
      resetBtn: 'Вернуться ко всем рецептам',
      resultsCount: 'Найдено рецептов:',
      offlineNotice: 'Не удалось подключиться к серверу рецептов. Показаны локальные блюда.',
      retryBtn: 'Повторить'
    },
    recipe: {
      pageTitle: 'Рецепт — PureCook',
      backToCatalog: 'Назад в каталог',
      addFavorite: 'В избранное',
      removeFavorite: 'В избранном',
      ingredientsTitle: 'Ингредиенты',
      instructionsTitle: 'Приготовление',
      loading: 'Загружаем рецепт...',
      notFoundTitle: 'Рецепт не найден',
      notFoundDesc: 'Возможно, ссылка устарела или отсутствует подключение к сети.',
      noPhoto: 'Фотография недоступна',
      noIngredients: 'Список ингредиентов не указан.',
      noInstructions: 'Инструкция приготовления отсутствует.'
    },
    favorites: {
      pageTitle: 'Избранное — PureCook',
      title: 'Избранные рецепты',
      subtitle: 'Сохранённые блюда остаются доступны после перезагрузки страницы.',
      emptyTitle: 'Пока нет избранных рецептов',
      emptyDesc: 'Откройте каталог и нажмите на сердечко у любого понравившегося блюда.',
      browseBtn: 'Перейти в каталог',
      countLabel: 'Сохранено блюд:'
    },
    categories: {
      Breakfast: 'Завтраки',
      Starter: 'Закуски',
      Chicken: 'Обеды из птицы',
      Beef: 'Мясные блюда',
      Pasta: 'Паста',
      Seafood: 'Морепродукты',
      Vegetarian: 'Вегетарианское',
      Dessert: 'Десерты',
      Side: 'Гарниры',
      Pork: 'Свинина',
      Lamb: 'Баранина',
      Vegan: 'Веганское',
      Goat: 'Козлятина',
      Miscellaneous: 'Разное'
    }
  },
  en: {
    slogan: 'Someone cooked here.',
    nav: {
      home: 'Home',
      recipes: 'Recipes',
      categories: 'Categories',
      favorites: 'Favorites'
    },
    home: {
      pageTitle: 'PureCook — Modern Recipe Catalog',
      heroKicker: 'Featured Recipe',
      heroTitle: 'Handmade Tagliatelle with Cherry Tomatoes & Basil',
      heroDesc: 'Simple everyday cooking: search recipes by name, browse categories, and save your favorite dishes.',
      heroCta: 'Open Recipe',
      heroAllCta: 'Browse Catalog',
      searchPlaceholder: 'Search recipes by name...',
      searchBtn: 'Search',
      popularTitle: 'Popular Recipes',
      popularSubtitle: 'Curated dishes from the PureCook catalog',
      viewAll: 'View all',
      categoriesTitle: 'Categories',
      categoriesSubtitle: 'Pick a category to explore matching dishes'
    },
    catalog: {
      pageTitle: 'Recipe Catalog — PureCook',
      title: 'Recipe Catalog',
      subtitle: 'Search dishes by name or filter by category.',
      searchPlaceholder: 'Enter dish name (e.g. Pasta, Soup, Cake)...',
      searchBtn: 'Search',
      clearSearch: 'Clear',
      allCategories: 'All categories',
      emptyTitle: 'No recipes found',
      emptyDesc: 'Try a different search term or reset the category filter.',
      resetBtn: 'Show all recipes',
      resultsCount: 'Recipes found:',
      offlineNotice: 'Could not reach the recipe server. Showing local starter dishes.',
      retryBtn: 'Retry'
    },
    recipe: {
      pageTitle: 'Recipe — PureCook',
      backToCatalog: 'Back to catalog',
      addFavorite: 'Save to favorites',
      removeFavorite: 'Saved',
      ingredientsTitle: 'Ingredients',
      instructionsTitle: 'Instructions',
      loading: 'Loading recipe...',
      notFoundTitle: 'Recipe not found',
      notFoundDesc: 'The link may be invalid or the recipe server is unavailable.',
      noPhoto: 'Photo unavailable',
      noIngredients: 'Ingredients list is not provided.',
      noInstructions: 'Cooking instructions are not provided.'
    },
    favorites: {
      pageTitle: 'Favorites — PureCook',
      title: 'Favorite Recipes',
      subtitle: 'Your saved recipes stay stored in this browser.',
      emptyTitle: 'No favorite recipes yet',
      emptyDesc: 'Browse the catalog and tap the heart icon on any dish you want to save.',
      browseBtn: 'Browse catalog',
      countLabel: 'Saved recipes:'
    },
    categories: {
      Breakfast: 'Breakfast',
      Starter: 'Starters',
      Chicken: 'Chicken & Lunch',
      Beef: 'Beef & Dinner',
      Pasta: 'Pasta',
      Seafood: 'Seafood',
      Vegetarian: 'Vegetarian',
      Dessert: 'Desserts',
      Side: 'Sides',
      Pork: 'Pork',
      Lamb: 'Lamb',
      Vegan: 'Vegan',
      Goat: 'Goat',
      Miscellaneous: 'Miscellaneous'
    }
  }
};

export function getLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === 'ru' || saved === 'en') {
    return saved;
  }

  const browserLang = (navigator.language || '').toLowerCase();
  const detected = browserLang.startsWith('ru') ? 'ru' : 'en';
  localStorage.setItem(LANG_KEY, detected);
  return detected;
}

export function setLanguage(lang) {
  const next = lang === 'ru' ? 'ru' : 'en';
  localStorage.setItem(LANG_KEY, next);
  document.documentElement.lang = next;
  return next;
}

export function getTranslations(lang) {
  return TRANSLATIONS[lang === 'ru' ? 'ru' : 'en'];
}

export function translateCategory(name, lang) {
  return getTranslations(lang).categories[name] || name || '';
}
