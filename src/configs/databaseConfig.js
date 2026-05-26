const dbConfigMain = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USER_NAME,
  password: process.env.DB_USER_PASS,
  database: process.env.DB_NAME,
  dialect: process.env.DB_DIALECT,
  timezone: process.env.SQ_TIMEZONE,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};

module.exports = { dbConfigMain };
