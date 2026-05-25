import { prisma } from '@/config'
import { API_PROVIDER_TYPE } from './application.constants'

const getAccountWithAccountId = async (accountId: number) => {
  return await prisma?.account.findUnique({
    where: {
      id: accountId,
    },
  })
}

const decrementAppLimit = async (accountId: number) => {
  return await prisma.account.update({
    where: {
      id: accountId,
    },
    data: {
      appLimit: {
        decrement: 1,
      },
    },
  })
}

const createNewApplication = async (data: {
  applicationName: string
  accountId: number
  appId: number
  apiKey: string
  isFree: boolean
  provider: API_PROVIDER_TYPE
  appLimitRequestsDocs: number
  remainingAppLimitDocs: number
  isConnectedToRequestly: boolean
  isActive: boolean
}) => {
  return await prisma.application.create({
    data,
  })
}

const getApplicationsWithAccountId = async (accountId: number) => {
  return await prisma.application.findMany({
    where: {
      accountId,
    },
  })
}

const getApplicationWithAppId = async (appId: number) => {
  return await prisma.application.findUnique({
    where: {
      id: appId,
    },
  })
}

const authRepo = {
  getAccountWithAccountId,
  createNewApplication,
  getApplicationsWithAccountId,
  decrementAppLimit,
  getApplicationWithAppId,
}

export { authRepo }
