import { getPurchasePlan } from "../api/prisma.server";
export const loader = async (shopId) => {
  try {
    const result = await getPurchasePlan({
      storename: shopId,
    });
    return result ? result : null;
  } catch (error) {
    return { error: "An error occurred during the loader fetch." };
  }
};
