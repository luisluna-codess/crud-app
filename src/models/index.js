const { dbConfigMain: dbConfig } = require('../configs/databaseConfig.js');
const logger = require('../configs/loggerConfig');
const Sequelize = require('sequelize');

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
  host: dbConfig.host,
  port: dbConfig.port,
  dialect: dbConfig.dialect,
  timezone: dbConfig.timezone,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  },
  logging: (msg) => logger.info(msg)
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Modelos
db.UserModel = require('./userModel.js')(sequelize, Sequelize.DataTypes);
db.TaskModel = require('./taskModel.js')(sequelize, Sequelize.DataTypes);
db.RoleModel     = require('./roleModel.js')(sequelize, Sequelize.DataTypes);
db.UserRoleModel = require('./userRoleModel.js')(sequelize, Sequelize.DataTypes);

// Asociaciones (todos los modelos cargados antes de llamar associate)
db.UserModel.associate(db);
db.TaskModel.associate(db);
db.RoleModel.associate(db);
db.UserRoleModel.associate(db);

module.exports = db;
