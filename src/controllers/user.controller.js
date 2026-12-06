const userService = require('../services/user.service');

exports.createUser = async (req, res, next) => {
    try {
        const newUser = await userService.createUser({
            ...req.body,
            administrador_id: req.user.id
        });
        const userData = newUser.toJSON();
        delete userData.password;
        return res.status(201).json({
            message: 'Usuario creado exitosamente',
            data: userData
        });
    } catch (error) {
        next(error);
    }
};

exports.updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updatedUser = await userService.updateUser({
            id,
            ...req.body,
            admin_from_token: req.user.id
        });
        const userData = updatedUser.toJSON();
        delete userData.password;
        return res.status(200).json({
            message: 'Usuario actualizado exitosamente',
            data: userData
        });
    } catch (error) {
        next(error);
    }
};

exports.getAllUsersByAdministradorId = async (req, res, next) => {
    try {
        const users = await userService.getAllUsersByAdministradorId(req.user.id);
        return res.status(200).json({
        data: users
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await userService.deleteUser(id, req.user.id);
        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.getAllUsersByRolId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const users = await userService.getAllUsersByRolId(id);
        return res.status(200).json({
        data: users
        });
    } catch (error) {
        next(error);
    }
};