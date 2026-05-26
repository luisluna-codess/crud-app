const jwt = require('jsonwebtoken');

// verifica que el token JWT sea válido y carga uid y rol en req.user
function authMiddleware(req, res, next) {
  const header = req.headers['authorization'];

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ data: null, errors: 'Token requerido' });
  }

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { uid, role }
    next();
  } catch {
    return res.status(401).json({ data: null, errors: 'Token inválido o expirado' });
  }
}

module.exports = authMiddleware;
