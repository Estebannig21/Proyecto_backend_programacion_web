const express = require('express');
const router = express.Router();
const projectController = require('../controllers/project.controller');
const ROLES = require('../utils/constants');
const { authenticateToken, checkRole } = require('../middleware/auth.middleware');
const {
    validateCreateProject,
    validateUpdateProject,
    validateProjectId,
    validateAssignment,
    validateDisassociation
} = require('../middleware/project.validation');

router.post('/projects/create', authenticateToken, checkRole([ROLES.ADMIN]), validateCreateProject, projectController.createProject);
router.put('/projects/update/:id', authenticateToken, checkRole([ROLES.ADMIN]), validateUpdateProject, projectController.updateProject);
router.delete('/projects/delete/:id', authenticateToken, checkRole([ROLES.ADMIN]), validateProjectId, projectController.deleteProject);
router.get('/projects', authenticateToken, checkRole([ROLES.ADMIN, ROLES.USER]), projectController.getAllProjects);
router.get('/projects/:id', authenticateToken, checkRole([ROLES.ADMIN, ROLES.USER]), validateProjectId, projectController.getProjectById);

router.post('/projects/associate', authenticateToken, checkRole([ROLES.ADMIN]), validateAssignment, projectController.assignUsersToProject);
router.delete('/projects/disassociate', authenticateToken, checkRole([ROLES.ADMIN]), validateDisassociation, projectController.removeUserFromProject);

module.exports = router;