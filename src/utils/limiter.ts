import rateLimit from 'express-rate-limit'
import {
  LIMITER_TIME,
  NODE_ENV,
  RATE_LIMIT_MESSAGE,
  SERVER_ENV,
} from '../constants/index.js'

const isProduction = NODE_ENV === SERVER_ENV.PRODUCTION

const rateLimiter = rateLimit({
  windowMs: LIMITER_TIME,
  max: isProduction ? 5 : 10,
  legacyHeaders: false,
  standardHeaders: true,
  message: RATE_LIMIT_MESSAGE,
})

export { rateLimiter }
