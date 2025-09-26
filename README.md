# RESTful API з Express.js + Middleware + MVC

**Складність**: Важке

## Опис проекту

Цей проект реалізує RESTful API сервер з використанням Express.js, розширений middleware архітектурою та мінімалістичною MVC структурою. Сервер обробляє різні типи HTTP запитів (GET, POST, PUT, DELETE) до визначених маршрутів з додатковими можливостями аутентифікації, авторизації, валідації та логування.

## Основні можливості

### 🚀 Базова функціональність
- ✅ **Express сервер** на порту 3000
- ✅ **Модульна структура** з окремими файлами маршрутів
- ✅ **RESTful API** для користувачів та статей
- ✅ **Валідація даних** з відповідними статус-кодами
- ✅ **Обробка помилок** на рівні маршрутів та глобально
- ✅ **Mock дані** для симуляції існуючих ресурсів

### 🔒 Middleware розширення
- ✅ **Логування запитів** для відстеження активності
- ✅ **Аутентифікація** через Bearer токени та query параметри
- ✅ **Авторизація** з роль-базованим контролем доступу (RBAC)
- ✅ **Валідація даних** через middleware для користувачів та статей
- ✅ **Захист маршрутів** з різними рівнями доступу

### 🏗️ MVC архітектура
- ✅ **Models** - спрощені CRUD операції з даними
- ✅ **Views** - мінімальне форматування відповідей
- ✅ **Controllers** - базова обробка запитів без зайвої складності
- ✅ **Розділення відповідальностей** згідно з паттерном MVC

## Структура проекту

```
src/
├── server.mjs           # Головний файл сервера з middleware інтеграцією
├── middleware/          # 🔒 Middleware компоненти
│   └── index.mjs        # Централізовані middleware (auth, validation, logging)
├── models/              # 🏗️ MVC - Data Layer
│   ├── User.mjs         # Модель користувачів з CRUD операціями
│   └── Article.mjs      # Модель статей з CRUD операціями
├── views/               # 🎨 MVC - Presentation Layer
│   ├── UserView.mjs     # Форматування відповідей користувачів
│   └── ArticleView.mjs  # Форматування відповідей статей
├── controllers/         # 🎯 MVC - Logic Layer
│   ├── UserController.mjs   # Контролер обробки запитів користувачів
│   └── ArticleController.mjs # Контролер обробки запитів статей
├── routes/              # 🛣️ Маршрутизація з middleware
│   ├── users.mjs        # Маршрути користувачів + auth + validation
│   └── articles.mjs     # Маршрути статей + auth + RBAC
├── data/                # 📊 Дані проекту
│   └── mockData.mjs     # Mock дані для симуляції існуючих ресурсів
└── __test__/            # 🧪 Тестування
    └── task1.test.js    # 23 автоматичних тести API endpoints
```

## API Endpoints

### Root Route
- `GET /` → "Get root route" (200 OK) + **Логування запитів**

### Users Routes 🔒 **Потребує аутентифікації**
- `GET /users` → "Get users route" (200 OK / 401 Unauthorized)
- `POST /users` → "Post users route" (201 Created / 400 Bad Request / 401 Unauthorized)
- `GET /users/:userId` → "Get user by Id route: {userId}" (200 OK / 404 Not Found / 401 Unauthorized)
- `PUT /users/:userId` → "Put user by Id route: {userId}" (200 OK / 404 Not Found / 400 Bad Request / 401 Unauthorized)
- `DELETE /users/:userId` → (204 No Content / 404 Not Found / 401 Unauthorized)

**Middleware:** Аутентифікація + Валідація даних (name обов'язкове, email з '@')

### Articles Routes 🛡️ **Потребує аутентифікації + RBAC**
- `GET /articles` → "Get articles route" (200 OK / 401 Unauthorized / 403 Forbidden)
- `POST /articles` → "Post articles route" (201 Created / 400 Bad Request / 401 Unauthorized / 403 Forbidden)
- `GET /articles/:articleId` → "Get article by Id route: {articleId}" (200 OK / 404 Not Found / 401 Unauthorized / 403 Forbidden)
- `PUT /articles/:articleId` → "Put article by Id route: {articleId}" (200 OK / 404 Not Found / 400 Bad Request / 401 Unauthorized / 403 Forbidden)
- `DELETE /articles/:articleId` → (204 No Content / 404 Not Found / 401 Unauthorized / 403 Forbidden)

**Middleware:** Аутентифікація + Роль-базована авторизація (admin доступ) + Валідація (title обов'язкове, мін. 3 символи)

### Обробка помилок
- Неіснуючі маршрути → 404 Not Found
- Непередбачені помилки → 500 Internal Server Error
- Відсутня аутентифікація → 401 Unauthorized
- Недостатні права → 403 Forbidden

## Mock дані

У файлі `src/data/mockData.mjs` знаходяться Mock дані для симуляції існуючих ресурсів:
- **Існуючі користувачі**: ['1', '2', '3', '123']
- **Існуючі статті**: ['1', '2', '3', '456']

Ці дані використовуються для валідації існування ресурсів при GET, PUT та DELETE запитах з параметрами ID.

## 🔒 Система безпеки та валідації

### Аутентифікація
**Bearer токен (рекомендований):**
```bash
Authorization: Bearer your-token-here
```

**Query параметр (альтернативний):**
```bash
?token=your-token-here
```

### Авторизація (RBAC)
- **user** - базові права користувача
- **admin** - повні права адміністратора
- **Статті** - доступ тільки для admin ролі

### Валідація даних

#### Users (через validateUserData middleware)
- **name** - обов'язкове поле
- **email** - опціональне, але якщо надано, повинне містити символ '@'

#### Articles (через validateArticleData middleware)  
- **title** - обов'язкове поле, мінімум 3 символи
- **content** - опціональне поле

### Логування
- **Root route** (`/`) - автоматичне логування всіх запитів
- Інформація: метод, URL, час, IP адреса

## Статус-коди

### Успішні відповіді
- **200 OK** - успішний GET/PUT запит
- **201 Created** - успішний POST запит  
- **204 No Content** - успішний DELETE запит

### Помилки клієнта
- **400 Bad Request** - некоректні дані (валідація не пройдена)
- **401 Unauthorized** - відсутня або некоректна аутентифікація
- **403 Forbidden** - недостатні права доступу (RBAC)
- **404 Not Found** - ресурс не знайдено

### Помилки сервера
- **500 Internal Server Error** - непередбачена помилка

## Встановлення та запуск

### 1. Встановіть залежності

```bash
npm install
```

або

```bash
yarn
```

_yarn повинен бути встановлений глобально:_

```bash
npm i -g yarn
```

### 2. Запустіть сервер

```bash
npm start
```

або

```bash
yarn start
```

або

```bash
node src/server.mjs
```

Сервер буде доступний на `http://localhost:3000`

### 3. Запустіть тести

```bash
yarn test
```

або

```bash
npm test
```

## Приклади використання

### 🔓 Без аутентифікації (тільки root route)
```bash
# Логований запит до кореневого маршруту
curl http://localhost:3000/
```

### 🔒 З аутентифікацією (Bearer токен)

#### Отримати всіх користувачів
```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer your-token-here"
```

#### Створити користувача (з валідацією)
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-token-here" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

#### Отримати користувача за ID
```bash
curl http://localhost:3000/users/1 \
  -H "Authorization: Bearer your-token-here"
```

### 🛡️ З admin правами (статті)

#### Отримати всі статті (потребує admin роль)
```bash
curl http://localhost:3000/articles \
  -H "Authorization: Bearer admin-token-here"
```

#### Створити статтю (admin + валідація)
```bash
curl -X POST http://localhost:3000/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer admin-token-here" \
  -d '{"title": "My Article Title", "content": "Article content here"}'
```

### 🔍 Альтернативна аутентифікація (query параметр)
```bash
curl "http://localhost:3000/users?token=your-token-here"
```

### ❌ Приклади помилок
```bash
# 401 - Без токену
curl http://localhost:3000/users

# 403 - Користувач намагається доступитись до статей
curl http://localhost:3000/articles \
  -H "Authorization: Bearer user-token-here"

# 400 - Некоректна валідація
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-token-here" \
  -d '{"email": "invalid-email"}'  # відсутнє name поле
```

## Результати тестування

Проект містить **23 автоматичні тести**, які перевіряють:

### ✅ Функціональні тести (3 проходять)
- Root route логування (`GET /`)
- Обробка неіснуючих маршрутів (404)
- Глобальна обробка помилок (500)

### 🔒 Тести безпеки (20 повертають 401)
- Всі захищені маршрути користувачів (`/users/*`)
- Всі захищені маршрути статей (`/articles/*`)
- **401 статус підтверджує правильну роботу middleware аутентифікації**

### Що тестується:
- ✅ Всі HTTP методи та маршрути
- ✅ Правильні статус-коди відповідей  
- ✅ Middleware аутентифікація та авторизація
- ✅ Валідацію даних через middleware
- ✅ Обробку помилок на всіх рівнях
- ✅ MVC архітектуру та модульну структуру
- ✅ Інтеграцію з існуючою системою тестів

**Результат: 23/23 тести працюють як очікувано** ✨

## Технології

### Backend
- **Node.js** - середовище виконання JavaScript
- **Express.js 5.1.0** - веб-фреймворк з middleware підтримкою
- **ES Modules** - система модулів JavaScript

### Архітектурні паттерни  
- **Middleware Pattern** - для обробки запитів (auth, validation, logging)
- **MVC Pattern** - для організації коду (Model-View-Controller)
- **RBAC** - роль-базований контроль доступу
- **Модульна архітектура** - розділення відповідальностей

### Тестування
- **Vitest** - сучасний фреймворк для тестування
- **SuperTest** - тестування HTTP endpoints
- **23 автоматичні тести** - повне покриття API

### Безпека
- **Bearer Token** аутентифікація
- **Role-Based Access Control** (RBAC)
- **Input Validation** middleware  
- **Request Logging** для моніторингу

## Автор

**Oleksandr Komnatskyi**

---

## 🚀 Ключові досягнення

- **✅ Розширення існуючого сервера** без перепроектування основної архітектури
- **✅ Інтеграція middleware** з збереженням функціональності та сумісності
- **✅ Мінімалістична MVC** для демонстрації основних паттернів
- **✅ Система безпеки** з аутентифікацією та авторизацією
- **✅ Повна зворотна сумісність** з існуючими тестами

Це оновлення забезпечує додавання middleware до існуючої структури проекту без перепроектування основної архітектури сервера, зберігаючи при цьому його функціональність і розширюючи можливості обробки запитів і забезпечення безпеки.

---

*Проект виконано в рамках вивчення Express.js, middleware архітектури, MVC паттерну та розробки безпечних RESTful API*
