'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Task extends Model {
    static associate(models) {
      Task.belongsTo(models.UserModel, { foreignKey: 'user_uid', as: 'user' });
    }
  }

  Task.init({
    id:         { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true, field: 'tsk_uid' },
    user_uid:   { type: DataTypes.BIGINT, field: 'tsk_usr_uid', allowNull: false },
    title:      { type: DataTypes.STRING(150), field: 'tsk_title', allowNull: false },
    description:{ type: DataTypes.TEXT, field: 'tsk_description', allowNull: true },
    status:     { type: DataTypes.ENUM('pending', 'in_progress', 'done'), field: 'tsk_status', allowNull: false, defaultValue: 'pending' },
    active:     { type: DataTypes.BOOLEAN, field: 'tsk_active', allowNull: false, defaultValue: true },
    created_at: { type: DataTypes.DATE, field: 'tsk_created_at', allowNull: true },
    updated_at: { type: DataTypes.DATE, field: 'tsk_updated_at', allowNull: true }
  }, {
    sequelize,
    modelName: 'TaskModel',
    tableName: 'task',
    timestamps: true,
    createdAt: 'tsk_created_at',
    updatedAt: 'tsk_updated_at'
  });

  return Task;
};
