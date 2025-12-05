import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(1, 'El correo es obligatorio').email('Formato de correo no válido'),
  password: z.string().min(6, 'Mínimo de 6 caracteres').max(30, 'Máximo de 30 caracteres'),
  remind: z.boolean()
})

export type LoginSchema = z.infer<typeof loginSchema>