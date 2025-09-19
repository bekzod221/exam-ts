"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = __importDefault(require("../db"));
const Teacher_1 = __importDefault(require("./Teacher"));
class Group extends sequelize_1.Model {
}
Group.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    group_name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false,
    },
    teacher_id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Teacher_1.default,
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
}, {
    sequelize: db_1.default,
    modelName: 'Group',
    tableName: 'groups',
    timestamps: false,
});
exports.default = Group;
//# sourceMappingURL=Group.js.map