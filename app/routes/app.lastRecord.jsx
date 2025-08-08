import { getLastRecord } from "../api/prisma.server";
export const loader = async (shopId) => {
  try {
    const result = await getLastRecord({
      storename: shopId,
    });
    return result ? result : null;
  } catch (error) {
    console.error("An error occurred during the loader fetch:", error);
    return { error: "An error occurred during the loader fetch." };
  }
};
