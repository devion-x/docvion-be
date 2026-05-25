export interface registrationPayload {
  fullName: string
  email: string
  password: string
  persona: string
  phoneNo?: string
  profile?: string
}

export interface emailUniquenessPayload {
  email: string
}

export interface sendVerficationCodeAgainProps {
  email: string
}

export interface otpVerificationProps {
  otp: number
  email: string
}

export interface loginProps {
  email: string
  password: string
}

export interface loginMetaProps {
  userAgent: string | undefined
  ip: string | undefined
}

export interface RefreshTokenRotationProps {
  incomingRefreshToken: string
}
