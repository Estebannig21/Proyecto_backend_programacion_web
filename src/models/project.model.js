const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Project = sequelize.define('proyectos', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, field: 'id' },
    nombre: { type: DataTypes.STRING, allowNull: false, field: 'nombre' },
    descripcion: { type: DataTypes.STRING, allowNull: false, field: 'descripcion' },
    fecha_creacion: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'fecha_creacion'
    },
    administrador_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'usuarios', key: 'id' },
        field: 'administrador_id'
    }
}, {
    timestamps: false,
    tableName: 'proyectos'
});

module.exports = Project;