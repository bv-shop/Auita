-- CreateTable
CREATE TABLE "GenerateProcess" (
    "id" TEXT NOT NULL,
    "storename" TEXT NOT NULL,
    "product_id" TEXT NOT NULL,
    "selected_image_id" TEXT NOT NULL,
    "operation_id" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "image_url" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GenerateProcess_pkey" PRIMARY KEY ("id")
);
