-- CreateTable
CREATE TABLE "PurchasePlan" (
    "id" TEXT NOT NULL,
    "store_url" TEXT NOT NULL,
    "purchase_plan" TEXT NOT NULL,
    "max_limit" TEXT NOT NULL,
    "api_usage_count" TEXT NOT NULL,

    CONSTRAINT "PurchasePlan_pkey" PRIMARY KEY ("id")
);
