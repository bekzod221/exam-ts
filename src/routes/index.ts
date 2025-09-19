import { Router } from 'express';
import userRouter from './userRoutes';
import groupRouter from './groupRoutes';
import groupStudentRouter from './groupStudentRoutes';

const mainRouter = Router();

mainRouter.use('/users', userRouter);
mainRouter.use('/groups', groupRouter);
mainRouter.use('/group-students', groupStudentRouter);

export default mainRouter;