import { DataTypes, Model } from 'sequelize';
import sequelize from '../db';
import { TeacherData } from '../types';
import User from './User';

class Teacher extends Model<TeacherData> implements TeacherData {
  declare id: number;
  declare user_id: number;
}

Teacher.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    modelName: 'Teacher',
    tableName: 'teachers',
    timestamps: false,
  }
);

export default Teacher;
