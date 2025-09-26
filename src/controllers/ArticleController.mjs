import { ArticleModel } from '../models/Article.mjs';
import { ArticleView } from '../views/ArticleView.mjs';

/**
 * Simple Article Controller - мінімальна обробка запитів
 */
export class ArticleController {
  
  // GET /articles
  static getAllArticles(req, res) {
    res.send(ArticleView.renderArticlesList());
  }

  // GET /articles/:articleId
  static getArticleById(req, res) {
    const articleId = req.params.articleId;
    res.send(ArticleView.renderArticleById(articleId));
  }

  // POST /articles
  static createArticle(req, res) {
    res.send(ArticleView.renderCreated());
  }

  // PUT /articles/:articleId
  static updateArticle(req, res) {
    const articleId = req.params.articleId;
    res.send(ArticleView.renderUpdated(articleId));
  }

  // DELETE /articles/:articleId
  static deleteArticle(req, res) {
    res.status(204).send();
  }
}