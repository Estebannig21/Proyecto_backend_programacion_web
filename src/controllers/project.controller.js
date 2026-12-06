const projectService = require('../services/project.service');
const ROLES = require('../utils/constants');

exports.createProject = async (req, res, next) => {
    try {
        const project = await projectService.createProject(req.body, req.user.id);
        return res.status(201).json({ message: 'Proyecto creado', data: project });
    } catch (error) {
        next(error);
    }
};

exports.updateProject = async (req, res, next) => {
    try {
        const project = await projectService.updateProject(req.params.id, req.body, req.user.id);
        return res.status(200).json({ message: 'Proyecto actualizado', data: project });
    } catch (error) {
        next(error);
    }
};

exports.deleteProject = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await projectService.deleteProject(id, req.user.id);
        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.getAllProjects = async (req, res, next) => {
    try {
        const projects = req.user.rol_id === ROLES.ADMIN
            ? await projectService.getAllProjects(req.user.id)
            : await projectService.getProjectsByUserId(req.user.id);
        return res.status(200).json({ data: projects });
    } catch (error) {
        next(error);
    }
};

exports.getProjectById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const project = await projectService.getProjectById(
            id,
            req.user.id,
            req.user.rol_id === ROLES.ADMIN
        );
        return res.status(200).json({ data: project });
    } catch (error) {
        next(error);
    }
};

exports.assignUsersToProject = async (req, res, next) => {
    try {
        const result = await projectService.assignUsersToProject(req.body, req.user.id);
        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.removeUserFromProject = async (req, res, next) => {
    try {
        const result = await projectService.removeUserFromProject(req.body, req.user.id);
        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};