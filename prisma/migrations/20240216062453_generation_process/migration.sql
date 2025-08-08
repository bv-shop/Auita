/*
  Warnings:

  - Changed the type of `max_limit` on the `PurchasePlan` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `api_usage_count` on the `PurchasePlan` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "PurchasePlan" DROP COLUMN "max_limit",
ADD COLUMN     "max_limit" BIGINT NOT NULL,
DROP COLUMN "api_usage_count",
ADD COLUMN     "api_usage_count" BIGINT NOT NULL;
