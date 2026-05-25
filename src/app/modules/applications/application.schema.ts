import * as z from 'zod'
import { API_PROVIDERS } from './application.constants'

const applicationSchema = z.object({
  applicationName: z.string().min(3, {
    message: 'Application Name must be atleast 3 characters long.',
  }),
  provider: z.enum(Object.values(API_PROVIDERS)).default(API_PROVIDERS.POSTMAN),
})

const getApplicationSchema = z.object({
  params: z.object({
    appId: z.number(),
  }),
})

export { applicationSchema, getApplicationSchema }
