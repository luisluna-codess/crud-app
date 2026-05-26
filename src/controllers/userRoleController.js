const repository = require('../dataAccess/userRoleRepository');

async function findByUser(user_uid) {
  return await repository.findByUserDB(user_uid);
}

async function findAll(filters, page, pageSize) {
  return await repository.findAllDB(filters, page, pageSize);
}

async function updateRole(user_uid, rol_uid) {
  return await repository.updateDB(user_uid, rol_uid);
}

module.exports = { findByUser, findAll, updateRole };
