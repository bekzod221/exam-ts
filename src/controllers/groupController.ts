import { Request, Response } from 'express';
import { Group, Teacher, User, Student } from '../models';
import { createGroupSchema, updateGroupSchema, groupIdSchema } from '../validators/groupValidators';

const createGroup = async (req: Request, res: Response) => {
  try {
    const groupData = createGroupSchema.parse(req.body);
    
    const teacherExists = await Teacher.findByPk(groupData.teacher_id);
    if (!teacherExists) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found',
      });
    }

    const newGroup = await Group.create(groupData);

    res.status(201).json({
      success: true,
      data: newGroup,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create group',
    });
  }
};

const getAllGroups = async (req: Request, res: Response) => {
  try {
    const groupList = await Group.findAll({
      include: [
        {
          model: Teacher,
          as: 'teacher',
          include: [
            {
              model: User,
              as: 'user',
              attributes: { exclude: ['password'] },
            },
          ],
        },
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

    res.json({
      success: true,
      data: groupList,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch groups',
    });
  }
};

const getGroupById = async (req: Request, res: Response) => {
  try {
    const { id } = groupIdSchema.parse(req.params);

    const foundGroup = await Group.findByPk(id, {
      include: [
        {
          model: Teacher,
          as: 'teacher',
          include: [
            {
              model: User,
              as: 'user',
              attributes: { exclude: ['password'] },
            },
          ],
        },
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch group',
    });
  }
};

const updateGroup = async (req: Request, res: Response) => {
  try {
    const { id } = groupIdSchema.parse(req.params);
    const updateData = updateGroupSchema.parse(req.body);

    const existingGroup = await Group.findByPk(id);
    if (!existingGroup) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      });
    }

    if (updateData.teacher_id) {
      const teacherExists = await Teacher.findByPk(updateData.teacher_id);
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update group',
    });
  }
};

const deleteGroup = async (req: Request, res: Response) => {
  try {
    const { id } = groupIdSchema.parse(req.params);

    const groupToDelete = await Group.findByPk(id);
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete group',
    });
  }
};

export { createGroup, getAllGroups, getGroupById, updateGroup, deleteGroup };