# RESTful API з Express.js

**Складність**: Важке

## Опис проекту

Цей проект реалізує RESTful API сервер з використанням Express.js. Сервер обробляє різні типи HTTP запитів (GET, POST, PUT, DELETE) до визначених маршрутів та повертає відповідні текстові відповіді з правильними статус-кодами.

## Основні можливості

- ✅ **Express сервер** на порту 3000
- ✅ **Модульна структура** з окремими файлами маршрутів
- ✅ **RESTful API** для користувачів та статей
- ✅ **Валідація даних** з відповідними статус-кодами
- ✅ **Обробка помилок** на рівні маршрутів та глобально
- ✅ **Mock дані** для симуляції існуючих ресурсів

## Структура проекту

```
src/
├── server.mjs           # Головний файл сервера
├── routes/              # Модулі маршрутів
│   ├── users.mjs        # Маршрути для користувачів
│   └── articles.mjs     # Маршрути для статей
├── data/                # Дані проекту
│   └── mockData.mjs     # Mock дані для симуляції існуючих ресурсів
└── __test__/            # Тести
    └── task1.test.js    # Тести API endpoints
```

## API Endpoints

### Root Route
- `GET /` → "Get root route" (200 OK)

### Users Routes
- `GET /users` → "Get users route" (200 OK)
- `POST /users` → "Post users route" (201 Created / 400 Bad Request)
- `GET /users/:userId` → "Get user by Id route: {userId}" (200 OK / 404 Not Found)
- `PUT /users/:userId` → "Put user by Id route: {userId}" (200 OK / 404 Not Found / 400 Bad Request)
- `DELETE /users/:userId` → (204 No Content / 404 Not Found)

### Articles Routes
- `GET /articles` → "Get articles route" (200 OK)
- `POST /articles` → "Post articles route" (201 Created / 400 Bad Request)
- `GET /articles/:articleId` → "Get article by Id route: {articleId}" (200 OK / 404 Not Found)
- `PUT /articles/:articleId` → "Put article by Id route: {articleId}" (200 OK / 404 Not Found / 400 Bad Request)
- `DELETE /articles/:articleId` → (204 No Content / 404 Not Found)

### Обробка помилок
- Неіснуючі маршрути → 404 Not Found
- Непередбачені помилки → 500 Internal Server Error

## Mock дані

У файлі `src/data/mockData.mjs` знаходяться Mock дані для симуляції існуючих ресурсів:
- **Існуючі користувачі**: ['1', '2', '3', '123']
- **Існуючі статті**: ['1', '2', '3', '456']

Ці дані використовуються для валідації існування ресурсів при GET, PUT та DELETE запитах з параметрами ID.

## Валідація

### Users
- **name** - обов'язкове поле
- **email** - опціональне, але якщо надано, повинне містити символ '@'

### Articles
- **title** - обов'язкове поле, мінімум 3 символи
- **content** - опціональне поле

## Статус-коди

- **200 OK** - успішний GET/PUT запит
- **201 Created** - успішний POST запит
- **204 No Content** - успішний DELETE запит
- **400 Bad Request** - некоректні дані
- **404 Not Found** - ресурс не знайдено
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

### Отримати всіх користувачів
```bash
curl http://localhost:3000/users
```

### Створити користувача
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe"}'
```

### Отримати користувача за ID
```bash
curl http://localhost:3000/users/1
```

### Оновити користувача
```bash
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe"}'
```

### Видалити користувача
```bash
curl -X DELETE http://localhost:3000/users/1
```

## Результати тестування

Проект містить 23 автоматичні тести, які перевіряють:
- ✅ Всі HTTP методи та маршрути
- ✅ Правильні статус-коди відповідей
- ✅ Валідацію даних
- ✅ Обробку помилок
- ✅ Модульну структуру

## Технології

- **Node.js** - середовище виконання JavaScript
- **Express.js** - веб-фреймворк для Node.js
- **Vitest** - фреймворк для тестування
- **ES Modules** - система модулів JavaScript

## Автор

**Oleksandr Komnatskyi**

---

*Проект виконано в рамках вивчення Express.js та розробки RESTful API*
