import { DataTypes, Model } from 'sequelize';
import sequelize from '../db';
import { GroupData } from '../types';
import Teacher from './Teacher';

class Group extends Model<GroupData> implements GroupData {
  declare id: number;
  declare group_name: string;
  declare teacher_id: number;
}

Group.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    group_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    teacher_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Teacher,
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    modelName: 'Group',
    tableName: 'groups',
    timestamps: false,
  }
);

export default Group;
