import z from 'zod'
import { Persona } from '@/app/modules/auth'

const fullNameSchema = z.string().min(3, {
  message: 'Full Name should be atleast 3 characters long.',
})
const emailSchema = z.string().email()
const passwordSchema = z.string().min(3, {
  message: 'Password must be 3 characters long',
})
const personaSchema = z.enum(Object.values(Persona)).default(Persona.COMPANY)
const phoneNumberSchema = z.string().optional()
const profileSchema = z.string().optional()

const accountSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  password: passwordSchema,
  persona: personaSchema,
  phoneNo: phoneNumberSchema,
  profile: profileSchema,
})

const otpVerificationSchema = z.object({
  params: z.object({
    otp: z.coerce.number(),
  }),
  body: z.object({
    email: emailSchema,
  }),
})

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export { accountSchema, emailSchema, otpVerificationSchema, loginSchema }
