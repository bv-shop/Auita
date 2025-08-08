import {authenticate} from '~/shopify.server';
import type {LoaderFunctionArgs} from "@remix-run/node";
import {getAiutaApiHttpHeaders, aiutaApiEndpoint } from "~/util/api.server";

export async function loader({
  request,
  params,
}: LoaderFunctionArgs) {
  const {session} = await authenticate.admin(request);
  const options = {'method': 'GET', headers: getAiutaApiHttpHeaders(session.shop)};
  const apiUrl = `${aiutaApiEndpoint}/mannequin_images_operations/${params.id}`;
  console.log(`apiUrl=${apiUrl} options=${JSON.stringify(options)}`);
  const response = await fetch(apiUrl, options);
  console.log(`response=${response}`);
  return await response.json();
}
