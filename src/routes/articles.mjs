import express from 'express';
import { existingArticleIds } from '../data/mockData.mjs';

const router = express.Router();

// GET /articles
router.get('/', (req, res) => {
  res.status(200).send('Get articles route');
});

// POST /articles
router.post('/', (req, res) => {
  const { title } = req.body;
  
  if (!title) {
    return res.status(400).send('Bad Request');
  }
  
  if (title.length < 3) {
    return res.status(400).send('Bad Request');
  }
  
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
router.put('/:articleId', (req, res) => {
  const { articleId } = req.params;
  const { title } = req.body;
  
  // Перевірка існування ресурсу
  if (!existingArticleIds.includes(articleId)) {
    return res.status(404).send('Not Found');
  }
  
  if (!title) {
    return res.status(400).send('Bad Request');
  }
  
  if (title.length < 3) {
    return res.status(400).send('Bad Request');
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