import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { User, Teacher, Student } from '../models';
import { createUserSchema, updateUserSchema, userIdSchema } from '../validators/userValidators';

const createUser = async (req: Request, res: Response) => {
  try {
    const userData = createUserSchema.parse(req.body);
  
    const encryptedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = await User.create({
      ...userData,
      password: encryptedPassword,
    });

    if (userData.roles === 1) {
      await Teacher.create({ user_id: newUser.id });
    } else if (userData.roles === 2) {
      await Student.create({ user_id: newUser.id });
    }

    const { password, ...userResponse } = newUser.toJSON();
    res.status(201).json({
      success: true,
      data: userResponse,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create user',
    });
  }
};

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const userList = await User.findAll({
      attributes: { exclude: ['password'] },
      include: [
        { model: Teacher, as: 'teacher' },
        { model: Student, as: 'student' },
      ],
    });

    res.json({
      success: true,
      data: userList,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch users',
    });
  }
};

const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = userIdSchema.parse(req.params);

    const foundUser = await User.findByPk(id, {
      attributes: { exclude: ['password'] },
      include: [
        { model: Teacher, as: 'teacher' },
        { model: Student, as: 'student' },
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to fetch user',
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = userIdSchema.parse(req.params);
    const updateData = updateUserSchema.parse(req.body);

    const existingUser = await User.findByPk(id);
    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    await existingUser.update(updateData);

    const { password, ...userResponse } = existingUser.toJSON();
    res.json({
      success: true,
      data: userResponse,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update user',
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = userIdSchema.parse(req.params);

    const userToDelete = await User.findByPk(id);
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
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to delete user',
    });
  }
};

export { createUser, getAllUsers, getUserById, updateUser, deleteUser };