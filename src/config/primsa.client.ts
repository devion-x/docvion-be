import { PrismaPg } from '@prisma/adapter-pg'
import { DATABASE_URL, NODE_ENV, SERVER_ENV } from '@/constants'
import { PrismaClient } from '../../generated/prisma/index.js'

declare global {
  var prisma: PrismaClient | undefined
}

const createPrismaClient = () => {
  const connectionString = DATABASE_URL
  if (!connectionString) {
    throw new Error('DATABASE_URL not found.')
  }
  const adapter = new PrismaPg({ connectionString })
  return new PrismaClient({ adapter })
}

const prisma = global.prisma ?? createPrismaClient()

const isProduction = NODE_ENV === SERVER_ENV.PRODUCTION

if (!isProduction) {
  global.prisma = prisma
}

export { prisma }
