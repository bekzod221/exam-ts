import { Router } from 'express';
import {
  addStudentToGroup,
  removeStudentFromGroup,
  getStudentGroups,
  getGroupStudents,
} from '../controllers/groupStudentController';

const groupStudentRouter = Router();

groupStudentRouter.post('/add', addStudentToGroup);
groupStudentRouter.post('/remove', removeStudentFromGroup);
groupStudentRouter.get('/student/:studentId', getStudentGroups);
groupStudentRouter.get('/group/:groupId', getGroupStudents);

export default groupStudentRouter;