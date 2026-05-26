const { Router } = require('express');
const controller = require('../controllers/authController');
const { loginValidationRules } = require('../validations/authValidation');
const validate = require('../middlewares/validateMiddleware');
const logger = require('../configs/loggerConfig');
const CustomError = require('../utils/CustomError');

const router = Router();

// devuelve el token JWT si las credenciales son correctas
router.post('/auth/login', loginValidationRules(), validate, async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { email, password } = req.body;
    response.data = await controller.login(email, password);
    return res.status(200).send(response);
  } catch (error) {
    logger.error(error.message);
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ data: null, errors: error.message });
    }
    return res.status(500).send({ data: null, errors: 'Internal server error' });
  }
});

module.exports = router;
