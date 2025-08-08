import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useLocation,
} from "@remix-run/react";
import {useEffect} from "react";
import * as gtag from "~/util/gtags.client";
import {json} from "@remix-run/node";

export const loader = async () => {
  return json({gaTrackingId: process.env.GA_TRACKING_ID});
};

export default function App() {
  const location = useLocation();
  const {gaTrackingId} = useLoaderData();

  useEffect(() => {
    if (gaTrackingId?.length) {
      gtag.pageview(location.pathname, gaTrackingId);
    }
  }, [location, gaTrackingId]);

  return (
    <html>
    <head>
      <title>Aiuta Shopify app</title>
      <meta charSet="utf-8"/>
      <meta name="viewport" content="width=device-width,initial-scale=1"/>
      <Meta/>
      <Links/>
      { gaTrackingId ? (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}`}
          />
          <script
            async
            id="gtag-init"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', '${gaTrackingId}', {
                  page_path: window.location.pathname,
                });
              `,
            }}
          />
        </>
      ) : ""}
    </head>
    <body>
    <Outlet/>
    <ScrollRestoration/>
    <LiveReload/>
    <Scripts/>
    </body>
    </html>
  );
}
