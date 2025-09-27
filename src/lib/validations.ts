import { z } from 'zod'

export const transactionSchema = z.object({
  amount: z
    .number({ message: 'Amount is required' })
    .positive('Amount must be positive'),
  description: z
    .string({ message: 'Description is required' })
    .min(1, 'Description is required')
    .max(255, 'Description must be less than 255 characters'),
  category: z
    .string({ message: 'Category is required' })
    .min(1, 'Category is required'),
  type: z.enum(['income', 'expense'], {
    message: 'Type is required',
  }),
  date: z
    .string({ message: 'Date is required' })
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
