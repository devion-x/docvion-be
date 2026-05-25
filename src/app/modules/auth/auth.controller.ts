import { Request, response, Response } from 'express'
import { accountSchema } from '@/app/modules/auth'
import {
  emailUniqueness,
  getAllCurrentValidSessionsService,
  getCurrentSessionService,
  getMeService,
  loginService,
  logoutAllService,
  logoutService,
  otpVerificationService,
  refreshTokenService,
  registration,
  sendVerificationCodeAgain,
} from './auth.servcie'
import { emailSchema, loginSchema, otpVerificationSchema } from './auth.schema'
import { ApiError, ApiResponse, wrapCookies } from '@/utils'

const accountRegistration = async (req: Request, res: Response) => {
  try {
    const parsedData = accountSchema.safeParse(req.body)
    if (!parsedData.success) {
      return res.status(401).json({
        success: false,
        message: 'Input validation failed.',
        error: parsedData.error.issues.map((err) => err.message),
      })
    }
    const response = await registration({ payload: parsedData.data })
    return res.status(response.status || 500).json({
      success: response.success,
      message: response.message,
      user: response.data,
    })
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : 'Internal server error'
    res.status(500).json({
      success: false,
      message: errorMessage,
    })
  }
}

const uniqueEmailAccount = async (req: Request, res: Response) => {
  try {
    const parsedData = emailSchema.safeParse(req.body.email)
    if (!parsedData.success) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email',
        error: parsedData.error.issues.map((e) => e.message),
      })
    }

    const response = await emailUniqueness({
      payload: {
        email: parsedData.data,
      },
    })
    return res.status(response.status || 500).json({
      success: response.success,
      message: response.message,
      error: response.error,
      isAlready: response.isAlready,
    })
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : 'Internal Server Error'
    res.status(500).send({
      success: false,
      message: errorMessage,
    })
  }
}

const retryVerificationCode = async (req: Request, res: Response) => {
  try {
    const parsedData = emailSchema.safeParse(req.body.email)
    if (!parsedData.success) {
      const errors = parsedData.error.issues.map((err) => err.message)
      return ApiError(res, 400, 'Validation Error', errors)
    }
    const response = await sendVerificationCodeAgain({
      payload: {
        email: parsedData.data,
      },
    })
    return ApiResponse(res, response.status, response.message)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const otpVerification = async (req: Request, res: Response) => {
  try {
    const parsedData = otpVerificationSchema.safeParse({
      body: req.body,
      params: req.params,
    })
    if (!parsedData.success) {
      const errors = parsedData.error.issues.map((err) => err.message)
      return ApiError(res, 400, 'Validation Error', errors)
    }
    const { body, params } = parsedData.data
    const response = await otpVerificationService({
      payload: {
        otp: params.otp,
        email: body.email,
      },
    })
    return ApiResponse(res, response.status, response.message)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const login = async (req: Request, res: Response) => {
  try {
    const parsedData = loginSchema.safeParse(req.body)
    if (!parsedData.success) {
      const errors = parsedData.error.issues.map((err) => err.message)
      return ApiError(res, 401, 'Validation Error', errors)
    }
    const { email, password } = parsedData.data
    const response = await loginService({
      payload: {
        email: email,
        password: password,
      },
      meta: {
        userAgent: req.headers['user-agent'],
        ip: req.ip ?? req.socket.remoteAddress,
      },
    })

    wrapCookies(res, response.refreshToken)
    return ApiResponse(res, 200, 'Login Successfull', {
      accessToken: response.accessToken,
      userData: response.userData,
    })
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const refreshToken = async (req: Request, res: Response) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken
    if (!incomingRefreshToken) {
      return ApiError(res, 401, 'No Refresh Token Provided')
    }
    const response = await refreshTokenService({ incomingRefreshToken })
    wrapCookies(res, response.refreshToken)
    return ApiResponse(res, 200, 'Token Refreshed', {
      accessToken: response.accessToken,
    })
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const logout = async (req: Request, res: Response) => {
  try {
    const incomingRefreshToken = req.cookies?.refreshToken
    if (!incomingRefreshToken) {
      return ApiError(res, 401, 'No Refresh Token Provided')
    }
    const response = await logoutService({ incomingRefreshToken })
    res.clearCookie('refreshToken')
    return ApiResponse(res, response.status, response.message)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const logoutAll = async (req: Request, res: Response) => {
  try {
    const userId = req.user.userId
    const response = await logoutAllService(userId)
    res.clearCookie('refreshToken')
    return ApiResponse(res, response.status, response.message)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const getMe = async (req: Request, res: Response) => {
  try {
    const userId = req.user.userId
    const response = await getMeService(userId)
    return ApiResponse(res, 200, '', response)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const getCurrentSession = async (req: Request, res: Response) => {
  try {
    const sessionId = req.user.sessionId
    const response = await getCurrentSessionService(sessionId)
    return ApiResponse(res, 200, '', response)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const getAllValidSessions = async (req: Request, res: Response) => {
  try {
    const userId = req.user.userId
    const response = await getAllCurrentValidSessionsService(userId)
    return ApiResponse(res, 200, '', response)
  } catch (error: any) {
    return ApiError(res, error.statusCode ?? 500, error.message)
  }
}

const forgotPassword = async (req: Request, res: Response) => {
  // TODO: write controller + service with template
  try {
  } catch (error) {}
}

export {
  accountRegistration,
  uniqueEmailAccount,
  retryVerificationCode,
  otpVerification,
  login,
  refreshToken,
  logout,
  logoutAll,
  forgotPassword,
  getMe,
  getCurrentSession,
  getAllValidSessions,
}
