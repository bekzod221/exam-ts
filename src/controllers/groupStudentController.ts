import { Request, Response } from 'express';
import { GroupStudent, Student, Group, User } from '../models';
import { addStudentToGroupSchema, removeStudentFromGroupSchema } from '../validators/groupStudentValidators';

const addStudentToGroup = async (req: Request, res: Response) => {
  try {
    const assignmentData = addStudentToGroupSchema.parse(req.body);

    const studentExists = await Student.findByPk(assignmentData.student_id);
    if (!studentExists) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    const groupExists = await Group.findByPk(assignmentData.group_id);
    if (!groupExists) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      });
    }

    const existingAssignment = await GroupStudent.findOne({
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

    const newAssignment = await GroupStudent.create(assignmentData);

    res.status(201).json({
      success: true,
      data: newAssignment,
      message: 'Student added to group successfully',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to add student to group',
    });
  }
};

const removeStudentFromGroup = async (req: Request, res: Response) => {
  try {
    const removalData = removeStudentFromGroupSchema.parse(req.body);

    const assignmentToRemove = await GroupStudent.findOne({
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to remove student from group',
    });
  }
};

const getStudentGroups = async (req: Request, res: Response) => {
  try {
    const studentId = parseInt(req.params.studentId);
    if (isNaN(studentId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID',
      });
    }

    const studentWithGroups = await Student.findByPk(studentId, {
      include: [
        {
          model: Group,
          as: 'groups',
          through: { attributes: [] },
          include: [
            {
              model: Student,
              as: 'students',
              through: { attributes: [] },
              include: [
                {
                  model: User,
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch student groups',
    });
  }
};

const getGroupStudents = async (req: Request, res: Response) => {
  try {
    const groupId = parseInt(req.params.groupId);
    if (isNaN(groupId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid group ID',
      });
    }

    const groupWithStudents = await Group.findByPk(groupId, {
      include: [
        {
          model: Student,
          as: 'students',
          through: { attributes: [] },
          include: [
            {
              model: User,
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch group students',
    });
  }
};

export { addStudentToGroup, removeStudentFromGroup, getStudentGroups, getGroupStudents };