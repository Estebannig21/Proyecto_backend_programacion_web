const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({ message: 'El registro ya existe (dato duplicado)' });
    }
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        const detail = err.parent?.detail || err.message || '';
        const message = detail.includes('rol_id')
            ? 'rol_id no corresponde a un rol existente'
            : `Error de integridad referencial: ${detail}`;
        return res.status(400).json({ message });
    }
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            message: 'Los datos enviados no son válidos',
            errors: err.errors.map((validationError) => ({
                field: validationError.path,
                message: validationError.message
            }))
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'El cuerpo de la petición contiene JSON inválido' });
    }

    const statusCode = Number.isInteger(err.statusCode)
        ? err.statusCode
        : (Number.isInteger(err.status) ? err.status : 500);
    if (statusCode >= 500) {
        console.error(err.stack || err);
        return res.status(500).json({ message: 'Error interno del servidor' });
    }
    return res.status(statusCode).json({ message: err.message });
};

module.exports = errorHandler;