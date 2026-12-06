const User = require('../models/user.model');
const bcrypt = require('bcryptjs');

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

exports.createUser = async ({ nombre, email, password, rol_id, administrador_id }) => {
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
        throw createError('El email ya está registrado', 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    return User.create({
        nombre,
        email,
        password: hashedPassword,
        rol_id,
        administrador_id
    });
};

exports.updateUser = async ({ id, nombre, email, rol_id, administrador_id, admin_from_token }) => {
    const user = await User.findByPk(id);
    if (!user) {
        throw createError('Usuario no encontrado', 404);
    }

    if (user.administrador_id !== null && Number(user.administrador_id) !== Number(admin_from_token)) {
        throw createError('Acceso denegado: el usuario no está bajo su administración', 403);
    }

    if (email && email !== user.email) {
        const userExists = await User.findOne({ where: { email } });
        if (userExists) {
            throw createError('El email ya está registrado', 409);
        }
    }

    const updates = {};
    if (nombre !== undefined) updates.nombre = nombre;
    if (email !== undefined) updates.email = email;
    if (rol_id !== undefined) updates.rol_id = rol_id;
    if (administrador_id !== undefined) updates.administrador_id = administrador_id;

    await user.update(updates);
    return user;
};

exports.getAllUsersByAdministradorId = async (administrador_id, email) => {
    const whereClause = { administrador_id };
    if (email) {
        whereClause.email = email;
    }
    return User.findAll({
        where: whereClause,
        attributes: { exclude: ['password'] }
    });
};

exports.deleteUser = async (id, admin_from_token) => {
    const user = await User.findByPk(id);
    if (!user) {
        throw createError('Usuario no encontrado', 404);
    }

    if (Number(user.administrador_id) !== Number(admin_from_token)) {
        throw createError('Acceso denegado: el usuario no está bajo su administración', 403);
    }

    await user.destroy();
    return { message: 'Usuario eliminado con éxito' };
};

exports.getAllUsersByRolId = async (rol_id) => {
    return User.findAll({
        where: { rol_id },
        attributes: { exclude: ['password'] }
    });
};
