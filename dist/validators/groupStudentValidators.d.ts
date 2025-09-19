import { z } from 'zod';
declare const studentGroupAssignmentValidation: z.ZodObject<{
    student_id: z.ZodNumber;
    group_id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    student_id: number;
    group_id: number;
}, {
    student_id: number;
    group_id: number;
}>;
declare const studentGroupRemovalValidation: z.ZodObject<{
    student_id: z.ZodNumber;
    group_id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    student_id: number;
    group_id: number;
}, {
    student_id: number;
    group_id: number;
}>;
export { studentGroupAssignmentValidation as addStudentToGroupSchema, studentGroupRemovalValidation as removeStudentFromGroupSchema };
//# sourceMappingURL=groupStudentValidators.d.ts.map