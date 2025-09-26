import express from 'express';
import usersRouter from './routes/users.mjs';
import articlesRouter from './routes/articles.mjs';

// Створюємо EXPRESS сервер
const app = express();
const PORT = 3000;

// Мідлвар для логування запитів
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl || req.url;
  const ip = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || 'unknown';
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip}`);
  next();
};

// Мідлвар для аутентифікації
const authMiddleware = (req, res, next) => {
  // Перевірка токену в заголовку Authorization або в query параметрах
  const authHeader = req.headers.authorization;
  const queryToken = req.query.token;
  
  let token = null;
  
  // Витягуємо токен з заголовку Authorization (Bearer token)
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  } else if (queryToken) {
    token = queryToken;
  }
  
  const validTokens = ['user123', 'admin456', 'test789', 'valid-token'];
  
  if (!token) {
    return res.status(401).send('Unauthorized: No token provided');
  }
  
  if (!validTokens.includes(token)) {
    return res.status(401).send('Unauthorized: Invalid token');
  }
  
  // Додаємо інформацію про користувача до request об'єкту
  req.user = { token, role: token === 'admin456' ? 'admin' : 'user' };
  next();
};

// Мідлвар для валідації даних користувача
const validateUserData = (req, res, next) => {
  const { name, email } = req.body;
  
  // Перевірка наявності обов'язкових полів для POST і PUT запитів
  if (req.method === 'POST' || req.method === 'PUT') {
    if (!name || name.trim().length === 0) {
      return res.status(400).send('Bad Request: Name is required');
    }
    
    if (name.length < 2) {
      return res.status(400).send('Bad Request: Name must be at least 2 characters long');
    }
    
    if (name.length > 50) {
      return res.status(400).send('Bad Request: Name must not exceed 50 characters');
    }
    
    // Валідація email (якщо надано)
    if (email) {
      if (!email.includes('@')) {
        return res.status(400).send('Bad Request: Invalid email format');
      }
      
      // Більш детальна валідація email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).send('Bad Request: Invalid email format');
      }
      
      if (email.length > 100) {
        return res.status(400).send('Bad Request: Email must not exceed 100 characters');
      }
    }
  }
  
  next();
};

// Middleware для парсингу JSON
app.use(express.json());

// Маршрути сервера

// Root route з мідлваром логування
app.get('/', requestLogger, (req, res) => {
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
export { server, app, authMiddleware, validateUserData };