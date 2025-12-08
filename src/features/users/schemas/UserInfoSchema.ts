import { z } from 'zod'

export const userInfoSchema = z.object({
  username: z
    .string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres'),
  phone: z.string(),
  address: z.string()
})

export type UserInfoSchema = z.infer<typeof userInfoSchema>