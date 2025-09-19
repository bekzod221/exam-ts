import { DataTypes, Model } from 'sequelize';
import sequelize from '../db';
import { GroupStudentData } from '../types';
import Student from './Student';
import Group from './Group';

class GroupStudent extends Model<GroupStudentData> implements GroupStudentData {
  declare student_id: number;
  declare group_id: number;
}

GroupStudent.init(
  {
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Student,
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    group_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Group,
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    modelName: 'GroupStudent',
    tableName: 'group_students',
    timestamps: false,
  }
);

export default GroupStudent;
