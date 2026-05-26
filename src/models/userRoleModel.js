'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserRole extends Model {
    static associate(models) {
      UserRole.belongsTo(models.UserModel, { foreignKey: 'usr_uid', as: 'user' });
      UserRole.belongsTo(models.RoleModel, { foreignKey: 'rol_uid', as: 'role' });
    }
  }

  UserRole.init({
    id:         { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true, field: 'usr_rol_uid' },
    usr_uid:    { type: DataTypes.BIGINT, field: 'usr_rol_usr_uid', allowNull: false, unique: true },
    rol_uid:    { type: DataTypes.BIGINT, field: 'usr_rol_rol_uid', allowNull: false },
    active:     { type: DataTypes.BOOLEAN, field: 'usr_rol_active', allowNull: false, defaultValue: true },
    created_at: { type: DataTypes.DATE, field: 'usr_rol_created_at', allowNull: true },
    updated_at: { type: DataTypes.DATE, field: 'usr_rol_updated_at', allowNull: true }
  }, {
    sequelize,
    modelName: 'UserRoleModel',
    tableName: 'user_role',
    timestamps: true,
    createdAt: 'usr_rol_created_at',
    updatedAt: 'usr_rol_updated_at'
  });

  return UserRole;
};
