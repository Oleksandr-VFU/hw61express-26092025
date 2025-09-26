import { UserModel } from '../models/User.mjs';
import { UserView } from '../views/UserView.mjs';

/**
 * Simple User Controller - мінімальна обробка запитів
 */
export class UserController {
  
  // GET /users
  static getAllUsers(req, res) {
    res.send(UserView.renderUsersList());
  }

  // GET /users/:userId
  static getUserById(req, res) {
    const userId = req.params.userId;
    res.send(UserView.renderUserById(userId));
  }

  // POST /users
  static createUser(req, res) {
    res.send(UserView.renderCreated());
  }

  // PUT /users/:userId
  static updateUser(req, res) {
    const userId = req.params.userId;
    res.send(UserView.renderUpdated(userId));
  }

  // DELETE /users/:userId
  static deleteUser(req, res) {
    res.status(204).send();
  }
}