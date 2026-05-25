const SERVER_ENV = {
  PRODUCTION: 'production',
  DEV: 'dev',
  SAT: 'sat',
}

const MORGAN_MODES = {
  COMBINED: 'combined',
  DEV: 'dev',
}

const LIMITER_TIME = 15 * 60 * 1000

const RATE_LIMIT_MESSAGE =
  'Too many requests cannot manage these at the same time.'

const RESEND_DOMAIN_PROD = 'www.devdoc.com'

const RESEND_DOMAIN_DEV = 'Acme <onboarding@resend.dev>'

const RESEND_RECEIVER = 'alihassan26032004@gmail.com'

const COOKIE_MAX_AGE = 2 * 24 * 60 * 60 * 1000

const COOKIE_SAME_SITE = 'strict'

export {
  SERVER_ENV,
  MORGAN_MODES,
  LIMITER_TIME,
  RATE_LIMIT_MESSAGE,
  RESEND_DOMAIN_PROD,
  RESEND_DOMAIN_DEV,
  RESEND_RECEIVER,
  COOKIE_MAX_AGE,
  COOKIE_SAME_SITE,
}
