import express from 'express'
import { AuthRouter } from '@/app/modules/auth'
import { ApplicationRouter } from '@/app/modules/applications'

const router = express.Router()

router.use('/auth', AuthRouter)

router.use('/app', ApplicationRouter)

export { router as centralRouter }
