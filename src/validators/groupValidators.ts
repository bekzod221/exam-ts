import { z } from 'zod';

const newGroupValidation = z.object({
  group_name: z.string().min(1, 'Group name is required'),
  teacher_id: z.number().int().positive('Teacher ID must be a positive integer')
});

const groupUpdateValidation = z.object({
  group_name: z.string().min(1, 'Group name is required').optional(),
  teacher_id: z.number().int().positive('Teacher ID must be a positive integer').optional()
});

const groupIdentifierValidation = z.object({
  id: z.string().transform((val) => {
    const num = parseInt(val);
    if (isNaN(num)) throw new Error('Invalid group ID');
    return num;
  })
});

export { newGroupValidation as createGroupSchema, groupUpdateValidation as updateGroupSchema, groupIdentifierValidation as groupIdSchema };
