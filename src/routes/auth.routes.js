const express = require('express'); //express crea y administra rutas
const router = express.Router(); // crear rutas independientes
const authController = require('../controllers/auth.controller');

router.post('/auth/login', authController.login);

module.exports = router;