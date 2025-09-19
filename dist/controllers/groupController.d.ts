import { Request, Response } from 'express';
declare const createGroup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const getAllGroups: (req: Request, res: Response) => Promise<void>;
declare const getGroupById: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const updateGroup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const deleteGroup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export { createGroup, getAllGroups, getGroupById, updateGroup, deleteGroup };
//# sourceMappingURL=groupController.d.ts.map