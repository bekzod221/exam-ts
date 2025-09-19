import { z } from 'zod';

const studentGroupAssignmentValidation = z.object({
  student_id: z.number().int().positive('Student ID must be a positive integer'),
  group_id: z.number().int().positive('Group ID must be a positive integer')
});

const studentGroupRemovalValidation = z.object({
  student_id: z.number().int().positive('Student ID must be a positive integer'),
  group_id: z.number().int().positive('Group ID must be a positive integer')
});

export { studentGroupAssignmentValidation as addStudentToGroupSchema, studentGroupRemovalValidation as removeStudentFromGroupSchema };
