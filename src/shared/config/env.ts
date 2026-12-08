import { z } from 'zod'

const schema = z.object({
  /** Endereço público do site: base das URLs de compartilhamento. Lido no build. */
  NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
  NEXT_PUBLIC_API_URL: z.url().default('http://localhost:3000'),
})

/** Cada NEXT_PUBLIC_* precisa ser lida literalmente para o Next inlinar no client. */
export const env = schema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
})
