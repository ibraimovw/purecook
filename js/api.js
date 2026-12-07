// Запросы к открытому API TheMealDB
const API = 'https://www.themealdb.com/api/json/v1/1/';

export const CATEGORIES = [
  'Breakfast',
  'Chicken',
  'Beef',
  'Pasta',
  'Seafood',
  'Vegetarian',
  'Dessert',
  'Side'
];

// Простые запасные рецепты, если нет интернета
export const FALLBACK = [
  {
    id: 'local-tagliatelle',
    title: 'Tagliatelle with Roasted Cherry Tomatoes & Basil',
    category: 'Pasta',
    area: 'Italian',
    image: '',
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
    image: '',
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
    image: '',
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
    image: '',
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

// Приводим ответ API к удобному виду
function parseMeal(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const name = (meal['strIngredient' + i] || '').trim();
    const measure = (meal['strMeasure' + i] || '').trim();
    if (name) {
      ingredients.push({ name, measure });
    }
  }

  return {
    id: String(meal.idMeal),
    title: meal.strMeal || 'Recipe',
    category: meal.strCategory || '',
    area: meal.strArea || '',
    image: meal.strMealThumb || '',
    ingredients,
    instructions: (meal.strInstructions || '').trim()
  };
}

export async function loadCategories() {
  try {
    const res = await fetch(API + 'categories.php');
    const data = await res.json();
    const list = (data.categories || []).map((c) => c.strCategory).filter(Boolean);
    return list.length ? list : CATEGORIES;
  } catch {
    return CATEGORIES;
  }
}

export async function loadPopular() {
  try {
    const res = await fetch(API + 'search.php?s=');
    const data = await res.json();
    const list = (data.meals || []).map(parseMeal);
    if (list.length) {
      return { recipes: list, offline: false };
    }
  } catch {
    // Если сеть недоступна, показываем локальные рецепты
  }
  return { recipes: FALLBACK, offline: true };
}

export async function searchByName(query) {
  const q = query.trim();
  if (!q) {
    return loadPopular();
  }

  try {
    const res = await fetch(API + 'search.php?s=' + encodeURIComponent(q));
    const data = await res.json();
    return {
      recipes: (data.meals || []).map(parseMeal),
      offline: false
    };
  } catch {
    const word = q.toLowerCase();
    return {
      recipes: FALLBACK.filter((r) => r.title.toLowerCase().includes(word)),
      offline: true
    };
  }
}

export async function loadByCategory(category) {
  if (!category || category === 'all') {
    return loadPopular();
  }

  try {
    const res = await fetch(API + 'filter.php?c=' + encodeURIComponent(category));
    const data = await res.json();
    const list = (data.meals || []).map((m) => ({
      id: String(m.idMeal),
      title: m.strMeal || 'Recipe',
      category,
      area: '',
      image: m.strMealThumb || '',
      ingredients: [],
      instructions: ''
    }));
    return { recipes: list, offline: false };
  } catch {
    return {
      recipes: FALLBACK.filter((r) => r.category === category),
      offline: true
    };
  }
}

export async function loadRecipe(id) {
  const local = FALLBACK.find((r) => r.id === id);
  if (local) {
    return local;
  }

  try {
    const res = await fetch(API + 'lookup.php?i=' + encodeURIComponent(id));
    const data = await res.json();
    return data.meals && data.meals[0] ? parseMeal(data.meals[0]) : null;
  } catch {
    return null;
  }
}
