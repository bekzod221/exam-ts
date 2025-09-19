import { z } from 'zod';
declare const newUserValidation: z.ZodObject<{
    first_name: z.ZodString;
    last_name: z.ZodString;
    password: z.ZodString;
    contact: z.ZodString;
    roles: z.ZodUnion<[z.ZodLiteral<1>, z.ZodLiteral<2>]>;
}, "strip", z.ZodTypeAny, {
    first_name: string;
    last_name: string;
    password: string;
    contact: string;
    roles: 1 | 2;
}, {
    first_name: string;
    last_name: string;
    password: string;
    contact: string;
    roles: 1 | 2;
}>;
declare const userUpdateValidation: z.ZodObject<{
    first_name: z.ZodOptional<z.ZodString>;
    last_name: z.ZodOptional<z.ZodString>;
    password: z.ZodOptional<z.ZodString>;
    contact: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    first_name?: string | undefined;
    last_name?: string | undefined;
    password?: string | undefined;
    contact?: string | undefined;
}, {
    first_name?: string | undefined;
    last_name?: string | undefined;
    password?: string | undefined;
    contact?: string | undefined;
}>;
declare const userIdentifierValidation: z.ZodObject<{
    id: z.ZodEffects<z.ZodString, number, string>;
}, "strip", z.ZodTypeAny, {
    id: number;
}, {
    id: string;
}>;
export { newUserValidation as createUserSchema, userUpdateValidation as updateUserSchema, userIdentifierValidation as userIdSchema };
//# sourceMappingURL=userValidators.d.ts.map