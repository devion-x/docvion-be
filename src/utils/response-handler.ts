import { Response } from 'express'

const ApiResponse = (
  res: Response,
  statusCode: number,
  message: string,
  data?: any,
) => {
  return res.status(statusCode).json({
    success: true,
    message: message,
    data: data,
  })
}

export { ApiResponse }
