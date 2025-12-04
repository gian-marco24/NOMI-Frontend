import { z } from 'zod'

export const registerSchema = z.object({
  username: z.string().min(3, 'Al menos 3 caracteres').max(30, 'Hasta 30 caracteres'),
  email: z.string().min(1, 'El correo es obligatorio').email('Formato de correo no válido'),
  password: z.string().min(6, 'Mínimo de 6 caracteres').max(30, 'Máximo de 30 caracteres'),
  confirmPassword: z.string().min(1, 'Confirma tu contraseña').max(30, 'Máximo de 30 caracteres'),
  terms: z.boolean().refine(val => val === true, 'Debes aceptar los términos')
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"]
})

export type RegisterSchema = z.infer<typeof registerSchema>