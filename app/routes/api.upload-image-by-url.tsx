import {authenticate} from '~/shopify.server';
import type {LoaderFunctionArgs} from "@remix-run/node";
import {getAiutaApiHttpHeaders, aiutaApiEndpoint } from "~/util/api.server";

export async function action({
  request,
  params,
}: LoaderFunctionArgs) {
  const {session} = await authenticate.admin(request);
  const data = await request.json();

  const options = {method: 'POST', body: JSON.stringify(data), headers: getAiutaApiHttpHeaders(session.shop)};
  const apiUrl = `${aiutaApiEndpoint}/uploaded_images_by_url`;
  const response = await fetch(apiUrl, options);
  const responseData = await response.json();
  return responseData;
}
