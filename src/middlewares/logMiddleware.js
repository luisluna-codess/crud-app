const logger = require('../configs/loggerConfig');

const logMiddleware = (req, res, next) => {
  logger.info(`Request: ${req.method} ${req.originalUrl}`);
  next();
};

module.exports = logMiddleware;
