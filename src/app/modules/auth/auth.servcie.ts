import bcrypt from 'bcrypt'
import jwt, { SignOptions } from 'jsonwebtoken'
import crypto from 'crypto'
import { sendEmail } from '@/app/services/email.service'
import {
  emailUniquenessPayload,
  loginMetaProps,
  loginProps,
  otpVerificationProps,
  RefreshTokenRotationProps,
  registrationPayload,
  sendVerficationCodeAgainProps,
} from './auth.type'
import { verificationEmailTemplate } from '@/templates/email'
import { CustomError } from '@/utils'
import { EMAIL_SUBJECTS } from './auth.constants'
import {
  COOKIE_MAX_AGE,
  JWT_ACCESS_TOKEN_EXPIRY,
  JWT_SECRET,
} from '@/constants'
import { authRepo } from './auth.repository'

const registration = async ({ payload }: { payload: registrationPayload }) => {
  try {
    const existingUser = await authRepo.findAccountByEmail(payload.email)
    const isExistingUserIsVerified = existingUser?.isVerifiedUser
    if (existingUser && isExistingUserIsVerified) {
      return {
        status: 200,
        success: false,
        message: 'user already exist',
      }
    } else if (existingUser && !isExistingUserIsVerified) {
      const otp = Math.floor(100000 + Math.random() * 9000000)
      const verificationCodeExpiry = new Date(Date.now() + 10 * 60 * 1000)
      await authRepo.updateAccountByEmail(payload.email, {
        verificationCode: otp,
        verificationCodeExpiry,
      })
      const response = await sendEmail({
        to: existingUser?.email,
        subject: EMAIL_SUBJECTS.ACCOUNT_VERIFICATION_CODE,
        html: verificationEmailTemplate({
          fullName: payload.fullName,
          otpNumber: otp,
        }),
      })
      return {
        status: response.statusCode,
        success: response.success,
        message: response.message,
        data: response.data,
        error: response.error,
      }
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10)
    const verificationOTP = Math.floor(100000 + Math.random() * 9000000)
    const verificaionCodeExpiry = new Date(Date.now() + 10 * 60 * 1000)
    await authRepo.createAccount({
      fullName: payload.fullName,
      email: payload.email,
      password: hashedPassword,
      phoneNo: payload.phoneNo,
      profile: payload.profile,
      persona: payload.persona,
      verificationCode: verificationOTP,
      verificationCodeExpiry: verificaionCodeExpiry,
    })
    const response = await sendEmail({
      to: payload.email,
      subject: EMAIL_SUBJECTS.ACCOUNT_VERIFICATION_CODE,
      html: verificationEmailTemplate({
        fullName: payload.fullName,
        otpNumber: verificationOTP,
      }),
    })
    if (!response.success) {
      return {
        status: response.statusCode,
        success: response.success,
        message: response.message,
        data: response.data,
        error: response.error,
      }
    }
    return {
      status: 200,
      success: response.success,
      message:
        'Account created please check your mail to get verification code',
    }
  } catch (error) {
    return {
      success: false,
      message: 'Cannot create user',
      error: error,
    }
  }
}

const emailUniqueness = async ({
  payload,
}: {
  payload: emailUniquenessPayload
}) => {
  try {
    const existingUser = await authRepo.findAccountByEmail(payload.email)
    if (existingUser) {
      return {
        status: 400,
        success: false,
        message: 'Email already exists.',
        isAlready: true,
      }
    }
    return {
      status: 200,
      success: true,
      message: 'Email is available.',
      isAlready: false,
    }
  } catch (error: any) {
    return {
      status: 500,
      success: false,
      message: 'Cannot check email uniqueness',
      error,
    }
  }
}

const sendVerificationCodeAgain = async ({
  payload,
}: {
  payload: sendVerficationCodeAgainProps
}) => {
  const user = await authRepo.findAccountByEmail(payload.email)
  if (!user) {
    throw new CustomError('Please provide email.', 405)
  }

  if (user.verificationCodeExpiry) {
    const codeIssueAt = new Date(
      user.verificationCodeExpiry.getTime() - 10 * 60 * 1000,
    )

    const coolDownEndsAt = new Date(codeIssueAt.getTime() + 1 * 60 * 1000)
    const now = new Date()

    if (now < coolDownEndsAt) {
      const secondsLeft = Math.ceil(
        (coolDownEndsAt.getTime() - now.getTime()) / 1000,
      )
      throw new CustomError(
        `Please wait ${secondsLeft} seconds before requesting a new code`,
        429,
      )
    }
  }
  const newVerificationCode = Math.floor(100000 + Math.random() * 9000000)
  const newVerificationCodeExpiry = new Date(Date.now() + 10 * 60 * 1000)
  await authRepo.updateAccountByEmail(payload.email, {
    verificationCode: newVerificationCode,
    verificationCodeExpiry: newVerificationCodeExpiry,
  })
  const response = await sendEmail({
    to: payload.email,
    subject: EMAIL_SUBJECTS.RETRY_ACCOUNT_VERIFICATION_CODE,
    html: verificationEmailTemplate({
      fullName: user.fullName,
      otpNumber: newVerificationCode,
    }),
  })
  if (!response.success) {
    throw new CustomError('Cannot send verification code.', 405)
  }
  return {
    status: 200,
    message: 'Verification Code sent',
  }
}

const otpVerificationService = async ({
  payload,
}: {
  payload: otpVerificationProps
}) => {
  const user = await authRepo.findAccountByEmail(payload.email)
  if (!user) {
    throw new CustomError('Please signup first.', 400)
  }
  if (
    !user.verificationCodeExpiry ||
    user.verificationCodeExpiry < new Date()
  ) {
    throw new CustomError('Verification Code Expired', 402)
  }
  const userOtp = user.verificationCode
  const receivedOtp = payload.otp
  if (userOtp === receivedOtp) {
    await authRepo.updateAccountByEmail(payload.email, {
      isVerifiedUser: true,
    })
    return {
      status: 200,
      message: 'User Verified Successfully',
    }
  } else {
    return {
      status: 401,
      message: 'Wrong OTP',
    }
  }
}

const loginService = async ({
  payload,
  meta,
}: {
  payload: loginProps
  meta: loginMetaProps
}) => {
  const user = await authRepo.findAccountByEmail(payload.email)
  if (!user) {
    throw new CustomError('User not found', 400)
  }
  if (!user.isVerifiedUser) {
    throw new CustomError('Please verify your account first.', 403)
  }
  const isPasswordMatched = await bcrypt.compare(
    payload.password,
    user.password,
  )
  if (!isPasswordMatched) {
    throw new CustomError('Invalid Password', 400)
  }

  const refreshToken = crypto.randomBytes(64).toString('hex')

  const session = await authRepo.createSession({
    accountId: user.id,
    refreshToken,
    userAgent: meta.userAgent,
    ip: meta.ip,
    expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  })

  const accessToken = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      sessionId: session.id,
    },
    JWT_SECRET,
    {
      expiresIn: JWT_ACCESS_TOKEN_EXPIRY as SignOptions['expiresIn'],
    },
  )

  return {
    accessToken,
    refreshToken,
    userData: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
    },
  }
}

const refreshTokenService = async ({
  incomingRefreshToken,
}: RefreshTokenRotationProps) => {
  const session = await authRepo.findSessionWithAccount(incomingRefreshToken)
  if (!session) {
    throw new CustomError('No Session Found.')
  }

  if (!session.isValid) {
    await authRepo.invalidateAllSessions(session.accountId)
    throw new CustomError('Token reuse detected, login again', 400)
  }
  if (session.expiresAt < new Date()) {
    await authRepo.invalidateSession(session.id)
    throw new CustomError('Token Expired', 400)
  }

  await authRepo.invalidateSession(session.id)

  const newRefreshToken = crypto.randomBytes(64).toString('hex')

  const newSession = await authRepo.createSession({
    accountId: session.account.id,
    refreshToken: newRefreshToken,
    userAgent: session.userAgent,
    ip: session.ip,
    expiresAt: new Date(Date.now() + COOKIE_MAX_AGE),
  })

  const newAccessToken = jwt.sign(
    {
      userId: session.account.id,
      email: session.account.email,
      sessionId: newSession.id,
    },
    JWT_SECRET,
    {
      expiresIn: JWT_ACCESS_TOKEN_EXPIRY as SignOptions['expiresIn'],
    },
  )
  return { accessToken: newAccessToken, refreshToken: newRefreshToken }
}

const logoutService = async ({
  incomingRefreshToken,
}: RefreshTokenRotationProps) => {
  const session = await authRepo.findSessionByRefreshToken(incomingRefreshToken)
  if (!session) {
    throw new CustomError('No session found', 400)
  }
  await authRepo.invalidateSession(session.id)
  return {
    status: 200,
    message: 'Logout successfull.',
  }
}

const logoutAllService = async (userId: number) => {
  await authRepo.invalidateAllSessions(userId)
  return {
    status: 200,
    message: 'Logged out from all devices.',
  }
}

const getMeService = async (userId: number) => {
  const user = await authRepo.findAccountById(userId)
  if (!user) {
    throw new CustomError('Cannot find user', 400)
  }
  const { password, verificationCode, verificationCodeExpiry, ...safeUser } =
    user
  return safeUser
}

const getCurrentSessionService = async (sessionId: number) => {
  const session = await authRepo.getSessionWithSessionId(sessionId)
  if (!session) {
    throw new CustomError('No such session found', 400)
  }
  const { refreshToken, ...safeSession } = session
  return safeSession
}

const getAllCurrentValidSessionsService = async (userId: number) => {
  const sessions = await authRepo.getAllSessionsWithAccountId(userId)
  if (sessions.length === 0) {
    throw new CustomError('No Active Session is available', 400)
  }
  const safeSessions = []
  let count = 0
  while (count < sessions.length) {
    const { refreshToken, ...rest } = sessions[count]
    safeSessions.push(rest)
    count++
  }
  return safeSessions
}

export {
  registration,
  emailUniqueness,
  sendVerificationCodeAgain,
  otpVerificationService,
  loginService,
  refreshTokenService,
  logoutService,
  logoutAllService,
  getMeService,
  getCurrentSessionService,
  getAllCurrentValidSessionsService,
}
