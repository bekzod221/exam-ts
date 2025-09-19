"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGroupStudents = exports.getStudentGroups = exports.removeStudentFromGroup = exports.addStudentToGroup = void 0;
const models_1 = require("../models");
const groupStudentValidators_1 = require("../validators/groupStudentValidators");
const addStudentToGroup = async (req, res) => {
    try {
        const assignmentData = groupStudentValidators_1.addStudentToGroupSchema.parse(req.body);
        const studentExists = await models_1.Student.findByPk(assignmentData.student_id);
        if (!studentExists) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }
        const groupExists = await models_1.Group.findByPk(assignmentData.group_id);
        if (!groupExists) {
            return res.status(404).json({
                success: false,
                message: 'Group not found',
            });
        }
        const existingAssignment = await models_1.GroupStudent.findOne({
            where: {
                student_id: assignmentData.student_id,
                group_id: assignmentData.group_id,
            },
        });
        if (existingAssignment) {
            return res.status(400).json({
                success: false,
                message: 'Student is already in this group',
            });
        }
        const newAssignment = await models_1.GroupStudent.create(assignmentData);
        res.status(201).json({
            success: true,
            data: newAssignment,
            message: 'Student added to group successfully',
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to add student to group',
        });
    }
};
exports.addStudentToGroup = addStudentToGroup;
const removeStudentFromGroup = async (req, res) => {
    try {
        const removalData = groupStudentValidators_1.removeStudentFromGroupSchema.parse(req.body);
        const assignmentToRemove = await models_1.GroupStudent.findOne({
            where: {
                student_id: removalData.student_id,
                group_id: removalData.group_id,
            },
        });
        if (!assignmentToRemove) {
            return res.status(404).json({
                success: false,
                message: 'Student is not in this group',
            });
        }
        await assignmentToRemove.destroy();
        res.json({
            success: true,
            message: 'Student removed from group successfully',
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to remove student from group',
        });
    }
};
exports.removeStudentFromGroup = removeStudentFromGroup;
const getStudentGroups = async (req, res) => {
    try {
        const studentId = parseInt(req.params.studentId);
        if (isNaN(studentId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID',
            });
        }
        const studentWithGroups = await models_1.Student.findByPk(studentId, {
            include: [
                {
                    model: models_1.Group,
                    as: 'groups',
                    through: { attributes: [] },
                    include: [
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
                },
            ],
        });
        if (!studentWithGroups) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }
        res.json({
            success: true,
            data: studentWithGroups,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to fetch student groups',
        });
    }
};
exports.getStudentGroups = getStudentGroups;
const getGroupStudents = async (req, res) => {
    try {
        const groupId = parseInt(req.params.groupId);
        if (isNaN(groupId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid group ID',
            });
        }
        const groupWithStudents = await models_1.Group.findByPk(groupId, {
            include: [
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
        if (!groupWithStudents) {
            return res.status(404).json({
                success: false,
                message: 'Group not found',
            });
        }
        res.json({
            success: true,
            data: groupWithStudents,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message || 'Failed to fetch group students',
        });
    }
};
exports.getGroupStudents = getGroupStudents;
//# sourceMappingURL=groupStudentController.js.map