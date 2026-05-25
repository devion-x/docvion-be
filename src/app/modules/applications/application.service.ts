import { CustomError } from '@/utils'
import {
  APPLICATION_APP_ID_RANGE,
  FREE_APPLICATION_DOCS_LIMIT,
  PAID_APPLICATION_DOCS_LIMIT,
  PROVIDER_INSTRUCTIONS,
} from './application.constants'
import { authRepo } from './application.repository'
import {
  createNewApplicationServiceProps,
  getApplicationWithAppIdProps,
} from './application.type'
import crypto from 'crypto'
import { generateProviderScript } from './application.utils'

const applicationService = {
  createNewApplication: async ({
    payload,
  }: {
    payload: createNewApplicationServiceProps
  }) => {
    const appId = Math.floor(Math.random() * APPLICATION_APP_ID_RANGE)
    const appSecret = crypto.randomBytes(64).toString('hex')
    const account = await authRepo.getAccountWithAccountId(payload.accountId)
    if (!account) {
      throw new CustomError('Account not found.', 404)
    }
    if (account.appLimit <= 0) {
      throw new CustomError('App limit reached, please update your plan', 404)
    }
    const isUserPaid = account.isPaidUser
    const docsLimit = isUserPaid
      ? PAID_APPLICATION_DOCS_LIMIT
      : FREE_APPLICATION_DOCS_LIMIT
    await authRepo.createNewApplication({
      applicationName: payload.applicationName,
      accountId: payload.accountId,
      appId,
      apiKey: appSecret,
      isFree: !isUserPaid,
      provider: payload.provider,
      appLimitRequestsDocs: docsLimit,
      remainingAppLimitDocs: docsLimit,
      isConnectedToRequestly: false,
      isActive: true,
    })
    await authRepo.decrementAppLimit(payload.accountId)
    const script = generateProviderScript(payload.provider, appId, appSecret)
    const instructions = PROVIDER_INSTRUCTIONS[payload.provider]
    return {
      data: {
        appId,
        appSecret,
        provider: payload.provider,
        instructions: instructions.steps,
        script,
      },
    }
  },

  getAllAplications: async (accountId: number) => {
    const account = authRepo.getAccountWithAccountId(accountId)
    if (!account) {
      throw new CustomError('Account not found.', 404)
    }
    const applications = await authRepo.getApplicationsWithAccountId(accountId)
    let safeApplications = []
    let count = 0
    while (count < applications.length) {
      const { apiKey, ...rest } = applications[count]
      safeApplications.push(rest)
      count++
    }
    if (applications.length <= 0) {
      throw new CustomError('There are no applications created.', 404)
    }
    return {
      applications: safeApplications,
      applicationCount: count,
    }
  },

  getApplicationWithAppId: async ({
    payload,
  }: {
    payload: getApplicationWithAppIdProps
  }) => {
    const account = await authRepo.getAccountWithAccountId(payload.accountId)
    if (!account) {
      throw new CustomError('No Account found', 404)
    }
    const application = await authRepo.getApplicationWithAppId(payload.appId)
    if (!application) {
      throw new CustomError('Application not found', 404)
    }
    const { apiKey, ...safeApp } = application
    return {
      application: safeApp,
    }
  },
}

export { applicationService }
