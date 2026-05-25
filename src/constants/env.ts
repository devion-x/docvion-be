import dotenv from 'dotenv'

dotenv.config()

const requireEnv = (key: string): string => {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Missing Key: ${key}`)
  }
  return value
}

const PORT = process.env.PORT

const DATABASE_URL = process.env.DATABASE_URL

const NODE_ENV = process.env.NODE_ENV

const RATE_LIMIT = process.env.RATE_LIMIT

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN

const ALLOWED_ORIGIN_PROD = process.env.ALLOWED_ORIGIN_PROD

const RESEND_API_KEY = process.env.RESEND_API_KEY

const JWT_SECRET = requireEnv('JWT_SECRET')

const JWT_ACCESS_TOKEN_EXPIRY = requireEnv('JWT_ACCESS_TOKEN_EXPIRY')

export {
  PORT,
  NODE_ENV,
  DATABASE_URL,
  RATE_LIMIT,
  ALLOWED_ORIGIN,
  ALLOWED_ORIGIN_PROD,
  RESEND_API_KEY,
  JWT_SECRET,
  JWT_ACCESS_TOKEN_EXPIRY,
}
