const User = require('./user.model');
const Project = require('./project.model');
const UserProject = require('./userProject.model');

User.belongsToMany(Project, {
    through: UserProject,
    foreignKey: 'usuario_id',
    otherKey: 'proyecto_id',
    as: 'projects'
});
Project.belongsToMany(User, {
    through: UserProject,
    foreignKey: 'proyecto_id',
    otherKey: 'usuario_id',
    as: 'users'
});

Project.belongsTo(User, { foreignKey: 'administrador_id', as: 'administrator' });
User.hasMany(Project, { foreignKey: 'administrador_id', as: 'managedProjects' });

module.exports = { User, Project, UserProject };