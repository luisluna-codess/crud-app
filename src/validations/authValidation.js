const { body } = require('express-validator');

const loginValidationRules = () => [
  body('email').trim().notEmpty().isEmail().withMessage("El campo 'email' debe ser un correo válido."),
  body('password').notEmpty().withMessage("El campo 'password' es obligatorio.")
];

module.exports = { loginValidationRules };
