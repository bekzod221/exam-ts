import { z } from 'zod';

const newUserValidation = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  contact: z.string().min(1, 'Contact is required'),
  roles: z.union([z.literal(1), z.literal(2)], {
    errorMap: () => ({ message: 'Role must be 1 (Teacher) or 2 (Student)' })
  })
});

const userUpdateValidation = z.object({
  first_name: z.string().min(1, 'First name is required').optional(),
  last_name: z.string().min(1, 'Last name is required').optional(),
  password: z.string().min(6, 'Password must be at least 6 characters').optional(),
  contact: z.string().min(1, 'Contact is required').optional()
});

const userIdentifierValidation = z.object({
  id: z.string().transform((val) => {
    const num = parseInt(val);
    if (isNaN(num)) throw new Error('Invalid user ID');
    return num;
  })
});

export { newUserValidation as createUserSchema, userUpdateValidation as updateUserSchema, userIdentifierValidation as userIdSchema };
