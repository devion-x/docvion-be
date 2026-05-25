import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '@/constants'
import { JwtPayload } from '@/types'
import { ApiError } from '@/utils'
import { NextFunction, Request, Response } from 'express'

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const { JsonWebTokenError, TokenExpiredError } = jwt
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer')) {
      return ApiError(res, 401, 'Please login first')
    }
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload
    req.user = decoded
    next()
  } catch (error: any) {
    if (error instanceof TokenExpiredError) {
      return ApiError(res, 401, 'Token Expired, Please login.')
    }
    if (error instanceof JsonWebTokenError) {
      return ApiError(res, 401, 'Token Expired, Please login.')
    }
    return ApiError(res, 500, 'Internal Server Error')
  }
}

export { authenticate }
