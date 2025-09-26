// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';
import usersRouter from './routes/users.mjs';
import articlesRouter from './routes/articles.mjs';

// Створюємо EXPRESS сервер
const app = express();
const PORT = 3000;

// Middleware для парсингу JSON
app.use(express.json());

// Маршрути сервера

// Root route
app.get('/', (req, res) => {
  res.status(200).send('Get root route');
});

// Підключення модульних маршрутів
app.use('/users', usersRouter);
app.use('/articles', articlesRouter);

// Глобальні обробники помилок

// Обробка неіснуючих маршрутів (404)
app.use((req, res) => {
  res.status(404).send('Not Found');
});

// Глобальна обробка помилок (500)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

// Запускаємо сервер
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Експорт для тестів
export { server, app };