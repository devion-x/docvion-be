import { Response } from 'express'

const ApiError = (
  res: Response,
  statusCode: number,
  errorMessage: string,
  errors?: string[] | object[],
) => {
  return res.status(statusCode).json({
    success: false,
    message: errorMessage,
    ...(errors ? { errors } : {}),
  })
}

export { ApiError }
