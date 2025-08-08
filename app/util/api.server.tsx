const userAgent = 'ShopifyApp version:' + (process.env.npm_package_version || 'unknown')
  + ' commit:' + (process.env.GIT_SHORT_SHA || 'unknown');

export const aiutaApiEndpoint = (
  process.env.AIUTA_API_ENDPOINT_URL || 'https://api.dev.aiuta.com'
);

export let getAiutaApiHttpHeaders = (shop_id: string) => {
  return {
    'accept': 'application/json',
    'Content-Type': 'application/json',
    'user-agent': userAgent,
    'x-user-id': shop_id,
    'x-api-key': process.env.SECRET_AIUTA_API_KEY || '',
  };
};
