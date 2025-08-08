import type { LoaderFunctionArgs} from '@remix-run/node';
import {json} from '@remix-run/node';
import {authenticate} from "~/shopify.server";

export async function loader({
  request,
  params,
}: LoaderFunctionArgs) {
  try {
    await authenticate.admin(request);
  } catch (exception) {
   throw new Response("Unauthorized", {status: 401});
  }
  console.log(`customer-data-erasure. url=${request.url} headers=${JSON.stringify(request.headers)}`);
  return json({'result': 'ok'});
}

export async function action({
  request,
  params,
}: LoaderFunctionArgs) {
  try {
    await authenticate.admin(request);
  } catch (exception) {
   throw new Response("Unauthorized", {status: 401});
  }
  console.log(
    `customer-data-erasure. url=${request.url} headers=${JSON.stringify(request.headers)} data=${await request.json()}`
  );
  return json({'result': 'ok'});
}
