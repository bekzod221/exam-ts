"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userIdSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
const newUserValidation = zod_1.z.object({
    first_name: zod_1.z.string().min(1, 'First name is required'),
    last_name: zod_1.z.string().min(1, 'Last name is required'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters'),
    contact: zod_1.z.string().min(1, 'Contact is required'),
    roles: zod_1.z.union([zod_1.z.literal(1), zod_1.z.literal(2)], {
        errorMap: () => ({ message: 'Role must be 1 (Teacher) or 2 (Student)' })
    })
});
exports.createUserSchema = newUserValidation;
const userUpdateValidation = zod_1.z.object({
    first_name: zod_1.z.string().min(1, 'First name is required').optional(),
    last_name: zod_1.z.string().min(1, 'Last name is required').optional(),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters').optional(),
    contact: zod_1.z.string().min(1, 'Contact is required').optional()
});
exports.updateUserSchema = userUpdateValidation;
const userIdentifierValidation = zod_1.z.object({
    id: zod_1.z.string().transform((val) => {
        const num = parseInt(val);
        if (isNaN(num))
            throw new Error('Invalid user ID');
        return num;
    })
});
exports.userIdSchema = userIdentifierValidation;
//# sourceMappingURL=userValidators.js.map