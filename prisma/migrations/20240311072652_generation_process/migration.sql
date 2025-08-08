/*
  Warnings:

  - Added the required column `charge_id` to the `PurchasePlan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PurchasePlan" ADD COLUMN     "charge_id" TEXT NOT NULL;
