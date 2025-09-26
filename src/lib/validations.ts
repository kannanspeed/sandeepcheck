import { z } from 'zod'

export const transactionSchema = z.object({
  amount: z
    .number({ required_error: 'Amount is required' })
    .positive('Amount must be positive'),
  description: z
    .string({ required_error: 'Description is required' })
    .min(1, 'Description is required')
    .max(255, 'Description must be less than 255 characters'),
  category: z
    .string({ required_error: 'Category is required' })
    .min(1, 'Category is required'),
  type: z.enum(['income', 'expense'], {
    required_error: 'Type is required',
  }),
  date: z
    .string({ required_error: 'Date is required' })
    .min(1, 'Date is required'),
})

export const userSettingsSchema = z.object({
  full_name: z
    .string()
    .min(1, 'Full name is required')
    .max(100, 'Full name must be less than 100 characters')
    .optional(),
  email: z
    .string()
    .email('Invalid email address')
    .optional(),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
export type UserSettingsData = z.infer<typeof userSettingsSchema>
