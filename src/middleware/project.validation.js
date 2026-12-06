const isPositiveInteger = (value) => {
    if (typeof value !== 'number' && typeof value !== 'string') {
        return false;
    }
    return /^\d+$/.test(String(value)) && Number.isInteger(Number(value)) && Number(value) > 0;
};

const isObjectBody = (body) => body && typeof body === 'object' && !Array.isArray(body);

const validateProjectFields = (body, requiredFields) => {
    const allowedFields = new Set(['nombre', 'descripcion']);
    const unknownFields = Object.keys(body).filter((field) => !allowedFields.has(field));
    if (unknownFields.length > 0) {
        return `Campos no permitidos: ${unknownFields.join(', ')}`;
    }
    if (requiredFields.length === 0 && Object.keys(body).length === 0) {
        return 'Debe enviar al menos un campo para actualizar';
    }
    for (const field of requiredFields) {
        if (typeof body[field] !== 'string' || !body[field].trim()) {
            return `${field} es obligatorio y debe ser un texto no vacío`;
        }
    }
    for (const field of ['nombre', 'descripcion']) {
        if (body[field] !== undefined &&
            (typeof body[field] !== 'string' || !body[field].trim())) {
            return `${field} debe ser un texto no vacío`;
        }
    }
    return null;
};

const validateCreateProject = (req, res, next) => {
    if (!isObjectBody(req.body)) {
        return res.status(400).json({ message: 'El cuerpo de la petición debe ser un objeto JSON' });
    }
    const error = validateProjectFields(req.body, ['nombre', 'descripcion']);
    if (error) {
        return res.status(400).json({ message: error });
    }
    req.body = {
        nombre: req.body.nombre.trim(),
        descripcion: req.body.descripcion.trim()
    };
    return next();
};

const validateUpdateProject = (req, res, next) => {
    if (!isPositiveInteger(req.params.id)) {
        return res.status(400).json({ message: 'id debe ser un entero positivo' });
    }
    if (!isObjectBody(req.body)) {
        return res.status(400).json({ message: 'El cuerpo de la petición debe ser un objeto JSON' });
    }
    const error = validateProjectFields(req.body, []);
    if (error) {
        return res.status(400).json({ message: error });
    }
    for (const field of ['nombre', 'descripcion']) {
        if (req.body[field] !== undefined) {
            req.body[field] = req.body[field].trim();
        }
    }
    return next();
};

const validateProjectId = (req, res, next) => {
    if (!isPositiveInteger(req.params.id)) {
        return res.status(400).json({ message: 'id debe ser un entero positivo' });
    }
    req.params.id = String(Number(req.params.id));
    return next();
};

const validateAssignment = (req, res, next) => {
    const body = req.body;
    if (!isObjectBody(body)) {
        return res.status(400).json({ message: 'El cuerpo de la petición debe ser un objeto JSON' });
    }
    if (Object.keys(body).some((field) => !['proyecto_id', 'usuario_ids'].includes(field))) {
        return res.status(400).json({ message: 'Use únicamente proyecto_id y usuario_ids' });
    }
    if (!isPositiveInteger(body.proyecto_id)) {
        return res.status(400).json({ message: 'proyecto_id debe ser un entero positivo' });
    }
    if (!Array.isArray(body.usuario_ids) || body.usuario_ids.length === 0 ||
        body.usuario_ids.some((id) => !isPositiveInteger(id))) {
        return res.status(400).json({ message: 'usuario_ids debe ser una lista no vacía de enteros positivos' });
    }
    req.body = {
        proyecto_id: Number(body.proyecto_id),
        usuario_ids: [...new Set(body.usuario_ids.map(Number))]
    };
    return next();
};

const validateDisassociation = (req, res, next) => {
    const body = req.body;
    if (!isObjectBody(body)) {
        return res.status(400).json({ message: 'El cuerpo de la petición debe ser un objeto JSON' });
    }
    if (Object.keys(body).some((field) => !['proyecto_id', 'usuario_id'].includes(field))) {
        return res.status(400).json({ message: 'Use únicamente proyecto_id y usuario_id' });
    }
    if (!isPositiveInteger(body.proyecto_id) || !isPositiveInteger(body.usuario_id)) {
        return res.status(400).json({ message: 'proyecto_id y usuario_id deben ser enteros positivos' });
    }
    req.body = {
        proyecto_id: Number(body.proyecto_id),
        usuario_id: Number(body.usuario_id)
    };
    return next();
};

module.exports = {
    validateCreateProject,
    validateUpdateProject,
    validateProjectId,
    validateAssignment,
    validateDisassociation
};
