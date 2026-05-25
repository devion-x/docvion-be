import { NODE_ENV, SERVER_ENV } from '@/constants'
import express from 'express'
const isProduction = NODE_ENV === SERVER_ENV.PRODUCTION

const errorHandler = (
  err: Error,
  req: express.Request,
  res: express.Response,
  next: express.NextFunction,
) => {
  res.status(500).json({
    message: isProduction ? 'Internal Server error' : err?.message,
  })
}

export { errorHandler }
