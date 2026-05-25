import { authenticate } from '@/app/middlewares'
import express from 'express'
import { applicationController } from './application.controller'

const router = express.Router()

router.post(
  '/create-new',
  authenticate,
  applicationController.createNewApplication,
)

router.get('/applications', authenticate, applicationController.getApplications)

router.get(
  'applications/:appId',
  authenticate,
  applicationController.getApplication,
)

export { router as ApplicationRouter }
