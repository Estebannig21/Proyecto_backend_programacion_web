const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const RolePermission = sequelize.define('RolePermission', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'roleId'
    },
    permissionId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'permissionId'
    }
}, {
    tableName: 'role_permissions',
    timestamps: false
});

module.exports = RolePermission;