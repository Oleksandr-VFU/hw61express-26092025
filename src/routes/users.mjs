import express from 'express';
import { existingUserIds } from '../data/mockData.mjs';

const router = express.Router();

// GET /users
router.get('/', (req, res) => {
  res.status(200).send('Get users route');
});

// POST /users
router.post('/', (req, res) => {
  const { name, email } = req.body;
  
  // Валідація обов'язкових полів - якщо email не надано
  if (!name) {
    return res.status(400).send('Bad Request');
  }
  
  // Валідація формату email тільки якщо email надано
  if (email && !email.includes('@')) {
    return res.status(400).send('Bad Request');
  }
  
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
router.put('/:userId', (req, res) => {
  const { userId } = req.params;
  const { name, email } = req.body;
  
  // Перевірка існування ресурсу
  if (!existingUserIds.includes(userId)) {
    return res.status(404).send('Not Found');
  }
  
  // Валідація обов'язкових полів - якщо email не надано
  if (!name) {
    return res.status(400).send('Bad Request');
  }
  
  // Валідація формату email тільки якщо email надано
  if (email && !email.includes('@')) {
    return res.status(400).send('Bad Request');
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