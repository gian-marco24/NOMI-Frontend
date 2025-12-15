import { z } from 'zod';

export const checkoutSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Número de teléfono inválido (mínimo 10 dígitos)'),
  address: z.string().optional(),
  apartment: z.string().optional(),
  zipcode: z.string().optional(),
  notes: z.string().optional(),
  deliveryType: z.enum(['delivery', 'pickup']),
}).superRefine((data, ctx) => {
  if (data.deliveryType === 'delivery') {
    if (!data.address || data.address.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'La dirección es requerida para envíos',
        path: ['address'],
      });
    }
    if (!data.zipcode || data.zipcode.trim() === '') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'El código postal es requerido para envíos',
        path: ['zipcode'],
      });
    }
  }
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
