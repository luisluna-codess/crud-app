const { UserModel, UserRoleModel, RoleModel } = require('../models');
const CustomError = require('../utils/CustomError');
const logger = require('../configs/loggerConfig');

// busca el usuario incluyendo su rol — se usa solo para login
async function findByEmailDB(email) {
  try {
    const result = await UserModel.findOne({
      where: { email, active: true },
      include: [{
        model: UserRoleModel,
        as: 'userRole',
        include: [{ model: RoleModel, as: 'role', attributes: ['name'] }]
      }]
    });
    return result ? result.toJSON() : null;
  } catch (error) {
    logger.error(`Error al buscar usuario : ${error}`);
    throw new CustomError(`${error}`, 500);
  }
}

module.exports = { findByEmailDB };
