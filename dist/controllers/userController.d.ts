import { Request, Response } from 'express';
declare const createUser: (req: Request, res: Response) => Promise<void>;
declare const getAllUsers: (req: Request, res: Response) => Promise<void>;
declare const getUserById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const updateUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const deleteUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export { createUser, getAllUsers, getUserById, updateUser, deleteUser };
//# sourceMappingURL=userController.d.ts.map