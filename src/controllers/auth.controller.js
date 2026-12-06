const authService = require('../services/auth.service');

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        
        return res.status(200).json({
            message: 'Inicio de sesión exitoso',
            token: result.token,
            user: result.user
        });
    } catch (error) {
        next(error);
    }
};

exports.register = async (req, res, next) => {
    try {
        const user = await authService.register(req.body);
        
        // Convertimos a objeto plano y ocultamos password si aplica
        const userPlain = user.toJSON ? user.toJSON() : { ...user };
        delete userPlain.password;

        return res.status(201).json({
            message: 'Usuario registrado exitosamente',
            data: userPlain
        });
    } catch (error) {
        next(error);
    }
};