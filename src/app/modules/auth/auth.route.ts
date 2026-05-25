import express from 'express'
import {
  accountRegistration,
  forgotPassword,
  getAllValidSessions,
  getCurrentSession,
  getMe,
  login,
  logout,
  logoutAll,
  otpVerification,
  refreshToken,
  retryVerificationCode,
  uniqueEmailAccount,
} from './auth.controller'
import { authenticate } from '@/app/middlewares'

const router = express.Router()

router.post('/account/register', accountRegistration)

router.post('/account/unique-email', uniqueEmailAccount)

router.post('/account/retry-code', retryVerificationCode)

router.post('/account/verify-otp/:otp', otpVerification)

router.post('/account/login', login)

router.post('/account/refresh-token', refreshToken)

router.post('/account/logout', logout)

router.post('/account/logout-all', logoutAll)

router.post('/account/forgot-password', forgotPassword)

router.get('/account/get-me', authenticate, getMe)

router.get('/account/get-current-session', authenticate, getCurrentSession)

router.get('/account/get-all-valid-sessions', authenticate, getAllValidSessions)

export { router as AuthRouter }
