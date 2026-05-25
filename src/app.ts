import express from 'express'
import cors from 'cors'
import hpp from 'hpp'
import morgan from 'morgan'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import {
  ALLOWED_ORIGIN,
  ALLOWED_ORIGIN_PROD,
  MORGAN_MODES,
  NODE_ENV,
  SERVER_ENV,
} from '@/constants'
import { rateLimiter } from '@/utils'
import { centralRouter } from '@/routes'
import { errorHandler, notFoundHandler } from './app/middlewares'

const isProduction = NODE_ENV === SERVER_ENV.PRODUCTION
const app = express()
app.use(hpp())
app.use(express.json())
app.use(cookieParser())
app.use(
  cors({
    origin: isProduction ? ALLOWED_ORIGIN_PROD : ALLOWED_ORIGIN,
    credentials: true,
  }),
)
app.use(rateLimiter)
if (isProduction) {
  app.use(helmet())
}
app.use(morgan(isProduction ? MORGAN_MODES.COMBINED : MORGAN_MODES.DEV))
app.use('/api', centralRouter)
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You got the srver',
  })
})

app.use(errorHandler)
app.use(notFoundHandler)

export default app
