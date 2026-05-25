/*
  Warnings:

  - The primary key for the `Account` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Account` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `AppAnalytics` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `AppAnalytics` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Application` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Application` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Doc` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Doc` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `PaymentHistory` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `PaymentHistory` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Plan` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Plan` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `RequestlyEventLog` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `RequestlyEventLog` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `applicationId` column on the `RequestlyEventLog` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `docId` column on the `RequestlyEventLog` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Subscription` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Subscription` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `TypeScriptInterface` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `TypeScriptInterface` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `accountId` on the `AppAnalytics` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `applicationId` on the `AppAnalytics` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `accountId` on the `Application` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `applicationId` on the `Doc` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `accountId` on the `PaymentHistory` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `subscriptionId` on the `PaymentHistory` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `accountId` on the `RequestlyEventLog` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `accountId` on the `Subscription` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `planId` on the `Subscription` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `applicationId` on the `TypeScriptInterface` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `docId` on the `TypeScriptInterface` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "AppAnalytics" DROP CONSTRAINT "AppAnalytics_accountId_fkey";

-- DropForeignKey
ALTER TABLE "AppAnalytics" DROP CONSTRAINT "AppAnalytics_applicationId_fkey";

-- DropForeignKey
ALTER TABLE "Application" DROP CONSTRAINT "Application_accountId_fkey";

-- DropForeignKey
ALTER TABLE "Doc" DROP CONSTRAINT "Doc_applicationId_fkey";

-- DropForeignKey
ALTER TABLE "PaymentHistory" DROP CONSTRAINT "PaymentHistory_accountId_fkey";

-- DropForeignKey
ALTER TABLE "PaymentHistory" DROP CONSTRAINT "PaymentHistory_subscriptionId_fkey";

-- DropForeignKey
ALTER TABLE "RequestlyEventLog" DROP CONSTRAINT "RequestlyEventLog_accountId_fkey";

-- DropForeignKey
ALTER TABLE "RequestlyEventLog" DROP CONSTRAINT "RequestlyEventLog_applicationId_fkey";

-- DropForeignKey
ALTER TABLE "RequestlyEventLog" DROP CONSTRAINT "RequestlyEventLog_docId_fkey";

-- DropForeignKey
ALTER TABLE "Subscription" DROP CONSTRAINT "Subscription_accountId_fkey";

-- DropForeignKey
ALTER TABLE "Subscription" DROP CONSTRAINT "Subscription_planId_fkey";

-- DropForeignKey
ALTER TABLE "TypeScriptInterface" DROP CONSTRAINT "TypeScriptInterface_applicationId_fkey";

-- DropForeignKey
ALTER TABLE "TypeScriptInterface" DROP CONSTRAINT "TypeScriptInterface_docId_fkey";

-- AlterTable
ALTER TABLE "Account" DROP CONSTRAINT "Account_pkey",
ADD COLUMN     "appLimit" INTEGER NOT NULL DEFAULT 3,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Account_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "AppAnalytics" DROP CONSTRAINT "AppAnalytics_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "accountId",
ADD COLUMN     "accountId" INTEGER NOT NULL,
DROP COLUMN "applicationId",
ADD COLUMN     "applicationId" INTEGER NOT NULL,
ADD CONSTRAINT "AppAnalytics_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Application" DROP CONSTRAINT "Application_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "accountId",
ADD COLUMN     "accountId" INTEGER NOT NULL,
ADD CONSTRAINT "Application_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Doc" DROP CONSTRAINT "Doc_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "applicationId",
ADD COLUMN     "applicationId" INTEGER NOT NULL,
ADD CONSTRAINT "Doc_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "PaymentHistory" DROP CONSTRAINT "PaymentHistory_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "accountId",
ADD COLUMN     "accountId" INTEGER NOT NULL,
DROP COLUMN "subscriptionId",
ADD COLUMN     "subscriptionId" INTEGER NOT NULL,
ADD CONSTRAINT "PaymentHistory_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Plan" DROP CONSTRAINT "Plan_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Plan_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "RequestlyEventLog" DROP CONSTRAINT "RequestlyEventLog_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "accountId",
ADD COLUMN     "accountId" INTEGER NOT NULL,
DROP COLUMN "applicationId",
ADD COLUMN     "applicationId" INTEGER,
DROP COLUMN "docId",
ADD COLUMN     "docId" INTEGER,
ADD CONSTRAINT "RequestlyEventLog_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Subscription" DROP CONSTRAINT "Subscription_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "accountId",
ADD COLUMN     "accountId" INTEGER NOT NULL,
DROP COLUMN "planId",
ADD COLUMN     "planId" INTEGER NOT NULL,
ADD CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "TypeScriptInterface" DROP CONSTRAINT "TypeScriptInterface_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "applicationId",
ADD COLUMN     "applicationId" INTEGER NOT NULL,
DROP COLUMN "docId",
ADD COLUMN     "docId" INTEGER NOT NULL,
ADD CONSTRAINT "TypeScriptInterface_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "Application" ADD CONSTRAINT "Application_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Doc" ADD CONSTRAINT "Doc_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "Application"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TypeScriptInterface" ADD CONSTRAINT "TypeScriptInterface_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "Application"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TypeScriptInterface" ADD CONSTRAINT "TypeScriptInterface_docId_fkey" FOREIGN KEY ("docId") REFERENCES "Doc"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_planId_fkey" FOREIGN KEY ("planId") REFERENCES "Plan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentHistory" ADD CONSTRAINT "PaymentHistory_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentHistory" ADD CONSTRAINT "PaymentHistory_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "Subscription"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RequestlyEventLog" ADD CONSTRAINT "RequestlyEventLog_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RequestlyEventLog" ADD CONSTRAINT "RequestlyEventLog_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "Application"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RequestlyEventLog" ADD CONSTRAINT "RequestlyEventLog_docId_fkey" FOREIGN KEY ("docId") REFERENCES "Doc"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AppAnalytics" ADD CONSTRAINT "AppAnalytics_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "Account"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AppAnalytics" ADD CONSTRAINT "AppAnalytics_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "Application"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
