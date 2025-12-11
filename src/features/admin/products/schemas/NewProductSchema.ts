import z from 'zod'

export const newProductSchema = z.object({
  name: z.string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres")
    .trim(),

  category: z.enum(['Desayunos', 'Almuerzos', 'Cafetería', 'Postres', 'Bebidas', 'Snacks'], 'Debe ingresar alguna categoria'),

  description: z.string()
    .min(5, 'La descripción debe tener al menos 5 caracteres')
    .max(500, 'La descripción no puede exceder 500 caracteres')
    .trim(),

  price: z.number('Debe ingresar el precio del producto')
    .positive("El precio debe ser mayor a 0")
    .multipleOf(0.01, "El precio debe tener máximo 2 decimales"),

  stock: z.number('Debe ingresar el stock del producto')
    .int("El stock debe ser un número entero")
    .nonnegative("El stock no puede ser negativo"),

  prepTime: z.string()
    .regex(/^\d{1,3}-\d{1,3}\smin$/, "Formato inválido. Usa: XX-XX min")
    .or(z.literal('')),

  badge: z.enum(['popular', 'nuevo', 'recomendado', 'rapido']).nullable(),

  active: z.boolean().default(true).optional(),

  image: z.union([
    z.instanceof(File, { message: "Debe ser un archivo válido" }),
    z.string().emoji("Debe ser un emoji válido"),
    z.string().url({ message: 'Debe ser una URL válida' })
  ])
})

export type NewProductType = z.infer<typeof newProductSchema>