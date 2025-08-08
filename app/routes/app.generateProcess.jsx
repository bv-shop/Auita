import { authenticate } from "../shopify.server";
import { createGenerateProcess} from "../api/prisma.server";

export const action = async ({ request }) => {
    try {
        await authenticate.admin(request);
        const body = await request?.json(); // Parse the JSON body
        const { genImageProcessReqBody } = body.imageData;

        return await createGenerateProcess({
            storename: genImageProcessReqBody.storename,
            selectedImageId: genImageProcessReqBody.selected_image_id,
            productId: genImageProcessReqBody.product_id,
            operationId: genImageProcessReqBody.operation_id,
            status: genImageProcessReqBody.status,
            imageUrl: genImageProcessReqBody.image_url,
        })
    } catch (error) {
        console.error('An error occurred:', error);
        return { error: `An error occurred during the mutation: ${error}` };
    }
};
