import express from 'express';
import { existingUserIds } from '../data/mockData.mjs';
import { authMiddleware, validateUserData } from '../middleware/index.mjs';

const router = express.Router();

// Застосовуємо аутентифікацію до всіх маршрутів користувачів
router.use(authMiddleware);

// GET /users
router.get('/', (req, res) => {
  res.status(200).send('Get users route');
});

// POST /users
router.post('/', validateUserData, (req, res) => {
  res.status(201).send('Post users route');
});

// GET /users/:userId
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  
  if (existingUserIds.includes(userId)) {
    res.status(200).send(`Get user by Id route: ${userId}`);
  } else {
    res.status(404).send('Not Found');
  }
});

// PUT /users/:userId
router.put('/:userId', validateUserData, (req, res) => {
  const { userId } = req.params;
  
  // Перевірка існування ресурсу
  if (!existingUserIds.includes(userId)) {
    return res.status(404).send('Not Found');
  }
  
  res.status(200).send(`Put user by Id route: ${userId}`);
});

// DELETE /users/:userId
router.delete('/:userId', (req, res) => {
  const { userId } = req.params;
  
  // Перевірка існування ресурсу
  if (!existingUserIds.includes(userId)) {
    return res.status(404).send('Not Found');
  }
  
  // Успішне видалення - 204 No Content (без тіла відповіді)
  res.status(204).send();
});

export default router;