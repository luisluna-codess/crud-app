'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Role extends Model {
        static associate(models) {
            Role.hasMany(models.UserRoleModel, { foreignKey: 'rol_uid', as: 'userRoles' });
        }
    }

    Role.init({
        id:         { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true,field: 'rol_uid' },
        name:       { type: DataTypes.STRING(50), field: 'rol_name', allowNull: false, unique: true },
        active:     { type: DataTypes.BOOLEAN, field: 'rol_active', allowNull: false, defaultValue: true },
        created_at: { type: DataTypes.DATE, field: 'rol_created_at', allowNull: true },
        updated_at: { type: DataTypes.DATE, field: 'rol_updated_at', allowNull: true }
    },{
        sequelize,
        modelName: 'RoleModel',
        tableName: 'role',
        timestamps: true,
        createdAt: 'rol_created_at',
        updatedAt: 'rol_updated_at'
    });
    
    return Role;
}