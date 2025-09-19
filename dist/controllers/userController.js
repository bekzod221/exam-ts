"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = exports.createUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const models_1 = require("../models");
const userValidators_1 = require("../validators/userValidators");
const createUser = async (req, res) => {
    try {
        const userData = userValidators_1.createUserSchema.parse(req.body);
        const encryptedPassword = await bcrypt_1.default.hash(userData.password, 10);
        const newUser = await models_1.User.create({
            ...userData,
            password: encryptedPassword,
        });
        if (userData.roles === 1) {
            await models_1.Teacher.create({ user_id: newUser.id });
        }
        else if (userData.roles === 2) {
            await models_1.Student.create({ user_id: newUser.id });
        }
        const { password, ...userResponse } = newUser.toJSON();
        res.status(201).json({
            success: true,
            data: userResponse,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create user',
        });
    }
};
exports.createUser = createUser;
const getAllUsers = async (req, res) => {
    try {
        const userList = await models_1.User.findAll({
            attributes: { exclude: ['password'] },
            include: [
                { model: models_1.Teacher, as: 'teacher' },
                { model: models_1.Student, as: 'student' },
            ],
        });
        res.json({
            success: true,
            data: userList,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to fetch users',
        });
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res) => {
    try {
        const { id } = userValidators_1.userIdSchema.parse(req.params);
        const foundUser = await models_1.User.findByPk(id, {
            attributes: { exclude: ['password'] },
            include: [
                { model: models_1.Teacher, as: 'teacher' },
                { model: models_1.Student, as: 'student' },
            ],
        });
        if (!foundUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        res.json({
            success: true,
            data: foundUser,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to fetch user',
        });
    }
};
exports.getUserById = getUserById;
const updateUser = async (req, res) => {
    try {
        const { id } = userValidators_1.userIdSchema.parse(req.params);
        const updateData = userValidators_1.updateUserSchema.parse(req.body);
        const existingUser = await models_1.User.findByPk(id);
        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        if (updateData.password) {
            updateData.password = await bcrypt_1.default.hash(updateData.password, 10);
        }
        await existingUser.update(updateData);
        const { password, ...userResponse } = existingUser.toJSON();
        res.json({
            success: true,
            data: userResponse,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to update user',
        });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        const { id } = userValidators_1.userIdSchema.parse(req.params);
        const userToDelete = await models_1.User.findByPk(id);
        if (!userToDelete) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        await userToDelete.destroy();
        res.json({
            success: true,
            message: 'User deleted successfully',
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to delete user',
        });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=userController.js.map