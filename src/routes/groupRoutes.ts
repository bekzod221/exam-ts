import { Router } from 'express';
import {
  createGroup,
  getAllGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
} from '../controllers/groupController';

const groupRouter = Router();

groupRouter.post('/', createGroup);
groupRouter.get('/', getAllGroups);
groupRouter.get('/:id', getGroupById);
groupRouter.put('/:id', updateGroup);
groupRouter.delete('/:id', deleteGroup);

export default groupRouter;