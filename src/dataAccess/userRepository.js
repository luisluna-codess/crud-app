const bcrypt = require('bcryptjs');
const { UserModel, TaskModel, RoleModel, UserRoleModel } = require('../models');
const { Op } = require('sequelize');
const CustomError = require('../utils/CustomError');
const logger = require('../configs/loggerConfig');

const TASK_INCLUDE = {
  model: TaskModel,
  as: 'tasks',
  attributes: ['id', 'title', 'description', 'status', 'active', 'created_at', 'updated_at']
};

const ROLE_INCLUDE = {
  model: UserRoleModel,
  as: 'userRole',
  attributes: ['id', 'active'],
  include: [{ model: RoleModel, as: 'role', attributes: ['id', 'name'] }]
};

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
    const result = await UserModel.findByPk(id, {
      // nunca se devuelve el password al cliente
      attributes: { exclude: ['password'] },
      include: [TASK_INCLUDE, ROLE_INCLUDE]
    });
    return result ? result.toJSON() : null;
  } catch (error) {
    logger.error(`Error al buscar usuario: ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

async function findAllDB(filters, page = 1, pageSize = 10) {
  try {
    const whereConditions = {};
    whereConditions.active = { [Op.eq]: filters.active !== undefined ? filters.active : true };
    if (filters.name) whereConditions.name = { [Op.iLike]: `%${filters.name}%` };
    if (filters.email) whereConditions.email = { [Op.iLike]: `%${filters.email}%` };

    const limit = pageSize;
    const offset = (page - 1) * pageSize;

    const { rows, count } = await UserModel.findAndCountAll({
      // nunca se devuelve el password al cliente
      attributes: { exclude: ['password'] },
      where: whereConditions,
      include: [TASK_INCLUDE, ROLE_INCLUDE],
      distinct: true,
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
    logger.error(`Error al listar usuarios: ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

async function createDB(object) {
  if (!object) throw new CustomError('El objeto no es válido', 400);
  const t = await UserModel.sequelize.transaction();
  try {
    const data = toModel(object);
    // hashea la contraseña antes de guardar en BD
    data.password = await bcrypt.hash(data.password, 10);

    const user = await UserModel.create(data, { transaction: t });
    // asigna rol 'regular' automáticamente al crear usuario
    const role = await RoleModel.findOne({ where: { name: 'regular', active: true }, transaction: t });
    await UserRoleModel.create({ usr_uid: user.id, rol_uid: role.id }, { transaction: t });
    await t.commit();

    const userJson = user.toJSON();
    delete userJson.password;
    return userJson;
  } catch (error) {
    await t.rollback();
    logger.error(`Error al crear usuario: ${error}`);
    throw new CustomError(`${error?.original?.detail ?? error}`, 500);
  }
}

async function updateDB(id, object) {
  if (!object) throw new CustomError('El objeto no es válido', 400);
  try {
    const data = toModel(object);
    // si se actualiza la contraseña, también se hashea
    if (data.password) data.password = await bcrypt.hash(data.password, 10);

    const [affectedRows] = await UserModel.update(data, { where: { id } });
    if (affectedRows > 0) return await findByIdDB(id);
  } catch (error) {
    logger.error(`Error al actualizar usuario: ${error}`);
    throw new CustomError(`${error?.original ?? error}`, 500);
  }
  throw new CustomError('No se actualizó ningún registro', 304);
}

module.exports = { findByIdDB, findAllDB, createDB, updateDB };
