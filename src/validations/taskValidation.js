const { body } = require('express-validator');

const createValidationRules = () => [
  body('user_uid').notEmpty().isInt().withMessage("El campo 'user_uid' es obligatorio y debe ser un entero."),
  body('title').trim().notEmpty().withMessage("El campo 'title' es obligatorio."),
  body('description').optional().trim().isLength({ min: 3, max: 999 }).withMessage("El campo 'description' debe tener entre 3 y 999 caracteres."),
  body('status').optional().isIn(['pending', 'in_progress', 'done']).withMessage("El campo 'status' debe ser: pending, in_progress o done.")
];

const updateValidationRules = () => [
  body('user_uid').optional().isInt().withMessage("El campo 'user_uid' debe ser un entero."),
  body('title').optional().trim().notEmpty().withMessage("El campo 'title' no puede estar vacío."),
  body('description').optional().trim().isLength({ min: 3, max: 999 }).withMessage("El campo 'description' debe tener entre 3 y 999 caracteres."),
  body('status').optional().isIn(['pending', 'in_progress', 'done']).withMessage("El campo 'status' debe ser: pending, in_progress o done."),
  body('active').optional().isBoolean().withMessage("El campo 'active' debe ser booleano.")
];

module.exports = { createValidationRules, updateValidationRules };
