import {authenticate} from '~/shopify.server';
import type {LoaderFunctionArgs} from "@remix-run/node";
import {aiutaApiEndpoint, getAiutaApiHttpHeaders} from "~/util/api.server";

export async function action({
  request,
  params,
}: LoaderFunctionArgs) {
  const {session} = await authenticate.admin(request);
  const data = await request.json();
  const options = {
    method: 'POST',
    body: JSON.stringify(data),
    headers: getAiutaApiHttpHeaders(session.shop),
  };
  const apiUrl = `${aiutaApiEndpoint}/mannequin_images_operations`;
  console.log(`apiUrl=${apiUrl} options=${JSON.stringify(options)}`);
  const response = await fetch(apiUrl, options);
  console.log(`response=${response}`);
  return await response.json();
}
