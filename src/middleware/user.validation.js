const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_CREATE_FIELDS = new Set([
    'nombre',
    'email',
    'password',
    'rol_id',
    'administrador_id'
]);
const ALLOWED_UPDATE_FIELDS = new Set(['nombre', 'email', 'rol_id', 'administrador_id']);

const isPositiveInteger = (value) => {
    if (typeof value !== 'number' && typeof value !== 'string') {
        return false;
    }
    return /^\d+$/.test(String(value)) && Number.isInteger(Number(value)) && Number(value) > 0;
};

const validateFields = (body, allowedFields) => {
    const unknownFields = Object.keys(body).filter((field) => !allowedFields.has(field));
    if (unknownFields.length > 0) {
        return `Campos no permitidos: ${unknownFields.join(', ')}`;
    }
    return null;
};

const validateCreateUser = (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ message: 'El cuerpo de la petición debe ser un objeto JSON' });
    }

    const unknownFieldsError = validateFields(body, ALLOWED_CREATE_FIELDS);
    if (unknownFieldsError) {
        return res.status(400).json({ message: unknownFieldsError });
    }

    const missingFields = ['nombre', 'email', 'password', 'rol_id']
        .filter((field) => body[field] === undefined || body[field] === null || body[field] === '');
    if (missingFields.length > 0) {
        return res.status(400).json({
            message: `Faltan campos requeridos: ${missingFields.join(', ')}`
        });
    }

    if (typeof body.nombre !== 'string' || !body.nombre.trim()) {
        return res.status(400).json({ message: 'nombre debe ser un texto no vacío' });
    }
    if (typeof body.email !== 'string' || !EMAIL_PATTERN.test(body.email.trim())) {
        return res.status(400).json({ message: 'email debe tener un formato válido' });
    }
    if (typeof body.password !== 'string' || !body.password.trim()) {
        return res.status(400).json({ message: 'password debe ser un texto no vacío' });
    }
    if (!isPositiveInteger(body.rol_id)) {
        return res.status(400).json({ message: 'rol_id debe ser un entero positivo' });
    }
    if (body.administrador_id !== undefined &&
        body.administrador_id !== null &&
        !isPositiveInteger(body.administrador_id)) {
        return res.status(400).json({ message: 'administrador_id debe ser un entero positivo o null' });
    }

    const authenticatedAdminId = Number(req.user.id);
    if (!Number.isInteger(authenticatedAdminId) || authenticatedAdminId <= 0) {
        return res.status(401).json({ message: 'El token no contiene un ID de administrador válido' });
    }
    /*
    if (body.administrador_id !== undefined &&
        body.administrador_id !== null &&
        Number(body.administrador_id) !== authenticatedAdminId) {
        return res.status(403).json({ message: 'administrador_id debe coincidir con el administrador autenticado' });
    }
*/

    req.body = {
        nombre: body.nombre.trim(),
        email: body.email.trim().toLowerCase(),
        password: body.password,
        rol_id: Number(body.rol_id),
        administrador_id: authenticatedAdminId
    };
    return next();
};

const validateUpdateUser = (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ message: 'El cuerpo de la petición debe ser un objeto JSON' });
    }

    const unknownFieldsError = validateFields(body, ALLOWED_UPDATE_FIELDS);
    if (unknownFieldsError) {
        return res.status(400).json({ message: unknownFieldsError });
    }
    if (Object.keys(body).length === 0) {
        return res.status(400).json({ message: 'Debe enviar al menos un campo para actualizar' });
    }
    if (body.nombre !== undefined && (typeof body.nombre !== 'string' || !body.nombre.trim())) {
        return res.status(400).json({ message: 'nombre debe ser un texto no vacío' });
    }
    if (body.email !== undefined &&
        (typeof body.email !== 'string' || !EMAIL_PATTERN.test(body.email.trim()))) {
        return res.status(400).json({ message: 'email debe tener un formato válido' });
    }
    if (body.rol_id !== undefined && !isPositiveInteger(body.rol_id)) {
        return res.status(400).json({ message: 'rol_id debe ser un entero positivo' });
    }
    if (body.administrador_id !== undefined &&
        body.administrador_id !== null &&
        !isPositiveInteger(body.administrador_id)) {
        return res.status(400).json({ message: 'administrador_id debe ser un entero positivo o null' });
    }

    req.body = { ...body };
    if (req.body.nombre !== undefined) req.body.nombre = req.body.nombre.trim();
    if (req.body.email !== undefined) req.body.email = req.body.email.trim().toLowerCase();
    if (req.body.rol_id !== undefined) req.body.rol_id = Number(req.body.rol_id);
    if (req.body.administrador_id !== undefined && req.body.administrador_id !== null) {
        req.body.administrador_id = Number(req.body.administrador_id);
    }
    return next();
}
module.exports = { validateCreateUser, validateUpdateUser }

