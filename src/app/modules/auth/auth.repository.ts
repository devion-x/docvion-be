import { prisma } from '@/config'

const findAccountByEmail = async (email: string) => {
  return await prisma.account.findUnique({
    where: { email },
  })
}

const updateAccountByEmail = async (
  email: string,
  data: Partial<{
    verificationCode: number
    verificationCodeExpiry: Date
    isVerifiedUser: boolean
  }>,
) => {
  return await prisma.account.update({
    where: { email },
    data,
  })
}

const createAccount = async (data: {
  fullName: string
  email: string
  password: string
  phoneNo: string | undefined
  profile: string | undefined
  persona: string
  verificationCode: number
  verificationCodeExpiry: Date
}) => {
  return await prisma.account.create({
    data,
  })
}

const createSession = async (data: {
  accountId: number
  refreshToken: string
  userAgent: string | null | undefined
  ip: string | null | undefined
  expiresAt: Date
}) => {
  return await prisma.session.create({ data })
}

const findSessionByRefreshToken = async (refreshToken: string) => {
  return await prisma.session.findUnique({
    where: { refreshToken },
  })
}

const findSessionWithAccount = async (refreshToken: string) => {
  return await prisma.session.findUnique({
    where: { refreshToken },
    include: { account: true },
  })
}

const invalidateAllSessions = async (accountId: number) => {
  return await prisma.session.updateMany({
    where: { accountId },
    data: {
      isValid: false,
    },
  })
}

const invalidateSession = async (id: number) => {
  return await prisma.session.update({
    where: { id },
    data: {
      isValid: false,
    },
  })
}

const findAccountById = async (id: number) => {
  return await prisma.account.findUnique({
    where: {
      id,
    },
  })
}

const getSessionWithSessionId = async (sessionId: number) => {
  return await prisma.session.findUnique({
    where: {
      id: sessionId,
    },
  })
}

const getAllSessionsWithAccountId = async (accountId: number) => {
  return await prisma.session.findMany({
    where: {
      accountId,
    },
  })
}

const authRepo = {
  findAccountByEmail,
  updateAccountByEmail,
  createAccount,
  createSession,
  findSessionByRefreshToken,
  invalidateAllSessions,
  invalidateSession,
  findSessionWithAccount,
  findAccountById,
  getSessionWithSessionId,
  getAllSessionsWithAccountId,
}

export { authRepo }
