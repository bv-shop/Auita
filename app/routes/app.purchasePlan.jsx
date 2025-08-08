import { authenticate } from "../shopify.server";
import { createPurchasePlan } from "../api/prisma.server";

export const action = async ({ request }) => {
    try {
        await authenticate.admin(request);
        const body = await request?.json(); // Parse the JSON body
        const { purchasePlanReqBody } = body.purchasePlanData;
        return await createPurchasePlan({
            storeUrl: purchasePlanReqBody.storeUrl,
            purchasePlan: purchasePlanReqBody.purchasePlan,
            maxLimit: purchasePlanReqBody.maxLimit,
            apiUsageCount: purchasePlanReqBody.apiUsageCount,
        })
    } catch (error) {
        return { error: `An error occurred during the mutation: ${error}` };
    }
};
