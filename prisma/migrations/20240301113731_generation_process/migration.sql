-- AlterTable
ALTER TABLE "GenerateProcess" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "PurchasePlan" ALTER COLUMN "purchase_date" DROP DEFAULT;
