"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = __importDefault(require("../db"));
const Student_1 = __importDefault(require("./Student"));
const Group_1 = __importDefault(require("./Group"));
class GroupStudent extends sequelize_1.Model {
}
GroupStudent.init({
    student_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Student_1.default,
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
    group_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Group_1.default,
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
}, {
    sequelize: db_1.default,
    modelName: 'GroupStudent',
    tableName: 'group_students',
    timestamps: false,
});
exports.default = GroupStudent;
//# sourceMappingURL=GroupStudent.js.map