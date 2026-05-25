import { API_PROVIDER_TYPE } from './application.constants'

export interface createNewApplicationServiceProps {
  applicationName: string
  provider: API_PROVIDER_TYPE
  accountId: number
}

export interface getApplicationWithAppIdProps {
  appId: number
  accountId: number
}
