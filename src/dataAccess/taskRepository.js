const { TaskModel, UserModel } = require('../models');
const { Op } = require('sequelize');
const CustomError = require('../utils/CustomError');
const logger = require('../configs/loggerConfig');

function toModel(obj) {
  const dataModel = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key) && obj[key] !== null && obj[key] !== undefined) {
      dataModel[key] = obj[key];
    }
  }
  if (dataModel.hasOwnProperty('id')) delete dataModel.id;
  return dataModel;
}

async function findByIdDB(id) {
  try {
    const result = await TaskModel.findByPk(id, {
      include: [{ model: UserModel, as: 'user', attributes: ['id', 'name', 'email'] }]
    });
    return result ? result.toJSON() : null;
  } catch (error) {
    logger.error(`Error al buscar tarea: ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

async function findAllDB(filters, page = 1, pageSize = 10) {
  try {
    const whereConditions = {};
    whereConditions.active = { [Op.eq]: filters.active !== undefined ? filters.active : true };
    if (filters.user_uid) whereConditions.user_uid = { [Op.eq]: filters.user_uid };
    if (filters.status) whereConditions.status = { [Op.eq]: filters.status };
    if (filters.title) whereConditions.title = { [Op.iLike]: `%${filters.title}%` };

    const limit = pageSize;
    const offset = (page - 1) * pageSize;

    const { rows, count } = await TaskModel.findAndCountAll({
      where: whereConditions,
      include: [{ model: UserModel, as: 'user', attributes: ['id', 'name', 'email'] }],
      limit,
      offset,
      order: [['id', 'ASC']]
    });

    return {
      rows: rows.map(r => r.toJSON()),
      total: count,
      totalPages: Math.ceil(count / pageSize),
      currentPage: page
    };
  } catch (error) {
    logger.error(`Error al listar tareas: ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

async function createDB(object) {
  if (!object) throw new CustomError('El objeto no es válido', 400);
  try {
    const result = await TaskModel.create(toModel(object));
    return result.toJSON();
  } catch (error) {
    logger.error(`Error al crear tarea: ${error}`);
    throw new CustomError(`${error?.original?.detail ?? error}`, 500);
  }
}

async function updateDB(id, object) {
  if (!object) throw new CustomError('El objeto no es válido', 400);
  try {
    const [affectedRows, result] = await TaskModel.update(toModel(object), {
      where: { id },
      returning: true,
      plain: false
    });
    if (affectedRows > 0) return result[0].toJSON();
  } catch (error) {
    logger.error(`Error al actualizar: ${error}`);
    throw new CustomError(`${error?.original ?? error}`, 500);
  }
  throw new CustomError('No se actualizó ningún registro', 304);
}

module.exports = { findByIdDB, findAllDB, createDB, updateDB };
