import express from 'express';
import { existingArticleIds } from '../data/mockData.mjs';
import { authMiddleware, articleAuthMiddleware, validateArticleData } from '../middleware/index.mjs';

const router = express.Router();

// Застосовуємо аутентифікацію та авторизацію до всіх маршрутів статей
router.use(authMiddleware);
router.use(articleAuthMiddleware);

// GET /articles
router.get('/', (req, res) => {
  res.status(200).send('Get articles route');
});

// POST /articles
router.post('/', validateArticleData, (req, res) => {
  res.status(201).send('Post articles route');
});

// GET /articles/:articleId
router.get('/:articleId', (req, res) => {
  const { articleId } = req.params;
  
  if (existingArticleIds.includes(articleId)) {
    res.status(200).send(`Get article by Id route: ${articleId}`);
  } else {
    res.status(404).send('Not Found');
  }
});

// PUT /articles/:articleId
router.put('/:articleId', validateArticleData, (req, res) => {
  const { articleId } = req.params;
  
  // Перевірка існування ресурсу
  if (!existingArticleIds.includes(articleId)) {
    return res.status(404).send('Not Found');
  }
  
  res.status(200).send(`Put article by Id route: ${articleId}`);
});

// DELETE /articles/:articleId
router.delete('/:articleId', (req, res) => {
  const { articleId } = req.params;
  
  // Перевірка існування ресурсу
  if (!existingArticleIds.includes(articleId)) {
    return res.status(404).send('Not Found');
  }
  
  // Успішне видалення - 204 No Content (без тіла відповіді)
  res.status(204).send();
});

export default router;