import { authenticate } from "../shopify.server";
import { deleteAllPreviousRequestRecords } from "../api/prisma.server";
export const action = async ({ request }) => {
    try {
        await authenticate.admin(request);
        const body = await request?.json(); // Parse the JSON body
        const { genImageProcessReqBody } = body.imageData;

        const result = await deleteAllPreviousRequestRecords({
          storename: genImageProcessReqBody.storename,
        });
        return result ? result : null;
    } catch (error) {
        console.error('An error occurred:', error);
        return { error: `An error occurred during the mutation: ${error}` };
    }
};
