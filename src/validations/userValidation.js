const { body } = require('express-validator');

const createValidationRules = () => [
  body('name').trim().notEmpty().withMessage("El campo 'name' es obligatorio."),
  body('email').trim().notEmpty().isEmail().withMessage("El campo 'email' debe ser un correo válido."),
  body('password').notEmpty().isLength({ min: 6 }).withMessage("El campo 'password' es obligatorio y debe tener al menos 6 caracteres."),
  body('active').optional().isBoolean().withMessage("El campo 'active' debe ser booleano.")
];

const updateValidationRules = () => [
  body('name').optional().trim().notEmpty().withMessage("El campo 'name' no puede estar vacío."),
  body('email').optional().trim().isEmail().withMessage("El campo 'email' debe ser un correo válido."),
  body('active').optional().isBoolean().withMessage("El campo 'active' debe ser booleano.")
];

module.exports = { createValidationRules, updateValidationRules };
