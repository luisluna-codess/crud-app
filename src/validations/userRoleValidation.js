const { body } = require('express-validator');

const updateValidationRules = () => [
  body('rol_uid').notEmpty().isInt().withMessage("El campo 'rol_uid' es obligatorio y debe ser un entero.")
];

module.exports = { updateValidationRules };
