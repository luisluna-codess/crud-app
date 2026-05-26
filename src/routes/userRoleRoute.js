const { Router } = require('express');
const controller = require('../controllers/userRoleController');
const { updateValidationRules } = require('../validations/userRoleValidation');
const paginate = require('../middlewares/paginateMiddleware');
const validate = require('../middlewares/validateMiddleware');
const authMiddleware = require('../middlewares/authMiddleware');
const logger = require('../configs/loggerConfig');
const CustomError = require('../utils/CustomError');

const router = Router();

router.post('/user-roles/get-record', async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { user_uid = null } = req.body;
    response.data = await controller.findByUser(user_uid);
    if (response.data) {
      return res.status(200).send(response);
    } else {
      response.errors = 'No existe el registro solicitado';
      return res.status(404).send(response);
    }
  } catch (error) {
    logger.error(error.message);
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ data: null, errors: error.message });
    }
    return res.status(500).send({ data: null, errors: 'Internal server error' });
  }
});

router.post('/user-roles/get-records', paginate, async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { active, rol_uid = null } = req.body;
    const { page, pageSize } = req.pagination;
    response.data = await controller.findAll({ active, rol_uid }, page, pageSize);
    return res.status(200).send(response);
  } catch (error) {
    logger.error(error.message);
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ data: null, errors: error.message });
    }
    return res.status(500).send({ data: null, errors: 'Internal server error' });
  }
});

// authMiddleware verifica el token, luego se aplican las reglas de permisos
router.patch('/user-roles/:user_uid', authMiddleware, updateValidationRules(), validate, async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { user_uid } = req.params;
    const { rol_uid } = req.body;
    const requester = req.user; // { uid, role } viene del token JWT

    // regular no puede cambiar roles
    if (requester.role === 'regular') {
      return res.status(403).json({ data: null, errors: 'No tienes permisos para cambiar roles' });
    }

    // super no puede cambiar su propio rol
    if (requester.role === 'super' && String(requester.uid) === String(user_uid)) {
      return res.status(403).json({ data: null, errors: 'No puedes cambiar tu propio rol' });
    }

    // admin solo puede cambiar el rol de usuarios regulares
    if (requester.role === 'admin') {
      const target = await controller.findByUser(user_uid);
      if (!target) {
        return res.status(404).json({ data: null, errors: 'Usuario no encontrado' });
      }
      if (target.role !== 'regular') {
        return res.status(403).json({ data: null, errors: 'Admin solo puede modificar usuarios regulares' });
      }
    }

    response.data = await controller.updateRole(user_uid, rol_uid);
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
