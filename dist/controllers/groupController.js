"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteGroup = exports.updateGroup = exports.getGroupById = exports.getAllGroups = exports.createGroup = void 0;
const models_1 = require("../models");
const groupValidators_1 = require("../validators/groupValidators");
const createGroup = async (req, res) => {
    try {
        const groupData = groupValidators_1.createGroupSchema.parse(req.body);
        const teacherExists = await models_1.Teacher.findByPk(groupData.teacher_id);
        if (!teacherExists) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found',
            });
        }
        const newGroup = await models_1.Group.create(groupData);
        res.status(201).json({
            success: true,
            data: newGroup,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to create group',
        });
    }
};
exports.createGroup = createGroup;
const getAllGroups = async (req, res) => {
    try {
        const groupList = await models_1.Group.findAll({
            include: [
                {
                    model: models_1.Teacher,
                    as: 'teacher',
                    include: [
                        {
                            model: models_1.User,
                            as: 'user',
                            attributes: { exclude: ['password'] },
                        },
                    ],
                },
                {
                    model: models_1.Student,
                    as: 'students',
                    through: { attributes: [] },
                    include: [
                        {
                            model: models_1.User,
                            as: 'user',
                            attributes: { exclude: ['password'] },
                        },
                    ],
                },
            ],
        });
        res.json({
            success: true,
            data: groupList,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to fetch groups',
        });
    }
};
exports.getAllGroups = getAllGroups;
const getGroupById = async (req, res) => {
    try {
        const { id } = groupValidators_1.groupIdSchema.parse(req.params);
        const foundGroup = await models_1.Group.findByPk(id, {
            include: [
                {
                    model: models_1.Teacher,
                    as: 'teacher',
                    include: [
                        {
                            model: models_1.User,
                            as: 'user',
                            attributes: { exclude: ['password'] },
                        },
                    ],
                },
                {
                    model: models_1.Student,
                    as: 'students',
                    through: { attributes: [] },
                    include: [
                        {
                            model: models_1.User,
                            as: 'user',
                            attributes: { exclude: ['password'] },
                        },
                    ],
                },
            ],
        });
        if (!foundGroup) {
            return res.status(404).json({
                success: false,
                message: 'Group not found',
            });
        }
        res.json({
            success: true,
            data: foundGroup,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to fetch group',
        });
    }
};
exports.getGroupById = getGroupById;
const updateGroup = async (req, res) => {
    try {
        const { id } = groupValidators_1.groupIdSchema.parse(req.params);
        const updateData = groupValidators_1.updateGroupSchema.parse(req.body);
        const existingGroup = await models_1.Group.findByPk(id);
        if (!existingGroup) {
            return res.status(404).json({
                success: false,
                message: 'Group not found',
            });
        }
        if (updateData.teacher_id) {
            const teacherExists = await models_1.Teacher.findByPk(updateData.teacher_id);
            if (!teacherExists) {
                return res.status(404).json({
                    success: false,
                    message: 'Teacher not found',
                });
            }
        }
        await existingGroup.update(updateData);
        res.json({
            success: true,
            data: existingGroup,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to update group',
        });
    }
};
exports.updateGroup = updateGroup;
const deleteGroup = async (req, res) => {
    try {
        const { id } = groupValidators_1.groupIdSchema.parse(req.params);
        const groupToDelete = await models_1.Group.findByPk(id);
        if (!groupToDelete) {
            return res.status(404).json({
                success: false,
                message: 'Group not found',
            });
        }
        await groupToDelete.destroy();
        res.json({
            success: true,
            message: 'Group deleted successfully',
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to delete group',
        });
    }
};
exports.deleteGroup = deleteGroup;
//# sourceMappingURL=groupController.js.map