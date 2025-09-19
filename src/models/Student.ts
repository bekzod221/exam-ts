import { DataTypes, Model } from 'sequelize';
import sequelize from '../db';
import { StudentData } from '../types';
import User from './User';

class Student extends Model<StudentData> implements StudentData {
  declare id: number;
  declare user_id: number;
}

Student.init(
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
    modelName: 'Student',
    tableName: 'students',
    timestamps: false,
  }
);

export default Student;
