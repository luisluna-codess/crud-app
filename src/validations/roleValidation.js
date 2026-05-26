const {body} = require('express-validator');

const createValidationRulesU = () => [
    body('name').trim().notEmpty().withMessage("El campo 'name' es obligatorio."),
    body('active').optional().isBoolean().withMessage("El campo 'active' debe ser booleano.") 
];

const updateValidationRulesU = () => [
    body('name').optional().trim().notEmpty().withMessage("El campo 'name' no puede estar vacío."),
    body('active').optional().isBoolean().withMessage("El campo 'active' debe ser booleano.")
];

module.exports = { createValidationRulesU, updateValidationRulesU };