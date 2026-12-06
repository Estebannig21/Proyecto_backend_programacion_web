const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const UserProject = sequelize.define('usuarios_proyectos', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'id' },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'usuarios', key: 'id' },
        field: 'usuario_id',
        unique: 'usuarios_proyectos_unique'
    },
    proyecto_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'proyectos', key: 'id' },
        field: 'proyecto_id',
        unique: 'usuarios_proyectos_unique'
    }
    }, {
    timestamps: false,
    tableName: 'usuarios_proyectos'
});

module.exports = UserProject;