import {
  COOKIE_MAX_AGE,
  COOKIE_SAME_SITE,
  NODE_ENV,
  SERVER_ENV,
} from '@/constants'
import { Response } from 'express'

const isProduction = NODE_ENV === SERVER_ENV.PRODUCTION

const wrapCookies = (res: Response, refreshToken: string) => {
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: COOKIE_SAME_SITE,
    maxAge: COOKIE_MAX_AGE,
  })
}

export { wrapCookies }
