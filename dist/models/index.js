"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupStudent = exports.Group = exports.Student = exports.Teacher = exports.User = void 0;
const User_1 = __importDefault(require("./User"));
exports.User = User_1.default;
const Teacher_1 = __importDefault(require("./Teacher"));
exports.Teacher = Teacher_1.default;
const Student_1 = __importDefault(require("./Student"));
exports.Student = Student_1.default;
const Group_1 = __importDefault(require("./Group"));
exports.Group = Group_1.default;
const GroupStudent_1 = __importDefault(require("./GroupStudent"));
exports.GroupStudent = GroupStudent_1.default;
User_1.default.hasOne(Teacher_1.default, { foreignKey: 'user_id', as: 'teacher' });
Teacher_1.default.belongsTo(User_1.default, { foreignKey: 'user_id', as: 'user' });
User_1.default.hasOne(Student_1.default, { foreignKey: 'user_id', as: 'student' });
Student_1.default.belongsTo(User_1.default, { foreignKey: 'user_id', as: 'user' });
Teacher_1.default.hasMany(Group_1.default, { foreignKey: 'teacher_id', as: 'groups' });
Group_1.default.belongsTo(Teacher_1.default, { foreignKey: 'teacher_id', as: 'teacher' });
Student_1.default.belongsToMany(Group_1.default, {
    through: GroupStudent_1.default,
    foreignKey: 'student_id',
    otherKey: 'group_id',
    as: 'groups'
});
Group_1.default.belongsToMany(Student_1.default, {
    through: GroupStudent_1.default,
    foreignKey: 'group_id',
    otherKey: 'student_id',
    as: 'students'
});
//# sourceMappingURL=index.js.map