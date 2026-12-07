# 🍳 PureCook — Modern Recipe Catalog

> **"Someone cooked here."** — Простой и современный двуязычный (RU/EN) веб-каталог кулинарных рецептов с поиском по названию, фильтрацией по категориям, пошаговыми инструкциями и сохранением избранного.

🌐 **Live Website:** [https://purecook-kg.vercel.app/](https://purecook-kg.vercel.app/)  
🎨 **Figma Design:** [Открыть макет в Figma](https://www.figma.com/design/KJB5VfF2OEldd9FXbquIBM/purecookkg?node-id=0-1&t=keVNNCUzF7tpR1HU-1)  
📦 **Repository:** [https://github.com/ibraimovw/purecook.git](https://github.com/ibraimovw/purecook.git)

---

## 👤 Автор проекта
* **Студент:** Ибраимов Амир
* **Группа:** SCA-25B
* **Университет:** Международный университет Ала-Тоо (Ala-Too International University)

---

## 📖 О проекте (Project Description)

**PureCook** решает проблему перегруженности классических кулинарных сайтов рекламой и сложной навигацией. Приложение предоставляет быстрый, чистый и адаптивный интерфейс для поиска блюд и комфортного чтения рецептов во время готовки.

### Ключевые возможности
* 🔍 **Поиск рецептов в реальном времени** по названию блюда.
* 🗂 **Фильтрация по категориям** (`Breakfast`, `Chicken`, `Beef`, `Pasta`, `Seafood`, `Vegetarian`, `Dessert`, `Side` и др.).
* 📋 **Детальная карточка рецепта** со списком ингредиентов, пропорциями и пошаговой инструкцией приготовления.
* ❤️ **Избранное (`Favorites`)** — сохранение понравившихся рецептов в `localStorage` браузера без регистрации.
* 🌍 **Двуязычный интерфейс (RU / EN)** с мгновенным переключением и сохранением выбранного языка.
* 📡 **Offline Fallback** — при отсутствии подключения к интернету приложение автоматически загружает встроенную локальную подборку рецептов (`FALLBACK_RECIPES`).

---

## 🎨 Дизайн и цветовая палитра (Design System)

Дизайн-система спроектирована в **Figma** в тёплой, «кулинарной» цветовой гамме с высоким контрастом для удобного чтения:

| Переменная CSS | HEX-код | Назначение в интерфейсе |
| :--- | :--- | :--- |
| `--bg-cream` | `#FFF7E6` | Основной тёплый кремовый фон страниц |
| `--bg-surface` | `#FFFDF8` | Фон карточек рецептов и модульных блоков |
| `--bg-cream-deep` | `#F5EBD4` | Второстепенные подложки и разделители |
| `--forest` | `#18311F` | Брендинг, логотип и ключевые акценты |
| `--rosewood-ink` | `#844149` | Активные кнопки, ссылки и фокусы |
| `--blush-soft` | `#FCEAF0` | Мягкие теги и фоновые бейджи |
| `--ink` | `#2A181B` | Основной цвет текста |

* **Типографика:** `Outfit` (заголовки) и `Space Grotesk` (основной интерфейс и таблицы пропорций).

---

## 🛠 Технологический стек и архитектура (Development)

* **Frontend:** HTML5, CSS3 (Custom Properties, CSS Grid & Flexbox), Vanilla JavaScript (ES6+)
* **Сборщик (Build Tool):** [Vite](https://vitejs.dev/) `v8.3.0`
* **Внешний API:** [TheMealDB REST API](https://www.themealdb.com/api.php)
* **Хранение данных:** Web Storage API (`localStorage`)
* **Хостинг и CI/CD:** [Vercel](https://vercel.com/)

### Структура проекта
```text
purecook/
├── public/
│   └── favicon.svg          # Векторный логотип PureCook
├── scripts/
│   └── check-syntax.mjs     # Скрипт проверки синтаксиса JS (npm run lint)
├── .env.example             # Шаблон переменных окружения
├── index.html               # Вся разметка, стили, логика SPA и работа с API
├── metadata.json            # Метаданные приложения
├── package.json             # Зависимости и npm-скрипты
└── vite.config.js           # Конфигурация Vite
