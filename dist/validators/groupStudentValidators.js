"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeStudentFromGroupSchema = exports.addStudentToGroupSchema = void 0;
const zod_1 = require("zod");
const studentGroupAssignmentValidation = zod_1.z.object({
    student_id: zod_1.z.number().int().positive('Student ID must be a positive integer'),
    group_id: zod_1.z.number().int().positive('Group ID must be a positive integer')
});
exports.addStudentToGroupSchema = studentGroupAssignmentValidation;
const studentGroupRemovalValidation = zod_1.z.object({
    student_id: zod_1.z.number().int().positive('Student ID must be a positive integer'),
    group_id: zod_1.z.number().int().positive('Group ID must be a positive integer')
});
exports.removeStudentFromGroupSchema = studentGroupRemovalValidation;
//# sourceMappingURL=groupStudentValidators.js.map