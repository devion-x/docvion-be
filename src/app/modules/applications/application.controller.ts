import { Request, Response } from 'express'
import { applicationSchema, getApplicationSchema } from './application.schema'
import { ApiError, ApiResponse } from '@/utils'
import { applicationService } from './application.service'

const applicationController = {
  createNewApplication: async (req: Request, res: Response) => {
    try {
      const parsedData = applicationSchema.safeParse(req.body)
      if (!parsedData.success) {
        const errors = parsedData.error.issues.map((err) => err.message)
        return ApiError(res, 405, 'Validation Error', errors)
      }
      const { applicationName, provider } = parsedData.data
      const accountId = req.user.userId
      const response = await applicationService.createNewApplication({
        payload: {
          applicationName,
          provider,
          accountId,
        },
      })
      return ApiResponse(res, 200, 'Application Created', response)
    } catch (error: any) {
      return ApiError(res, error.statusCode ?? 500, error.message)
    }
  },

  getApplications: async (req: Request, res: Response) => {
    try {
      const accountId = req.user.userId
      const response = await applicationService.getAllAplications(accountId)
      return ApiResponse(res, 200, 'Applications Data:', response)
    } catch (error: any) {
      return ApiError(res, error.status ?? 500, error.message)
    }
  },

  getApplication: async (req: Request, res: Response) => {
    try {
      const parsedData = getApplicationSchema.safeParse(req.params)
      const accountId = req.user.userId
      if (!parsedData.success) {
        const errors = parsedData.error.issues.map((err) => err.message)
        return ApiError(res, 401, 'Validation Error', errors)
      }
      const { params } = parsedData.data
      const response = await applicationService.getApplicationWithAppId({
        payload: {
          appId: params.appId,
          accountId,
        },
      })
      return ApiResponse(res, 200, 'Application data', response)
    } catch (error: any) {
      return ApiError(res, error.statusCode ?? 500, error.message)
    }
  },
}

export { applicationController }
