const Project = require('../models/project.model');
const User = require('../models/user.model');
const UserProject = require('../models/userProject.model');

const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const projectInclude = {
    model: User,
    as: 'users',
    attributes: { exclude: ['password'] },
    through: { attributes: [] }
};

// Configuración para traer el nombre del administrador del proyecto
const adminInclude = {
    model: User,
    as: 'administrator',
    attributes: ['id', 'nombre', 'email']
};

const findOwnedProject = async (id, administratorId) => {
    const project = await Project.findOne({
        where: { id, administrador_id: administratorId }
    });
    if (!project) {
        throw createError('Proyecto no encontrado', 404);
    }
    return project;
};

exports.createProject = async (data, administrador_id) => {
    return Project.create({
        nombre: data.nombre,
        descripcion: data.descripcion,
        administrador_id
    });
};

exports.getAllProjects = async (administrador_id) => {
    return Project.findAll({
        where: { administrador_id },
        include: [projectInclude, adminInclude]
    });
};

exports.getProjectsByUserId = async (userId) => {
    const user = await User.findByPk(userId, {
        include: [{
            model: Project,
            as: 'projects',
            include: [projectInclude, adminInclude],
            through: { attributes: [] }
        }]
    });
    if (!user) {
        throw createError('Usuario no encontrado', 404);
    }
    return user.projects;
};

exports.assignUsersToProject = async (data, administrador_id) => {
    const { proyecto_id, usuario_ids } = data;
    const project = await findOwnedProject(proyecto_id, administrador_id);
    const users = await User.findAll({
        where: {
            id: usuario_ids,
            administrador_id
        },
        attributes: ['id']
    });
    if (users.length !== usuario_ids.length) {
        throw createError('Uno o más usuarios no existen o no pertenecen a este administrador', 404);
    }

    const existing = await UserProject.findAll({
        where: { proyecto_id, usuario_id: usuario_ids },
        attributes: ['usuario_id']
    });
    const existingIds = new Set(existing.map((association) => association.usuario_id));
    const assignments = usuario_ids
        .filter((usuario_id) => !existingIds.has(usuario_id))
        .map((usuario_id) => ({ proyecto_id: project.id, usuario_id }));
    if (assignments.length > 0) {
        await UserProject.bulkCreate(assignments);
    }
    return { message: 'Usuarios asignados al proyecto con éxito' };
};

exports.removeUserFromProject = async (data, administrador_id) => {
    const { proyecto_id, usuario_id } = data;
    await findOwnedProject(proyecto_id, administrador_id);
    const user = await User.findOne({
        where: { id: usuario_id, administrador_id }
    });
    if (!user) {
        throw createError('Usuario no encontrado', 404);
    }

    const deletedRows = await UserProject.destroy({
        where: { proyecto_id, usuario_id }
    });
    if (!deletedRows) {
        throw createError('La asociación entre el usuario y el proyecto no existe', 404);
    }
    return { message: 'Usuario desasociado del proyecto con éxito' };
};

exports.updateProject = async (id, data, administrador_id) => {
    const project = await findOwnedProject(id, administrador_id);
    await project.update({
        nombre: data.nombre,
        descripcion: data.descripcion
    });
    return project;
};

exports.deleteProject = async (id, administrador_id) => {
    const project = await findOwnedProject(id, administrador_id);
    await UserProject.destroy({ where: { proyecto_id: project.id } });
    await project.destroy();
    return { message: 'Proyecto eliminado con éxito' };
};

exports.getProjectById = async (id, userId, isAdministrator) => {
    const project = await Project.findByPk(id, { include: [projectInclude, adminInclude] });
    if (!project) {
        throw createError('Proyecto no encontrado', 404);
    }

    const canAccess = isAdministrator
        ? Number(project.administrador_id) === Number(userId)
        : project.users.some((user) => Number(user.id) === Number(userId));
    if (!canAccess) {
        throw createError('Acceso denegado al proyecto', 403);
    }
    return project;
};