const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/user.model');
const RolePermission = require('../models/rolePermission.model');

dotenv.config();

const SECRET_KEY = process.env.JWT_SECRET || 'secretkey';

exports.login = async (email, password) => {
    try {
        // 1. Verificar si el usuario existe
        const user = await User.findOne({ where: { email } });
        if (!user) {
            throw new Error('Credenciales inválidas');
        }

        // 2. Verificar la contraseña
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error('Credenciales inválidas');
        }

        // 3. Obtener los permisos del rol según el rol_id del usuario
        const rolePermissions = await RolePermission.findAll({
            where: { roleId: user.rol_id },
            attributes: ['permissionId']
        });

        const permisos = rolePermissions.map(rp => rp.permissionId);

        // 4. Generar el Token JWT completo
        const token = jwt.sign(
            { 
                id: user.id, 
                nombre: user.nombre, 
                email: user.email, 
                rol_id: user.rol_id,
                permisos 
            },
            SECRET_KEY,
            { expiresIn: '24h' }
        );

        // 5. Formatear respuesta de usuario sin el hash
        const userPlain = user.toJSON ? user.toJSON() : { ...user };
        delete userPlain.password;

        return { token, user: userPlain };
    } catch (error) {
        throw new Error(error.message || 'Error al iniciar sesión');
    }
};