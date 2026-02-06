const logRequest = (req, res, next) => {
// Registra el metodo (get, post) y la ruta (path)
    console.log(`Solicitud recibida:${req.method} en ${req.path}`);

    // permite que el flujo continue al siguiente middleware o ruta
    next();
};

const validateUserId = (req, res, next) => {
    const {id} = req.params;
    if (id && id.length <= 2) {
        return res.status(400).json({error: "ID de usuario no válido. Debe tener más de 2 caracteres."});
    }
    next();
};
module.exports = {
    logRequest,
    validateUserId
};