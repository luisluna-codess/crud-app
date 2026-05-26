'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.TaskModel, { foreignKey: 'user_uid', as: 'tasks' });
      User.hasOne(models.UserRoleModel, { foreignKey: 'usr_uid', as: 'userRole' });
    }
  }

  User.init({
    id:         { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true, field: 'usr_uid' },
    name:       { type: DataTypes.STRING(100), field: 'usr_name', allowNull: false },
    email:      { type: DataTypes.STRING(150), field: 'usr_email', allowNull: false, unique: true },
    password:   { type: DataTypes.STRING(255), field: 'usr_password', allowNull: false },
    active:     { type: DataTypes.BOOLEAN, field: 'usr_active', allowNull: false, defaultValue: true },
    created_at: { type: DataTypes.DATE, field: 'usr_created_at', allowNull: true },
    updated_at: { type: DataTypes.DATE, field: 'usr_updated_at', allowNull: true }
  }, {
    sequelize,
    modelName: 'UserModel',
    tableName: 'user',
    timestamps: true,
    createdAt: 'usr_created_at',
    updatedAt: 'usr_updated_at'
  });

  return User;
};
