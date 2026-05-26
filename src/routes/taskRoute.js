const { Router } = require('express');
const controller = require('../controllers/taskController');
const { createValidationRules, updateValidationRules } = require('../validations/taskValidation');
const paginate = require('../middlewares/paginateMiddleware');
const validate = require('../middlewares/validateMiddleware');
const logger = require('../configs/loggerConfig');
const CustomError = require('../utils/CustomError');

const router = Router();

router.post('/tasks/get-record', async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { id = null } = req.body;
    response.data = await controller.findById(id);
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

router.post('/tasks/get-records', paginate, async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { active, user_uid = null, status = null, title = null } = req.body;
    const { page, pageSize } = req.pagination;
    response.data = await controller.findAll({ active, user_uid, status, title }, page, pageSize);
    return res.status(200).send(response);
  } catch (error) {
    logger.error(error.message);
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ data: null, errors: error.message });
    }
    return res.status(500).send({ data: null, errors: 'Internal server error' });
  }
});

router.post('/tasks', createValidationRules(), validate, async (req, res) => {
  const response = { data: null, errors: null };
  try {
    response.data = await controller.createObj(req.body);
    return res.status(201).send(response);
  } catch (error) {
    logger.error(error.message);
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ data: null, errors: error.message });
    }
    return res.status(500).send({ data: null, errors: 'Internal server error' });
  }
});

router.patch('/tasks/:id', updateValidationRules(), validate, async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { id } = req.params;
    response.data = await controller.updateObj(id, req.body);
    return res.status(200).send(response);
  } catch (error) {
    logger.error(error.message);
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ data: null, errors: error.message });
    }
    return res.status(500).send({ data: null, errors: 'Internal server error' });
  }
});

router.delete('/tasks/:id', async (req, res) => {
  const response = { data: null, errors: null };
  try {
    const { id } = req.params;
    response.data = await controller.updateObj(id, { active: false });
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
