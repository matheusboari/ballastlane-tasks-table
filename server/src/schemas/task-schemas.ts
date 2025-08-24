import { z } from 'zod';
import { differenceInCalendarDays, parseISO } from 'date-fns';

export const createTaskSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(120, 'Title must have a maximum of 120 characters'),
  description: z.string().optional(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE'], {
    errorMap: () => ({ message: 'Status must be TODO, IN_PROGRESS or DONE' })
  }),
  dueDate: z.string()
    .datetime('Date must be in ISO format')
    .refine((date) => {
      const daysDiff = differenceInCalendarDays(parseISO(date), new Date());
      return daysDiff >= -1;
    }, 'Date cannot be too far in the past (maximum 1 day ago)')
});

export const updateTaskSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .max(120, 'Title must have a maximum of 120 characters')
    .optional(),
  description: z.string().optional(),
  status: z.enum(['TODO', 'IN_PROGRESS', 'DONE'], {
    errorMap: () => ({ message: 'Status must be TODO, IN_PROGRESS or DONE' })
  }).optional(),
  dueDate: z.string()
    .datetime('Date must be in ISO format')
    .refine((date) => {
      const daysDiff = differenceInCalendarDays(parseISO(date), new Date());
      return daysDiff >= -1;
    }, 'Date cannot be too far in the past (maximum 1 day ago)')
    .optional()
});

export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20)
});

export type CreateTaskRequest = z.infer<typeof createTaskSchema>;
export type UpdateTaskRequest = z.infer<typeof updateTaskSchema>;
export type PaginationQuery = z.infer<typeof paginationSchema>;
