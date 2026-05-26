const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const repository = require('../dataAccess/authRepository');
const CustomError = require('../utils/CustomError');

async function login(email, password) {
  const user = await repository.findByEmailDB(email);

  // mismo mensaje para email y password incorrectos — no revelar cuál falla
  if (!user) throw new CustomError('Credenciales inválidas', 401);

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new CustomError('Credenciales inválidas', 401);

  const role = user.userRole?.role?.name ?? 'regular';

  // el token lleva uid y rol para que el middleware sepa quién es sin consultar la BD
  const token = jwt.sign(
    { uid: user.id, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return { token, role };
}

module.exports = { login };
