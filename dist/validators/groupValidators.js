"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupIdSchema = exports.updateGroupSchema = exports.createGroupSchema = void 0;
const zod_1 = require("zod");
const newGroupValidation = zod_1.z.object({
    group_name: zod_1.z.string().min(1, 'Group name is required'),
    teacher_id: zod_1.z.number().int().positive('Teacher ID must be a positive integer')
});
exports.createGroupSchema = newGroupValidation;
const groupUpdateValidation = zod_1.z.object({
    group_name: zod_1.z.string().min(1, 'Group name is required').optional(),
    teacher_id: zod_1.z.number().int().positive('Teacher ID must be a positive integer').optional()
});
exports.updateGroupSchema = groupUpdateValidation;
const groupIdentifierValidation = zod_1.z.object({
    id: zod_1.z.string().transform((val) => {
        const num = parseInt(val);
        if (isNaN(num))
            throw new Error('Invalid group ID');
        return num;
    })
});
exports.groupIdSchema = groupIdentifierValidation;
//# sourceMappingURL=groupValidators.js.map