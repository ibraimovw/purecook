// Клиент TheMealDB API с локальными рецептами на случай отсутствия сети
const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export const MAIN_CATEGORIES = [
  'Breakfast',
  'Chicken',
  'Beef',
  'Pasta',
  'Seafood',
  'Vegetarian',
  'Dessert',
  'Side'
];

export const FALLBACK_RECIPES = [
  {
    id: 'local-tagliatelle',
    title: 'Tagliatelle with Roasted Cherry Tomatoes & Basil',
    category: 'Pasta',
    area: 'Italian',
    image: '/src/assets/images/hero_pasta_1795977953064.jpg',
    ingredients: [
      { name: 'Fresh tagliatelle pasta', measure: '300 g' },
      { name: 'Cherry tomatoes', measure: '250 g' },
      { name: 'Fresh basil leaves', measure: '1 bunch' },
      { name: 'Olive oil', measure: '3 tbsp' },
      { name: 'Garlic cloves', measure: '2' },
      { name: 'Parmesan cheese', measure: '50 g' }
    ],
    instructions:
      'Roast cherry tomatoes with olive oil, garlic, and salt at 200°C for 18 minutes.\n\nBoil tagliatelle until al dente, saving half a cup of pasta water.\n\nToss pasta with roasted tomatoes, pasta water, fresh basil, and parmesan.'
  },
  {
    id: 'local-syrniki',
    title: 'Golden Cottage Cheese Pancakes (Syrniki)',
    category: 'Breakfast',
    area: 'Eastern European',
    image: '/src/assets/images/dish_breakfast_1795977952617.jpg',
    ingredients: [
      { name: 'Cottage cheese', measure: '400 g' },
      { name: 'Egg yolk', measure: '1' },
      { name: 'Sugar', measure: '2 tbsp' },
      { name: 'Flour', measure: '3 tbsp' },
      { name: 'Butter', measure: '20 g' }
    ],
    instructions:
      'Mix cottage cheese, egg yolk, sugar, and 2 tbsp flour.\n\nShape into patties, dust with flour, and fry in butter for 3-4 minutes per side.'
  },
  {
    id: 'local-salmon',
    title: 'Herb-Crusted Roasted Salmon & Baby Potatoes',
    category: 'Seafood',
    area: 'European',
    image: '/src/assets/images/dish_dinner_1795977953831.jpg',
    ingredients: [
      { name: 'Salmon fillets', measure: '2 pieces' },
      { name: 'Baby potatoes', measure: '400 g' },
      { name: 'Fresh dill & parsley', measure: '3 tbsp' },
      { name: 'Lemon', measure: '1' },
      { name: 'Olive oil', measure: '2 tbsp' }
    ],
    instructions:
      'Roast halved baby potatoes at 200°C for 20 minutes.\n\nTop salmon with chopped herbs and roast with potatoes for 12-14 minutes.'
  },
  {
    id: 'local-medovik',
    title: 'Classic Honey Layer Cake (Medovik)',
    category: 'Dessert',
    area: 'Eastern European',
    image: '/src/assets/images/dish_dessert_1795977954597.jpg',
    ingredients: [
      { name: 'Honey', measure: '100 g' },
      { name: 'Butter', measure: '100 g' },
      { name: 'Eggs', measure: '2' },
      { name: 'Sugar', measure: '150 g' },
      { name: 'Flour', measure: '400 g' },
      { name: 'Sour cream', measure: '500 g' }
    ],
    instructions:
      'Melt honey, butter, and sugar, then mix in eggs and flour.\n\nBake thin layers at 180°C for 4-5 minutes, frost with sour cream, and chill.'
  }
];

function normalizeMeal(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i += 1) {
    const name = (meal[`strIngredient${i}`] || '').trim();
    if (name) {
      ingredients.push({
        name,
        measure: (meal[`strMeasure${i}`] || '').trim()
      });
    }
  }

  return {
    id: String(meal.idMeal),
    title: meal.strMeal || 'Untitled Recipe',
    category: meal.strCategory || '',
    area: meal.strArea || '',
    image: meal.strMealThumb || '',
    ingredients,
    instructions: (meal.strInstructions || '').trim()
  };
}

async function getJson(endpoint) {
  const res = await fetch(`${API_BASE}/${endpoint}`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

export async function fetchCategories() {
  try {
    const data = await getJson('categories.php');
    const list = (data.categories || [])
      .map((c) => c.strCategory)
      .filter(Boolean);

    if (list.length) {
      return { categories: list, offline: false };
    }
  } catch {
    // При ошибке сети используем резервный список
  }

  return { categories: MAIN_CATEGORIES, offline: true };
}

export async function fetchPopularRecipes() {
  try {
    const data = await getJson('search.php?s=');
    const meals = (data.meals || []).map(normalizeMeal);
    if (meals.length) {
      return { recipes: meals, offline: false };
    }
  } catch {
    // При ошибке сети используем локальные рецепты
  }

  return { recipes: FALLBACK_RECIPES, offline: true };
}

export async function searchRecipesByName(query) {
  const q = (query || '').trim();
  if (!q) {
    return fetchPopularRecipes();
  }

  try {
    const data = await getJson(`search.php?s=${encodeURIComponent(q)}`);
    return {
      recipes: (data.meals || []).map(normalizeMeal),
      offline: false
    };
  } catch {
    const lower = q.toLowerCase();
    return {
      recipes: FALLBACK_RECIPES.filter((r) => r.title.toLowerCase().includes(lower)),
      offline: true
    };
  }
}

export async function fetchRecipesByCategory(category) {
  if (!category || category === 'all') {
    return fetchPopularRecipes();
  }

  try {
    const data = await getJson(`filter.php?c=${encodeURIComponent(category)}`);
    const recipes = (data.meals || []).map((m) => ({
      id: String(m.idMeal),
      title: m.strMeal || 'Untitled Recipe',
      category,
      area: '',
      image: m.strMealThumb || '',
      ingredients: [],
      instructions: ''
    }));
    return { recipes, offline: false };
  } catch {
    return {
      recipes: FALLBACK_RECIPES.filter((r) => r.category === category),
      offline: true
    };
  }
}

export async function fetchRecipeById(id) {
  const local = FALLBACK_RECIPES.find((r) => r.id === id);
  if (local) {
    return { recipe: local, offline: false };
  }

  try {
    const data = await getJson(`lookup.php?i=${encodeURIComponent(id)}`);
    const meal = data.meals?.[0];
    return {
      recipe: meal ? normalizeMeal(meal) : null,
      offline: false
    };
  } catch {
    return { recipe: null, offline: true };
  }
}
