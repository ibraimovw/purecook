# PureCook — Modern Recipe Catalog

> **"Someone cooked here."** — Простой и современный двуязычный (RU/EN) веб-каталог кулинарных рецептов с поиском по названию, фильтрацией по категориям, пошаговыми инструкциями и сохранением избранного.

🌐 **Live Website:** [https://purecook-kg.vercel.app/](https://purecook-kg.vercel.app/)  
🎨 **Figma Design:** [Открыть макет в Figma](https://www.figma.com/design/KJB5VfF2OEldd9FXbquIBM/purecookkg?node-id=0-1&t=keVNNCUzF7tpR1HU-1)  
📦 **Repository:** [https://github.com/ibraimovw/purecook.git](https://github.com/ibraimovw/purecook.git)

---

## 👤 Автор проекта
* **Студент:** Ибраимов Амир
* **Группа:** SCA-25B

---

## 📖 О проекте (Project Description)

**PureCook** решает проблему перегруженности классических кулинарных сайтов рекламой, сложной навигацией и обязательной регистрацией. Приложение обеспечивает быстрый доступ к рецептам, списку ингредиентов и пошаговому приготовлению на компьютерах и смартфонах.

### Ключевые возможности
* 🔍 **Поиск рецептов по названию** с переходом в каталог (`#recipes?q=...`).
* 🗂 **Фильтрация по категориям** (`Breakfast`, `Chicken`, `Beef`, `Pasta`, `Seafood`, `Vegetarian`, `Dessert`, `Side` и др.).
* 📋 **Детальная страница рецепта** со списком ингредиентов, мерами и пошаговыми инструкциями.
* ❤️ **Избранное (`Favorites`)** — сохранение понравившихся блюд в `localStorage` браузера без регистрации.
* 🌍 **Переключение языка (RU / EN)** с автоопределением языка браузера и сохранением выбора.
* 📡 **Offline Fallback** — при отсутствии интернета приложение показывает встроенные резервные рецепты (`FALLBACK`) и уведомление с кнопкой повтора.

---

## 🎨 Дизайн и цветовая палитра (Design System)

Интерфейс оформлен в тёплой палитре с акцентом на читаемость и визуальный комфорт:

| Переменная CSS | HEX-код | Назначение в интерфейсе |
| :--- | :--- | :--- |
| `--bg-cream` | `#FFF7E6` | Основной фон страниц |
| `--bg-surface` | `#FFFDF8` | Поверхность карточек, форм и блоков |
| `--bg-cream-deep` | `#F5EBD4` | Второстепенные подложки и переключатели |
| `--blush-soft` | `#FCEAF0` | Мягкие фоновые акценты и заглушки |
| `--rosewood-ink` | `#844149` | Основные кнопки, активные ссылки и акценты |
| `--forest` | `#18311F` | Логотип и заголовки бренда |
| `--ink` | `#2A181B` | Основной текст |

* **Шрифты:** `Outfit` (заголовки) и `Space Grotesk` (основной интерфейс).

---

## 🛠 Технологии, архитектура и API (Development Stages)

* **Frontend:** HTML5, CSS3 (`css/style.css`, `css/responsive.css`), Vanilla JavaScript (ES Modules)
* **API:** [TheMealDB REST API](https://www.themealdb.com/api/json/v1/1/)
* **Хранилище:** `localStorage` (`purecook_favorites`, `purecook_lang`)
* **Хостинг:** [Vercel](https://vercel.com/) (`vercel.json`)

### Структура проекта
```text
purecook/
├── css/
│   ├── responsive.css   # Адаптивные сетки и мобильная нижняя навигация
│   └── style.css        # Палитра, типографика и стили компонентов
├── js/
│   ├── api.js           # HTTP-запросы к TheMealDB, парсинг блюд и offline fallback
│   ├── app.js           # Hash-роутер, состояние экранов и загрузка данных
│   ├── favorites.js     # Чтение, проверка и переключение избранного в localStorage
│   ├── i18n.js          # Словари RU / EN и управление языком
│   └── ui.js            # Шапка, подвал, карточки рецептов, скелетоны и SVG-иконки
├── favicon.svg          # Логотип PureCook
├── index.html           # Точка входа приложения
└── vercel.json          # Конфигурация статического деплоя на Vercel
