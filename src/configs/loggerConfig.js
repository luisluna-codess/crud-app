const { createLogger, transports, format } = require('winston');
const { timestamp, combine, printf, colorize } = format;
require('winston-daily-rotate-file');

const moduleName = 'crud-app';

const logFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}]: ${message}`;
});

const logger = createLogger({
  level: 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat
  ),
  transports: [
    new transports.Console({
      format: combine(colorize(), logFormat)
    }),
    new transports.DailyRotateFile({
      filename: `${moduleName}-errors-%DATE%.log`,
      dirname: 'logs',
      zippedArchive: true,
      maxSize: '50m',
      maxFiles: '30d',
      level: 'error'
    }),
    new transports.DailyRotateFile({
      filename: `${moduleName}-%DATE%.log`,
      dirname: 'logs',
      zippedArchive: true,
      maxSize: '50m',
      maxFiles: '30d'
    })
  ]
});

module.exports = logger;
