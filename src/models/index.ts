import User from './User';
import Teacher from './Teacher';
import Student from './Student';
import Group from './Group';
import GroupStudent from './GroupStudent';

User.hasOne(Teacher, { foreignKey: 'user_id', as: 'teacher' });
Teacher.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasOne(Student, { foreignKey: 'user_id', as: 'student' });
Student.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Teacher.hasMany(Group, { foreignKey: 'teacher_id', as: 'groups' });
Group.belongsTo(Teacher, { foreignKey: 'teacher_id', as: 'teacher' });

Student.belongsToMany(Group, { 
  through: GroupStudent, 
  foreignKey: 'student_id', 
  otherKey: 'group_id',
  as: 'groups'
});

Group.belongsToMany(Student, { 
  through: GroupStudent, 
  foreignKey: 'group_id', 
  otherKey: 'student_id',
  as: 'students'
});

export { User, Teacher, Student, Group, GroupStudent };
