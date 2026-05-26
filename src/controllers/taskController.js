const repository = require('../dataAccess/taskRepository');

async function findById(id) {
  return await repository.findByIdDB(id);
}

async function findAll(filters, page, pageSize) {
  return await repository.findAllDB(filters, page, pageSize);
}

async function createObj(object) {
  return await repository.createDB(object);
}

async function updateObj(id, object) {
  return await repository.updateDB(id, object);
}

module.exports = { findById, findAll, createObj, updateObj };
