import { z } from 'zod';
declare const newGroupValidation: z.ZodObject<{
    group_name: z.ZodString;
    teacher_id: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    group_name: string;
    teacher_id: number;
}, {
    group_name: string;
    teacher_id: number;
}>;
declare const groupUpdateValidation: z.ZodObject<{
    group_name: z.ZodOptional<z.ZodString>;
    teacher_id: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    group_name?: string | undefined;
    teacher_id?: number | undefined;
}, {
    group_name?: string | undefined;
    teacher_id?: number | undefined;
}>;
declare const groupIdentifierValidation: z.ZodObject<{
    id: z.ZodEffects<z.ZodString, number, string>;
}, "strip", z.ZodTypeAny, {
    id: number;
}, {
    id: string;
}>;
export { newGroupValidation as createGroupSchema, groupUpdateValidation as updateGroupSchema, groupIdentifierValidation as groupIdSchema };
//# sourceMappingURL=groupValidators.d.ts.map