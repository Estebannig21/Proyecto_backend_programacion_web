const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('usuarios', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'id' },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'nombre',
        validate: { notEmpty: true }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: 'email',
        validate: { isEmail: true, notEmpty: true }
    },
    password: { type: DataTypes.STRING, allowNull: false, field: 'password' },
    rol_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'roles', key: 'id' },
        field: 'rol_id',
        validate: { min: 1 }
    },
    administrador_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: { model: 'usuarios', key: 'id' },
        field: 'administrador_id',
        validate: { min: 1 }
    }
}, {
    timestamps: false,
    tableName: 'usuarios',
});

module.exports = User;