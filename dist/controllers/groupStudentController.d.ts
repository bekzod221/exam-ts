import { Request, Response } from 'express';
declare const addStudentToGroup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const removeStudentFromGroup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const getStudentGroups: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const getGroupStudents: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export { addStudentToGroup, removeStudentFromGroup, getStudentGroups, getGroupStudents };
//# sourceMappingURL=groupStudentController.d.ts.map