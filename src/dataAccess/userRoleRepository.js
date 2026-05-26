const { UserRoleModel, UserModel, RoleModel } = require('../models');
const { Op } = require('sequelize');
const CustomError = require('../utils/CustomError');
const logger = require('../configs/loggerConfig');

const USER_INCLUDE = { model: UserModel, as: 'user', attributes: ['id', 'name', 'email'] };
const ROLE_INCLUDE = { model: RoleModel, as: 'role', attributes: ['id', 'name'] };

async function findByUserDB(user_uid) {
  try {
    const result = await UserRoleModel.findOne({
      where: { usr_uid: user_uid },
      attributes: ['active'],
      include: [
        { model: UserModel, as: 'user', attributes: ['name', 'email'] },
        { model: RoleModel, as: 'role', attributes: ['name'] }
      ]
    });
    if (!result) return null;
    const data = result.toJSON();
    return {
      name:   data.user.name,
      email:  data.user.email,
      active: data.active,
      role:   data.role.name
    };
  } catch (error) {
    logger.error(`Error al buscar asignación de rol: ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

async function findAllDB(filters, page = 1, pageSize = 10) {
  try {
    const whereConditions = {};
    whereConditions.active = filters.active !== undefined ? filters.active : true;
    if (filters.rol_uid) whereConditions.rol_uid = filters.rol_uid;

    const limit = pageSize;
    const offset = (page - 1) * pageSize;

    const { rows, count } = await UserRoleModel.findAndCountAll({
      where: whereConditions,
      include: [USER_INCLUDE, ROLE_INCLUDE],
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
    logger.error(`Error al listar asignaciones de rol: ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

async function createDB(usr_uid, rol_uid) {
  try {
    const result = await UserRoleModel.create({ usr_uid, rol_uid });
    return result.toJSON();
  } catch (error) {
    logger.error(`Error al asignar rol: ${error}`);
    throw new CustomError(`${error?.original?.detail ?? error}`, 500);
  }
}

async function updateDB(user_uid, rol_uid) {
  try {
    const [affectedRows, result] = await UserRoleModel.update(
      { rol_uid },
      { where: { usr_uid: user_uid }, returning: true, plain: false }
    );
    if (affectedRows > 0) return result[0].toJSON();
  } catch (error) {
    logger.error(`Error al cambiar rol: ${error}`);
    throw new CustomError(`${error?.original ?? error}`, 500);
  }
  throw new CustomError('No se actualizó ningún registro', 304);
}

module.exports = { findByUserDB, findAllDB, createDB, updateDB };
