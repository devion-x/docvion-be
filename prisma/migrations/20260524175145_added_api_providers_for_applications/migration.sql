-- CreateEnum
CREATE TYPE "ApiProviders" AS ENUM ('POSTMAN', 'REQUESTLY', 'INSOMNIA', 'BRUNO', 'THUNDER_CLIENT', 'OTHER');

-- AlterTable
ALTER TABLE "Application" ADD COLUMN     "provder" "ApiProviders" NOT NULL DEFAULT 'POSTMAN';
