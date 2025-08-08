import prisma from '../db.server';
import crypto from 'crypto';

export const createGenerateProcess = async ({ storename, selectedImageId, productId, operationId, status, imageUrl }) => {
  try {
    const existingRecord = await prisma.GenerateProcess.findMany({
      where: {
        operation_id: operationId,
        selected_image_id: selectedImageId,
        product_id: productId,
      }
    });

    if (existingRecord.length === 0) {
      const result = await prisma.GenerateProcess.create({
        data: {
          id: crypto.randomUUID(),
          storename: storename,
          selected_image_id: selectedImageId,
          product_id: productId,
          operation_id: String(operationId),
          status: status,
          image_url: imageUrl.length > 0 ? imageUrl : {}
        },
      });
      return result;
    } else {
      console.log(`Record not exists!!`);
      return existingRecord;
    }
  } catch (error) {
    console.error('An error occurred:', error);
    throw error;
  }
};
  
export const updateExistingProcess = async ({ storename, operationId, status, imageUrl }) => {

  try {
    const existingRecord = await prisma.GenerateProcess.findMany({
      where: {
        operation_id: operationId,
      }
    });

    if (existingRecord.length > 0) {
      const existingRecordMatch = existingRecord.find(record =>
        // record.storename === storename && record.selected_image_id === selectedImageId &&
        // record.product_id === productId &&
        record.operation_id === operationId
      );

      if (existingRecordMatch) {
        if (imageUrl != null && imageUrl?.generated_images.length > 0) {
          const updateData = {
            status: status,
            image_url: imageUrl
          };
          let updatedRecord;
          updatedRecord = await prisma.GenerateProcess.updateMany({
            where: {
              operation_id: operationId
              // id: existingRecord[0].id
            },
            data: updateData,
          });
          // }
          if (updatedRecord.status === "SUCCESS") {
            return updatedRecord;
          } else {
            return existingRecord;
          }
        } else {
          return existingRecord;
        }
      } else {
        return null;
      }
    }
  } catch (error) {
    throw error;
  }
};

export const getLastRecord = async ({ storename }) => {
  try {
    let lastRecord;
    lastRecord = await prisma.GenerateProcess.findMany({
      where: {
        storename,
      },
    });
    const allSuccess = lastRecord.every(record => record.status === 'SUCCESS');
    if (allSuccess) {
      lastRecord = await prisma.GenerateProcess.deleteMany({
        where: {
          storename: storename,
          status: 'SUCCESS',
        },
      });
      // Add your desired message or further logic here
    } else {
      console.log("Not all records have status SUCCESS!");
    }
    return lastRecord;
  } catch (error) {
    throw error;
  }
};

export const deleteAllPreviousRequestRecords = async ({ storename }) => {
  try {
    const lastRecord = await prisma.GenerateProcess.deleteMany({
      where: {
        storename: storename,
      },
    });
    return lastRecord;
  } catch (error) {
    throw error;
  }
}

export const createPurchasePlan = async ({ storeUrl, purchasePlan, maxLimit, apiUsageCount }) => {
  try {
    const existingRecord = await prisma.PurchasePlan.findMany({
      where: {
        store_url: storeUrl,
      }
    });
    
    if (existingRecord.length === 0) {
      const result = await prisma.PurchasePlan.create({
        data: {
          id: crypto.randomUUID(),
          store_url: storeUrl,
          purchase_plan: purchasePlan,
          max_limit: String(maxLimit),
          api_usage_count: String(apiUsageCount),
          purchase_date: new Date(),
          charge_id: "",
        },
      });
      return result;
    } else {
      const apiusagecount = parseInt(existingRecord[0].api_usage_count, 10) + apiUsageCount;
      const purchaseplan = existingRecord[0].purchase_plan === purchasePlan ? existingRecord[0].purchase_plan : purchasePlan; 
      const updateData = {
        // store_url: storeUrl,
        purchase_plan: purchaseplan,
        max_limit: String(maxLimit),
        api_usage_count: String(apiusagecount),
        // purchase_date: new Date(),
        // charge_id: "",
      };
      let updatedRecord;
      updatedRecord = await prisma.PurchasePlan.updateMany({
        where: {
          store_url: storeUrl
          // id: existingRecord[0].id
        },
        data: updateData,
      });
      // }
      if (updatedRecord.status === "SUCCESS") {
        return updatedRecord;
      } else {
        return existingRecord;
      }
      // return existingRecord;
    }
  } catch (error) {
    throw error;
  }
};


export const upgradePurchasePlan = async ({ storeUrl, purchasePlan, maxLimit, apiUsageCount, chargeId }) => {
  try {
    const existingRecord = await prisma.PurchasePlan.findMany({
      where: {
        store_url: storeUrl,
      }
    });

    if (existingRecord.length === 0) {
      const date = new Date();
      const result = await prisma.PurchasePlan.create({
        data: {
          id: crypto.randomUUID(),
          store_url: storeUrl,
          purchase_plan: purchasePlan,
          max_limit: String(maxLimit),
          api_usage_count: String(apiUsageCount),
          purchase_date: date,
          charge_id: chargeId,

        },
      });
      return result;
    } else {
      const apiUsageCountToUpdate = existingRecord[0].purchase_plan === purchasePlan ? 0 : apiUsageCount;
      const purchasePlanToUpdate = existingRecord[0].purchase_plan === purchasePlan ? existingRecord[0].purchase_plan : purchasePlan; 
      const updateData = {
        store_url: storeUrl,
        purchase_plan: purchasePlanToUpdate,
        max_limit: String(maxLimit),
        // api_usage_count: existingRecord[0].purchase_plan === purchasePlan ? String(apiusagecount) : String(0),
        api_usage_count: String(apiUsageCountToUpdate),
        purchase_date: new Date(),
        charge_id: chargeId,
      };
      let updatedRecord;
      updatedRecord = await prisma.PurchasePlan.updateMany({
        where: {
          store_url: storeUrl
          // id: existingRecord[0].id
        },
        data: updateData,
      });
      // }
      if (updatedRecord.count ===  1) {
        return updatedRecord;
      } else {
        return existingRecord;
      }
      // return existingRecord;
    }
  } catch (error) {
    // console.error('An error occurred:', error);
    throw error;
  }
};


export const getPurchasePlan = async ({ storename }) => {
  try {
    let lastRecord = await prisma.PurchasePlan.findMany({
      where: {
        store_url: storename,
      },
    });
   
    return lastRecord;
  } catch (error) {
    throw error;
  }
};