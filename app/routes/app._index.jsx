import { useEffect, useState } from "react";
import { useNavigate } from "@remix-run/react";
import './style/custom.css';
import {
  Page,
  Divider
} from "@shopify/polaris";
import { authenticate } from "../shopify.server";
import ChangeModelView, { loader as changeModelLoader } from './components/ChangeModelView';
import ProductCardView, { loader as productModelLoader } from './components/ProductViewPage';
import ResultSection from "./components/ResultViewPage";
import { loader as lastRecordLoader } from "./app.lastRecord";
import { loader as getPurchasePlanLoader } from './app.getPurchasePlan';
import { DataProvider } from "./DataContext";
import { setAdminValues } from "./sharedValComp";
import Header from "./components/Header";
import WelcomeOnBoard from "./components/WelcomeOnBoard";
import SubscriptionModal from "./components/SubscriptionModal";
export const loader = async ({ request }) => {

  const { session, admin } = await authenticate.admin(request);

  if (!admin) {
    throw new Error('Admin not authenticated'); // Handle this error case accordingly
  }

  const shopId = session.shop;
  const mannequinOptionsData = await changeModelLoader(shopId);
  const edges = await productModelLoader({ admin });
  const lastImageRecord = await lastRecordLoader(shopId);
  const getPurchasePlan = await getPurchasePlanLoader(shopId);
  setAdminValues(admin);

  return { edges, mannequinOptionsData, shopId, lastImageRecord, getPurchasePlan };
};

export const action = async ({ request }) => {
  try {
    const { session, admin } = await authenticate.admin(request);

    const shopId = session.shop;
   
    const body = await request.formData();
    const userDataJSON = body.get("userData");
    const newUser = JSON.parse(userDataJSON);

    const addNewProImage = body.get("addNewProductImage");
    const newImage = JSON.parse(addNewProImage);

    const addNewPurchasePlan = body.get("purchasePlanData");
    const newPurchasePlanData = JSON.parse(addNewPurchasePlan);

    if (newPurchasePlanData != null) {
      const response = await admin.graphql(
        `#graphql
        mutation AppSubscriptionCreate($name: String!, $lineItems: [AppSubscriptionLineItemInput!]!, $returnUrl: URL!) {
          appSubscriptionCreate(name: $name, returnUrl: $returnUrl, lineItems: $lineItems) {
            userErrors {
              field
              message
            }
            appSubscription {
              id
              lineItems {
                id
                plan {
                  pricingDetails
                  __typename
                }
              }
            }
            confirmationUrl
          }
        }`,
        {
          variables: {
            name: newPurchasePlanData.plan,
            returnUrl: `https://${shopId}/admin/apps/qr_code-test/app`,
            lineItems: [
              {
                plan: {
                  appUsagePricingDetails: {
                    terms: `$${newPurchasePlanData.price} for 100 generations`,
                    cappedAmount: {
                      amount: newPurchasePlanData.price,
                      currencyCode: "USD"
                    }
                  }
                }
              }
            ],
          },
        },
      );

      let newResponse = await response.json();

      console.log("newResponse ==>", newResponse);
      if (newResponse?.data?.appSubscriptionCreate?.appSubscription != null) {
        return newResponse?.data?.appSubscriptionCreate;
      } else {
        return null;
      }
    }

    if (newImage != null) {
      const response = await admin.graphql(
        `#graphql
        mutation productAppendImages($input: ProductAppendImagesInput!) {
          productAppendImages(input: $input) {
            newImages {
              id
              altText
            }
            product {
              id
            }
            userErrors {
              field message
            }
          }
      }`,
        {
          variables: {
            input: {
              id: newImage?.productId,
              images: [
                {
                  altText: newImage?.altText,
                  src: newImage?.image_url
                }
              ]
            }
          },
        },
      );
      let newResponse = await response.json();
      if (newResponse?.data?.productAppendImages?.newImages) {
        // Use map to add keyId to each item in newImages
        newResponse.data.productAppendImages.newImages = newResponse.data.productAppendImages.newImages.map(item => ({
          ...item,
          keyId: newImage.keyId,
          oldImageId: newImage.id,
        }));
      }
      return newResponse;
    }
    if (newUser != null) {
      const response = await admin.graphql(
        `#graphql
      mutation productImageUpdate($productId: ID!, $image: ImageInput!) {
        productImageUpdate(productId: $productId, image: $image) {
          image {
            id
            # altText
            src
          }
          userErrors {
            field
            message
          }
        }
      }`,
        {
          variables: {
            productId: newUser.productId || '', // Provide a default value if productId is undefined
            image: {
              id: newUser.id || '',             // Provide a default value if id is undefined
              // altText: "New image description.",
              src: newUser.image_url || '', // Provide a default value if image_url is undefined
            },
          },
        },
      );

      const updatedResponse = await response.json();
      if (updatedResponse?.data?.productImageUpdate?.image) {
        // Use map to add keyId to each item in newImages
        updatedResponse.data.productImageUpdate.image.keyId = newUser.keyId;
      }
      return updatedResponse;
    }
    return { message: 'No valid data provided for mutation.' };
  } catch (error) {
    console.error('An error occurred:', error);
    // Handle the error or return an error response
    return { error: 'An error occurred during the mutation.' };
  }
};



export default function Index() {
  const navigate = useNavigate();

  const handleFaqButtonClick = () => {
    // Use the navigate function to change the navigation to "/app/faqhelp"
    navigate('/app/faqhelp');
  };

  // Date: 3-1-2024 -- This below code is for open subscription modal
  const [openSubscription, setOpenSubscription] = useState(false);
  const handleOpenSubscriptionModal = () => {
    setOpenSubscription(true)
  }

  // Date: 2-1-2024
  const STORAGE_KEY = 'modalShown';
  const isModalShown = typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY);
  const [modalActive, setModalActive] = useState(!isModalShown);

  useEffect(() => {
    if (!isModalShown) {
      // Set the item in localStorage first
      localStorage.setItem(STORAGE_KEY, 'true');
      // Then, set the modalActive state
      setModalActive(true);
    }
  }, [isModalShown]);

  return (
    <DataProvider>
      <Page fullWidth>
        <Header handleFaqButtonClick={handleFaqButtonClick} handleOpenSubscriptionModal={handleOpenSubscriptionModal} />
        <div className="divider-cls" style={{ marginBottom: '16px' }}>
          <Divider borderColor="border" />
        </div>
        <div style={{ display: 'flex' }} className="comp-cover">
          {/* <Layout> */}
          <ProductCardView />
          <ChangeModelView handleOpenSubscriptionModal={handleOpenSubscriptionModal} />
          <ResultSection />
          {/* </Layout> */}
        </div>
        {modalActive && <WelcomeOnBoard />}
        {openSubscription && <SubscriptionModal setOpenSubscription={setOpenSubscription} />}
        {/* <WelcomeOnBoard /> */}
        {/* {modalActive && <WelcomeOnBoard onClose={handleModalClose} />} */}
      </Page >
    </DataProvider>
  );
}
