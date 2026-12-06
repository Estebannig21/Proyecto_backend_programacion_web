const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticateToken, checkRole } = require('../middleware/auth.middleware');
const ROLES = require('../utils/constants');
const errorHandler = require('../middleware/error.middleware');
const { validateCreateUser, validateUpdateUser } = require('../middleware/user.validation');

// Ruta de usuarios
router.post('/users/create', authenticateToken, checkRole([ROLES.ADMIN]), validateCreateUser, userController.createUser);
router.put('/users/update/:id', authenticateToken, checkRole([ROLES.ADMIN]), validateUpdateUser, userController.updateUser);
router.get('/users', authenticateToken, checkRole([ROLES.ADMIN]), userController.getAllUsersByAdministradorId);
router.delete('/users/delete/:id', authenticateToken, checkRole([ROLES.ADMIN]), userController.deleteUser);
router.get('/users/rol/:id', authenticateToken, checkRole([ROLES.ADMIN]), userController.getAllUsersByRolId);

// Middleware para manejar errores
router.use(errorHandler);

module.exports = router;