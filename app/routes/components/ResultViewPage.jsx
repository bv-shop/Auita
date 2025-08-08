import {
  Layout,
  Text,
  Button,
  Badge,
  Divider,
  Toast,
  Frame,
  Icon,
  Tooltip,
  Modal,
} from "@shopify/polaris";
import { BlockMinor } from '@shopify/polaris-icons';
import CircleIcon from '../images/CircleIcon1.png';
import { Form, useActionData, useLoaderData, useNavigate } from "@remix-run/react";
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useData } from "../DataContext";
import { btnCover, btnCover2, sliderImgThumbnailStyle, sliderImage } from "../style/Styles";
import { CustomThumbnail } from "./ChildComponents/CustomThumbnail";
import { LoadingThumbnail, LastRecordLoadingThumbnail } from "./ChildComponents/LoadingThumbnail";
import {
  generatedImgCover,
  generatedImgDiv,
  generatedTxt,
  modalParentDiv,
  originalImgDiv,
  originalTxt,
  resultImageLabel,
  resultMainCustomThumbnail,
  resultProductImgCover,
  resultThumbnail,
  resultThumbnailCover,
  resultThumbnailInnerDiv,
  resultViewCover,
  resultViewSection,
  resultViewTitle,
  resultViewTitleBtn,
  resultViewTitleTxt,
  resultZoomImageLabel,
  statusFailedInnerDiv,
  statusFailedMainDiv,
  statusGenerationTxt,
  thumbnailDivider,
  tryAgainBtn
} from "../style/Common_Style";
import { skipButton } from "../style/Faq_Style";
export async function loader(keydata) {
  return keydata;
}

const ResultSection = () => {
  const {
    selectedDataNew,
    handleLastSelectedImage,
    changeModelData,
    handleAPIUsageChange,
    handleAPITotalChange,
    handleImageInProgress,
    handleImageLoadingInProgress,
    apiTotalProgressBar,
    setChangeModel,
  } = useData();
  const [imageGenerateStatus, setImageGenerateStatus] = useState('LOADING')
  const [generatedImageData, setGeneratedImageData] = useState(null);
  const [activeToastMessage, setActiveToastMessage] = useState(false);
  const [isGeneratedImg, setIsGeneratedImg] = useState(false);
  const { shopId, edges, lastImageRecord, getPurchasePlan } = useLoaderData();

  const navigate = useNavigate();
  const [showSkip, setShowSkip] = useState(false);
  const [, setSkipPreviousRequest] = useState(true);
  const [skipAllPreviousExecution, setSkipAllPreviousExecution] = useState(false);
  const isMounted = useRef(false);
  const [replaceChangedImg, setReplaceChangedImg] = useState(null);
  const [addedNewProductImg, setAddedNewProductImg] = useState(null);
  const actionData = useActionData();
  const [replaceFlag, setReplaceFlag] = useState(false);
  const [addNewImgFlag, setAddNewImgFlag] = useState(false);
  const [tryAgain, setTryAgain] = useState(false);

  const [statusFailed, setStatusFailed] = useState(false);

  const [replaceProgressToastMessage, setReplaceProgressToastMessage] = useState(false);
  const [replaceDoneToastMessage, setReplaceDoneToastMessage] = useState(false);
  const toggleReplaceProgress = useCallback(() => setReplaceProgressToastMessage((replaceProgressToastMessage) => !replaceProgressToastMessage), []);
  const toggleReplaceDone = useCallback(() => setReplaceDoneToastMessage((replaceDoneToastMessage) => !replaceDoneToastMessage), []);

  // Code to set toast message for add new photo
  const [addNewProgressToastMessage, setAddNewProgressToastMessage] = useState(false);
  const [addNewDoneToastMessage, setAddNewDoneToastMessage] = useState(false);
  const toggleAddNewInProgress = useCallback(() => setAddNewProgressToastMessage((addNewProgressToastMessage) => !addNewProgressToastMessage), []);
  const toggleAddNewDone = useCallback(() => setAddNewDoneToastMessage((addNewDoneToastMessage) => !addNewDoneToastMessage), []);
  const [, setError] = useState(null);

  const [confirmationUrl, setConfirmationUrl] = useState(null);
  /**
   * Date: 21-Feb-2024
   * Kishan Patel
   * UseEffect for clear all selected record when user click on skil all button
   */

  const [stopApiExecution, setStopApiExecution] = useState(false);
  const stopApiExecutionRef = useRef(stopApiExecution);
  // const [shouldResetData, setShouldResetData] = useState(false);

  useEffect(() => {
    stopApiExecutionRef.current = stopApiExecution;
  }, [stopApiExecution]);

  useEffect(() => {
    if (selectedDataNew.length > 0) {
      setStopApiExecution(false);
    }
  }, [selectedDataNew])

  const [stopCallingLoadingState, setStopCallingLoadingState] = useState(false);
  useEffect(() => {
    if (selectedDataNew.length > 0 && stopApiExecution && skipAllPreviousExecution) {
      handleLastSelectedImage([]);
      setChangeModel(null);
      setSkipAllPreviousExecution(false);
      setStopCallingLoadingState(true);
      // handleImageInProgress(false);
    }
  }, [selectedDataNew, stopApiExecution, skipAllPreviousExecution, handleLastSelectedImage, setChangeModel]);

  const handleTryAgain = async () => {
    setStatusFailed(false);
    setTryAgain(false);
    await uploadImage();
  }

  // Function to handle the button click and toggle the "replace" flag
  const handleReplaceClick = () => {
    setReplaceFlag(true);
    setReplaceProgressToastMessage(true);
  };

  // Function to handle the button click and toggle the "add new" flag
  const handleAddNewImageClick = () => {
    setAddNewImgFlag(true);
    setAddNewProgressToastMessage(true);
  }

  useEffect(() => {
    if (actionData != null) {
      if (actionData?.data?.productImageUpdate != null) {
        setReplaceChangedImg(actionData?.data?.productImageUpdate)
        setReplaceFlag(false);
        setReplaceDoneToastMessage(true);
      }
      if (actionData?.data?.productAppendImages != null) {
        setAddedNewProductImg(actionData?.data?.productAppendImages);
        setAddNewImgFlag(false);
        setAddNewDoneToastMessage(true)
      }
      if (actionData?.confirmationUrl != null) {
        setConfirmationUrl(actionData?.confirmationUrl);
      }
      if (actionData?.appSubscription) {
        const parts = actionData?.appSubscription?.id.split('/');
        const subscriptionChargeID = parts[parts.length - 1]; // Extract the last part of the URI
        localStorage.setItem('charge_id', subscriptionChargeID);
      }
    }
  }, [actionData])

  // const [redirected, setRedirected] = useState(false);
  
  const hasLoggedRef = useRef(false);
  useEffect(() => {
    const storedObjectString = localStorage.getItem('purchasePlanReqBody');
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const chargeId = urlParams.get('charge_id');
    const storedID = localStorage.getItem('charge_id');

    const fetchData = async () => {
      if (chargeId === storedID) {
        if (storedObjectString) {
          const storedObj = JSON.parse(storedObjectString);
          const purchasePlanReqBody = {
            storeUrl: shopId,
            purchasePlan: storedObj.purchasePlan,
            maxLimit: storedObj.maxLimit,
            apiUsageCount: 0,
            chargeId: storedID
          };

          const purchasePlanOptions = {
            method: 'POST',
            headers: {
              'accept': 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ purchasePlanData: { purchasePlanReqBody } }),
          };
          try {
            await fetch(`/app/upgradePurchasePlan`, purchasePlanOptions);
            localStorage.removeItem('purchasePlanReqBody');
            localStorage.removeItem('charge_id');
            handleAPIUsageChange(0);
            handleAPITotalChange(parseInt(storedObj.maxLimit));
            localStorage.setItem('API_USE_PROGRESS_BAR', 0);
            localStorage.setItem('API_TOTAL_PROGRESS_BAR', parseInt(storedObj.maxLimit));
          } catch (error) {
            console.error('Error during fetch:', error);
          }
        }
      }
    };
    if(chargeId === storedID && !hasLoggedRef.current) {
      fetchData();
      hasLoggedRef.current = true;
    }
  },[handleAPIUsageChange, handleAPITotalChange, shopId])
  
  useEffect(() => {
    if (confirmationUrl) {
      window.open(confirmationUrl, '_blank');
    }
  }, [confirmationUrl, navigate]);

  const toggleActive = useCallback(() => setActiveToastMessage((activeToastMessage) => !activeToastMessage), []);
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const imageOperationsRecords = useCallback(async (selectedData, allOperationId) => {
    try {
      const imageUrl = [];
      let allOperations = allOperationId.flat();

      for (let i = 0; i < allOperations.length; i++) {
        const operationIdResult = allOperations[i].operation_id;

        const id = selectedData[i].id;
        const productId = selectedData[i].productId;

        const genImageProcessReqBody = {
          storename: shopId,
          selected_image_id: id,
          product_id: productId,
          operation_id: operationIdResult,
          status: "CREATED",
          image_url: imageUrl,
        };

        const genProcessOptions = {
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ imageData: { genImageProcessReqBody } }),
        };
        await fetch(`/app/generateProcess`, genProcessOptions);
      }
    } catch (error) {
      setError(error.message || '');
      return null;
    }
  }, [shopId]);

  const imageOperations = useCallback(async (dataArray) => {
    try {
      const responses = [];
      for (let i = 0; i < dataArray.length; i++) {
        if (stopApiExecutionRef.current) {
          break;
        }
        const data = dataArray[i];
        let status = null;
        let retryCount = 0;
        while (status !== 'SUCCESS' && status !== 'FAILED' && !stopApiExecutionRef.current) {
          const options = {
            method: 'GET',
            headers: {
              'accept': 'application/json',
              'Content-Type': 'application/json',
            },
          };

          await delay(3000);
          const imageOperationData = await fetch(`/api/generation/${data.operation_id}`, options);
          const response = await imageOperationData.json();

          if (response.detail === "Not Found") {
            setImageGenerateStatus('FAILED');
            setStopApiExecution(true);
            setShowSkip(false);
            // handleImageInProgress(false);
            break; // Break the loop on 'FAILED'
          } else {
            setImageGenerateStatus(response.status);
            status = response.status;
            if (response.status === 'SUCCESS') {
              response.id = data.id;
              response.productId = data.productId;
              responses.push(response);
              // const tempData = getPurchasePlan[0];
              // const { api_usage_count } = tempData;
              handleAPIUsageChange(1);

              // handleAPIUsageChange((parseInt(api_usage_count) + 1));
              // handleImageInProgress(false);

              const purchasePlanReqBody = {
                storeUrl: shopId,
                purchasePlan: parseInt(apiTotalProgressBar) === 100 ? 'Basic' : getPurchasePlan.length > 0 ? getPurchasePlan[0].purchase_plan : 'Trial',
                maxLimit: parseInt(apiTotalProgressBar) === 100 ? 100 : getPurchasePlan.length > 0 ? getPurchasePlan[0].max_limit : 10,
                apiUsageCount: 1,
              };

              handleAPITotalChange(parseInt(purchasePlanReqBody.maxLimit))

              const purchasePlanOptions = {
                method: 'POST',
                headers: {
                  'accept': 'application/json',
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({ purchasePlanData: { purchasePlanReqBody } }),
              };

              await fetch(`/app/purchasePlan`, purchasePlanOptions);

              const genImageProcessReqBody = {
                storename: shopId,
                operation_id: data.operation_id,
                status: response.status,          // Assuming response.status is a single value
                image_url: response,
              };

              const genProcessOptions = {
                method: 'POST',
                headers: {
                  'accept': 'application/json',
                  'Content-Type': 'application/json',

                },
                body: JSON.stringify({ imageData: { genImageProcessReqBody } }),
              };
              await fetch(`/app/updateProcess`, genProcessOptions);
              setStatusFailed(false)
              setTryAgain(false);
            } else if (status === 'FAILED') {
              setStatusFailed(true);
              setActiveToastMessage(true);
              // handleImageInProgress(false);

              /* Add api failed call in handler function  */
              // handleAPIUsageChange(1);

              if (tryAgain === true) {
                status = 'CREATED';
                setImageGenerateStatus(status);
              }
              console.log('Image operation failed. Stopping execution.');
              // return responses;
            } else if (status === 'Throttled' && retryCount < 3) {
              // If throttled, wait and retry up to 3 times
              retryCount++;
              const delayTimeMs = 3000 * retryCount;
              console.log(`Throttled. Retrying in ${delayTimeMs}ms`);
              await delay(delayTimeMs);
            } else {
              console.log('Waiting for response!');
              // You might want to add some delay here using setTimeout or other mechanism
            }
          }
        }
      }

      return responses;
    } catch (error) {
      setError(error.message || 'An error occurred while processing image operations');
      return null;
    }
  }, [handleAPIUsageChange, apiTotalProgressBar, getPurchasePlan, handleAPITotalChange, shopId, tryAgain]);

  const imageData = useCallback(async (dataArray) => {
    try {
      const responses = [];
      for (const data of dataArray) {
        let imagedataObj = {
          uploaded_image_id: data?.id,
          gender: changeModelData.gender,
          positive_prompt: `${changeModelData.ethnicity},${changeModelData.haircut}`,
          negative_prompt: '',
          background_prompt: `${changeModelData?.background}`,
        }

        const options = {
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },

          body: JSON.stringify(imagedataObj),
        };

        const image_data_response = await fetch(`/api/generation`, options);
        const response_data = await image_data_response.json();
        if (response_data != null) {
          responses.push(response_data); // Collect responses in the array
        } else {
          console.log('There is something wrong with the response!');
          responses.push(null); // Push null for unsuccessful responses
        }
      }

      return responses;
    } catch (error) {
      setError(error.message || 'An error occurred while processing image data');
      return null;
    }
  }, [changeModelData]);

  const [processingImageIndex, setProcessingImageIndex] = useState(null);
  const [staticLoading, setStaticLoading] = useState(false);

  const [, setPreviousImgLoading] = useState(false);
  const handleSkipPreviousRequest = async () => {
    try {
      handleLastSelectedImage([]);
      setChangeModel(null);

      handleImageInProgress(false);
      setSkipAllPreviousExecution(true);
      setShowSkip(false);
      setStopApiExecution(true);
      handleImageLoadingInProgress(false);
      localStorage.setItem('imageLoadingInProgress', false);

      // setImageGenerateStatus('SUCCESS');
      // setImageGenerateStatus(response.status);

      isMounted.current = true;
      const genImageProcessReqBody = {
        storename: shopId
      };

      const genProcessOptions = {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',

        },
        body: JSON.stringify({ imageData: { genImageProcessReqBody } }),
      };
      const response = await fetch(`/app/deletePreviousRequest`, genProcessOptions);
      // setSkipAllPreviousExecution(false);

      return await response.json();
    } catch (error) {
      setError(error.message || 'Something went to wrong!!');
      return null;
    }
  }


  const newImageOperations = useCallback(async (dataArray) => {
    try {
      const responses = [];
      const headers = {
        'accept': 'application/json',
        'Content-Type': 'application/json',
      };
      /** This is for default entry */
      setPreviousImgLoading(true);

      for (const data of dataArray) {
        let status = null;
        let retryCount = 0;
        while (status !== 'SUCCESS' && status !== 'FAILED' && !stopApiExecutionRef.current) {
          await delay(3000);

          const options = {
            method: 'GET',
            headers,
          };

          const imageOperationData = await fetch(`/api/generation/${data.operation_id}`, options);
          const response = await imageOperationData.json();

          if (response.detail === "Not found") {
            setImageGenerateStatus('FAILED');
            // handleImageInProgress(false);
            setPreviousImgLoading(false);           // New State set

            break; // Break the loop on 'FAILED'
          } else {
            setImageGenerateStatus(response.status);
            status = response.status;
            if (response.status === 'SUCCESS') {
              // console.log('SUCCESSS ==>');
              // console.log('Success coun ==>');
              responses.push(response);

              handleAPIUsageChange(1);
              // successResponseReceived = true;

              const purchasePlanReqBody = {
                storeUrl: shopId,
                purchasePlan: getPurchasePlan.length > 0 ? getPurchasePlan[0].purchase_plan : 'Trial',
                maxLimit: getPurchasePlan.length > 0 ? getPurchasePlan[0].max_limit : 10,
                apiUsageCount: 1,
              };

              handleAPITotalChange(parseInt(purchasePlanReqBody.maxLimit))

              const purchasePlanOptions = {
                method: 'POST',
                headers,
                body: JSON.stringify({ purchasePlanData: { purchasePlanReqBody } }),
              };
              await fetch(`/app/purchasePlan`, purchasePlanOptions);

              const genImageProcessReqBody = {
                storename: shopId,
                operation_id: data.operation_id,
                status: response.status, // Assuming response.status is a single value
                image_url: response,
              };

              const genProcessOptions = {
                method: 'POST',
                headers,
                body: JSON.stringify({ imageData: { genImageProcessReqBody } }),
              };
              await fetch(`/app/updateProcess`, genProcessOptions);


              // handleImageInProgress(false);

              setPreviousImgLoading(false);           // New State set
              setStatusFailed(false)
              setTryAgain(false);
              handleImageLoadingInProgress(false);

              localStorage.setItem('imageLoadingInProgress', false);
              // break;
            } else if (status === 'FAILED') {
              setStatusFailed(true);
              setActiveToastMessage(true);
              // handleImageInProgress(false);
              setPreviousImgLoading(false);           // New State set

              /* Add api failed call in handler function  */
              // handleAPIUsageChange(1);
              handleImageLoadingInProgress(false);

              localStorage.setItem('imageLoadingInProgress', false);


              if (tryAgain === true) {
                status = 'CREATED';
                setImageGenerateStatus(status);
                handleImageLoadingInProgress(false);

                localStorage.setItem('imageLoadingInProgress', false);

              }
              console.log('Image operation failed. Stopping execution.');
              return responses;
            } else if (status === 'Throttled' && retryCount < 5) {
              // If throttled, wait and retry up to 5 times
              retryCount++;
              const delayTimeMs = 3000 * retryCount;
              console.log(`Throttled. Retrying in ${delayTimeMs}ms`);
              await delay(delayTimeMs);
            } else {
              console.log('Waiting for response!');
              // You might want to add some delay here using setTimeout or other mechanism
            }
          }


        }
      }

      return responses;

    } catch (error) {
      setError(error.message || 'An error occurred while processing image operations');
      return null;
    }
  }, [handleAPIUsageChange, handleAPITotalChange, getPurchasePlan, handleImageLoadingInProgress, shopId, tryAgain]);


  const uploadImageOperationId = useCallback(async (selectedData) => {
    try {
      const uploadedImgResponses = [];
      for (let i = 0; i < selectedData.length; i++) {

        const data = selectedData[i];
        const options = {
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            image_url: data.url,
          }),
        };

        const response = await fetch(`/api/upload-image-by-url`, options);
        /* ----------------------------------------------- */
        const responseData = await response.json();

        if (responseData != null) {
          let resTemp = [];
          resTemp.push(responseData);
          const imgDataResponse = await imageData(resTemp);
          const id = data.id;
          const productId = data.productId;
          const tempdata = imgDataResponse.map((item) => ({
            ...item,  // Copy existing fields
            id,
            productId,  // Add the new field
          }));
          uploadedImgResponses.push(tempdata);
        } else {
          console.log('There is something wrong with the response!');
          uploadedImgResponses.push(null); // Push null for unsuccessful responses
        }
      }

      return uploadedImgResponses;
    } catch (error) {
      setError(error.message || 'An error occurred while uploading image urls');
      return null;
    }
  }, [imageData]);



  const uploadImage = useCallback(async () => {
    try {
      const responses = [];
      handleImageInProgress(true);
      setShowSkip(true);
      localStorage.setItem('imageLoadingInProgress', true);
      if (!stopApiExecutionRef.current) {
        const uploadImgResponse = await uploadImageOperationId(selectedDataNew);

        let allUploadedImgResData = uploadImgResponse.flat();
        for (let i = 0; i < allUploadedImgResData.length; i++) {

          if (stopApiExecutionRef.current) {
            break;
          }
          setProcessingImageIndex(i); // Set the currently processing image index
          setStaticLoading(false);
          const data = allUploadedImgResData[i];
          await imageOperationsRecords(selectedDataNew, uploadImgResponse);
          const imgOptResponse = await imageOperations([data]);
          setIsGeneratedImg(true);
          const imgOptResponseWithIds = imgOptResponse.map((result) => ({
            ...result,
            id: data.id,
            productId: data.productId,
          }));

          responses.push(imgOptResponseWithIds);
          setGeneratedImageData((prevData) => (prevData ? [...prevData, ...responses] : responses));
          await delay(5000);
          setIsGeneratedImg(false);
          setProcessingImageIndex(null);

        }
        return responses;
      }
    } catch (error) {
      setIsGeneratedImg(false);
      setProcessingImageIndex(null);
      setError(error.message || 'An error occurred while uploading image urls');
      setStatusFailed(true);        // new added
      setTryAgain(true);            // new added
      return null;
    }
  }, [handleImageInProgress, selectedDataNew, imageOperations, uploadImageOperationId, imageOperationsRecords]);

  // useEffect(() => {
  //   stopApiExecutionRef.current = stopApiExecution;
  // }, [stopApiExecution]);

  const uploadCalledRef = useRef(false);
  useEffect(() => {
    if (changeModelData != null && changeModelData?.isGenerated === true) {
      uploadCalledRef.current = false;
    }
  }, [changeModelData])

  useEffect(() => {
    if (selectedDataNew.length > 0 && changeModelData != null && changeModelData?.isGenerated === true) {
      if (!uploadCalledRef.current) {
        setStaticLoading(true);
        uploadImage();
        uploadCalledRef.current = true;
      }
    }

  }, [selectedDataNew, changeModelData, skipAllPreviousExecution, imageData])

  const autoUploadCalledRef = useRef(false);
  const autoUploadImage = async () => {
    try {
      const responses = [];
      handleImageInProgress(true);
      setShowSkip(true);
      localStorage.setItem('imageLoadingInProgress', true);
      let storeTempArr = [];
      const checkSkipRequest = lastImageRecord.length > 0 && lastImageRecord.every((item) => {
        return item.status === "SUCCESS"
      });
      setSkipPreviousRequest(checkSkipRequest)
      for (let i = 0; i < lastImageRecord.length; i++) {
        let lastImageRecordData = lastImageRecord[i];

        const tempdata3 = edges.filter((item) => {
          return item.node.images.edges.some((data) => {
            return data.node.id === lastImageRecordData.selected_image_id;
          });
        });
        if (tempdata3.length > 0) {
          const temp = tempdata3[0].node.images.edges
            .filter((i) => i.node.id === lastImageRecordData.selected_image_id)
            .map((item) => ({
              ...item,
              node: {
                ...item.node,
                productId: tempdata3[0].node.id // Replace 'yourValue' with the actual value you want to set for proId
              }
            }));
          if (temp.length > 0) {
            storeTempArr.push(temp[0].node);         // this is  old running code
          } else {
            console.log("Image not found in the filtered edges for lastImageRecord:", lastImageRecord);
          }
        } else {
          console.log("No matching edges found for lastImageRecord:", lastImageRecord);
        }
      }
      if (storeTempArr.length > 0) {
        handleLastSelectedImage(storeTempArr);
      }

      for (let j = 0; j < lastImageRecord.length; j++) {
        if (stopApiExecutionRef.current) {
          // If stopApiExecution is true, break out of the loop and stop further API calls
          break;
        }

        setProcessingImageIndex(j);
        const data = lastImageRecord[j];

        const imgOptResponse = await newImageOperations([data]);
        setIsGeneratedImg(true);
        const imgOptResponseWithIds = imgOptResponse.map((result) => ({
          ...result,
          id: data.selected_image_id,
          productId: data.product_id,
        }));

        /* -------------------- Old Code ------------------ */
        responses.push(imgOptResponseWithIds);
        setGeneratedImageData((prevData) => (prevData ? [...prevData, ...responses] : responses));

        await delay(5000);
        setIsGeneratedImg(false);
        setProcessingImageIndex(null);
        // }
      }
      // }

      return responses;
    } catch (error) {
      setIsGeneratedImg(false);
      setPreviousImgLoading(false);
      setProcessingImageIndex(null);
      setError(error.message || 'An error occurred while uploading image urls');
      setStatusFailed(true);
      setTryAgain(true);
      return null;
    }
  }
  // },[lastImageRecord,handleImageInProgress, newImageOperations]);
  useEffect(() => {
    if (!skipAllPreviousExecution && lastImageRecord.length > 0 && !stopApiExecutionRef.current) {
      if (!autoUploadCalledRef.current) {
        autoUploadImage();
        autoUploadCalledRef.current = true;
      }
    }
    else {
      localStorage.setItem('imageLoadingInProgress', false);
    }
  }, [lastImageRecord, skipAllPreviousExecution, stopApiExecutionRef, autoUploadImage])

  // }, [lastImageRecord, edges, skipAllPreviousExecution, handleImageLoadingInProgress,stopApiExecutionRef])

  // This below code is for Toast message on generating image failed
  const toastMarkup = activeToastMessage ? (
    <Toast content="Generating failed" error onDismiss={toggleActive} />
  ) : null;

  // This below code is for processing of replace image toast message
  const replaceToastMessageProcess = replaceProgressToastMessage ? (
    <Toast content="Replacing photo in progress" onDismiss={toggleReplaceProgress} />
  ) : null;

  const replacedToast = replaceDoneToastMessage ? (
    <Toast content="Photo replaced" onDismiss={toggleReplaceDone} />
  ) : null;

  const addNewToastMessageProcess = addNewProgressToastMessage ? (
    <Toast content="Adding new photo in progress" onDismiss={toggleAddNewInProgress} />
  ) : null;

  const addNewToastMessageDone = addNewDoneToastMessage ? (
    <Toast content="New photo added" onDismiss={toggleAddNewDone} />
  ) : null;

  const [isHovered, setIsHovered] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const [modalActive, setModalActive] = useState(false);
  const [modalLastActive, setModalLastActive] = useState(false);

  const [modalImageOriginalData, setModalImageOriginalData] = useState(null);
  const [modalImageGeneratedData, setModalImageGeneratedData] = useState([]);
  const [modalLastImageGeneratedData, setModalLastImageGeneratedData] = useState([]);

  const [selectedGenImgData, setSelectedGenImgData] = useState(null);
  const handleZoomModalToggle = (originalImageData, generatedImgData, gImageData) => {

    // Ensure originalImageData is an array
    const originalDataArray = Array.isArray(originalImageData) ? originalImageData : [];
    const originalSelectedData = originalDataArray.filter((originamImage) => {
      // Check if there is a match in generatedImageData
      return (
        generatedImgData &&
        generatedImgData?.some((gData) =>
          gData?.id === originamImage?.id && gData?.productId === originamImage?.productId
        )
      );
    });

    setModalActive((active) => !active);
    setModalImageOriginalData(originalSelectedData[0]);
    gImageData.id = originalSelectedData[0].id;
    setSelectedGenImgData(gImageData);
    setModalImageGeneratedData(generatedImgData[0]?.generated_images || []);
  };


  const handleLastZoomModalToggle = (originalImageData, generatedImgData, gImageData) => {
    setModalLastActive((active) => !active);
    // Ensure originalImageData is an array
    const originalDataArray = Array.isArray(originalImageData) ? originalImageData : [];

    const originalSelectedData = originalDataArray.filter((originalImage) => {
      // Check if there is a match in generatedImageData
      return (
        generatedImgData.length > 0 &&
        generatedImgData?.some((gData) =>
          gData?.selected_image_id === originalImage?.id && gData?.product_id === originalImage?.productId
        )
      );
    });

    setModalImageOriginalData(originalSelectedData[0]);
    gImageData.id = originalSelectedData[0].id;
    setSelectedGenImgData(gImageData);
    setModalLastImageGeneratedData(generatedImgData[0]?.image_url?.generated_images || []);
  };

  const activator = (
    <Button variant="plain" onClick={handleZoomModalToggle}>
      <Icon source={BlockMinor} tone="base" />
    </Button>
  );

  const lastActivator = (
    <Button variant="plain" onClick={handleLastZoomModalToggle}>
      <Icon source={BlockMinor} tone="base" />
    </Button>
  );

  const handleMouseEnter = (index, productId, imageId, key) => {

    setHoveredIndex({ index, productId, imageId, key });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setIsHovered(false);
  };

  // This below code for Original Image Thumbnail
  const CustomOriginalThumbnail = ({ id, source, style, size, alt, checkedIds, onChange }) => {
    return (
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <img src={source} alt={alt} style={{
          width: size === 'large' ? '100%' : '50%',
          height: 'auto',
          border: '2px solid #ddd',
          borderRadius: '12px',
          display: 'block'
        }} />
      </div>
    );
  };

  const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState(null);
  const handleThumbnailClick = (index, selectedImageData) => {
    // Update the state with the selected thumbnail index
    selectedImageData.keyId = index;
    setSelectedThumbnailIndex(index);

    // Update the state or perform any other action with the selected image data
    setSelectedGenImgData(selectedImageData);
  };
  // for slider Image
  const SliderImageThumbnail = ({ id, source, style, size, alt, checkedIds, onChange, isSelected }) => {
    return (
      <div className="slider-image" style={sliderImage}>
        <img src={source} alt={alt} style={{
          width: '95px',
          height: 'auto',
          border: isSelected ? '2px solid green' : '2px solid #ddd',
          borderRadius: '12px',
          display: 'block'
        }} onClick={() => onChange(id)} />
      </div>
    );
  };


  const StatusFailedThumbnail = ({ id }) => {
    return (
      <div className="status-failed-main-div" style={statusFailedMainDiv} key={id}>
        <div className="status-failed-loading-cover">
          <div
            className="status-failed-inner"
            style={statusFailedInnerDiv}>

            <img alt="generation failed" src={CircleIcon} />
            {/* <FontAwesomeIcon icon={faTimesCircle} style={{ fontSize: '48px', color: 'red' }} /> */}
            <span className="status-generation-txt" style={statusGenerationTxt}>Generation failed</span>
            <div className="try-again-btn" style={tryAgainBtn}>
              <Button onClick={handleTryAgain} cursor="pointer">Try Again</Button>
            </div>
          </div>
        </div>
      </div>

    );
  };

  return (
    <div className="result-view-section" style={resultViewSection}>
      <Layout.Section>
        <div className="result-view-cover" style={resultViewCover}>
          <div className="result-view-title-btn" style={resultViewTitleBtn}>
            <Button variant="primary" size="10">
              3
            </Button>
          </div>
          <div className="result-view-title" style={resultViewTitle}>
            <Text variant="headingLg" as="p">
              Results
            </Text>
            <div className="result-view-title-txt" style={resultViewTitleTxt}>
              <Text variant="bodySm" as="p">Review outputs and choose one to replace your original photo with. Your
                photos are saved here and you can easily switch back.</Text>
            </div>
          </div>
        </div>
        {/* {showSkip && !skipAllPreviousExecution && ( */}
        {/* shouldResetData */}
        {showSkip && (

          <div className="skip-button" style={skipButton}>
            <Button variant="primary" size="10" onClick={handleSkipPreviousRequest}>
              Skip Requests
            </Button>
          </div>
        )}
        <div className="result-product-image-cover" style={resultProductImgCover}>
          {/* {!clearSelectedImage && selectedDataNew.length > 0 && selectedDataNew.map((image, imageIndex) => { */}
          {selectedDataNew.length > 0 && selectedDataNew.map((image, imageIndex) => {

            const matchingGeneratedData = generatedImageData?.find(gData => gData.some(d => d.id === image.id && d.productId === image.productId));

            const isProcessing = processingImageIndex === imageIndex;
            const tempLoading = (staticLoading && processingImageIndex === null) ? true : false;
            const matchingSelectedData = selectedDataNew.filter((image) => {
              return (
                generatedImageData &&
                generatedImageData?.some((gData) =>
                  gData.some((d) => d?.id === image?.id && d?.productId === image?.productId)
                )
              );
            });



            const matchingLastSelectedData = selectedDataNew.filter((image) => {
              return (
                lastImageRecord.length > 0 && lastImageRecord.some((d) => d?.selected_image_id === image?.id && d?.product_id === image?.productId)

              );
            });

            const matchingLastGeneratedData = lastImageRecord.length > 0 && lastImageRecord.filter((data) => {
              return (
                // selectedDataNew.some((d) => d?.id === data?.selected_image_id && d?.productId === data?.product_id && data.image_url !== null &&data.status === 'SUCCESS')
                selectedDataNew.some((d) => d?.id === data?.selected_image_id && d?.productId === data?.product_id) &&
                (data.image_url !== null) &&
                data.status === 'SUCCESS'
              );
            })

            return (
              <div className="pro-thubnail-main-cover" key={imageIndex}>
                <div className="result-thumbnail-inner-div" style={resultThumbnailInnerDiv} key={imageIndex}>
                  {/* <div className="result-thumbnail-inner-div" style={{ display: 'flex', position: 'relative', gap: '13px', flexWrap: 'wrap' }} key={imageIndex}> */}
                  <div className="result-thumbnail-cover" style={resultMainCustomThumbnail}>
                    <div className="result-thumbnail" style={resultThumbnail}>
                      <CustomThumbnail
                        id={image.id}
                        source={image.url != null ? image.url : "https://cdn.shopify.com/s/files/1/0848/0440/3514/products/Main_52f8e304-92d9-4a36-82af-50df8fe31c69.jpg?v=1700660284"} // Provide a default image URL if 'url' is null or undefined
                        size="large"
                        alt={image.altText}
                        style={{ width: '144px', height: 'auto' }}
                      />
                    </div>
                    <div className="result-image-label" style={resultImageLabel}>
                      <Badge size="medium">Original</Badge>
                    </div>
                  </div>

                  {/* Status failed loading  */}
                  {statusFailed && !tryAgain && (

                    <div className="result-thumbnail-cover">
                      <div className="result-thumbnail" style={resultThumbnail}>
                        <StatusFailedThumbnail id={1} />
                      </div>
                    </div>
                  )}
                  {/* ---------------------- */}

                  {/* This is for loader */}

                  {tempLoading && (imageIndex === 0) && (
                    <div className="result-thumbnail-cover">
                      <div className="result-thumbnail" style={resultThumbnail}>
                        <LoadingThumbnail
                          id={1}
                          pId={1}
                          changeModelData={true}
                          imageGenerateStatus={`CREATED`}
                          {...generatedImageData}
                        //  isGeneratedImg={isGeneratedImg && isStaticProcessing}
                        />
                      </div>
                    </div>
                  )}

                  <div className="result-thumbnail-cover">
                    <div className="result-thumbnail" style={resultThumbnail}>
                      {image.id && image.productId && isProcessing && (
                        <LoadingThumbnail
                          id={image.id}
                          pId={image.productId}
                          changeModelData={changeModelData?.isGenerated}
                          imageGenerateStatus={imageGenerateStatus}
                          {...generatedImageData}
                          isGeneratedImg={isGeneratedImg && isProcessing}
                        />
                      )}
                    </div>
                  </div>

                  {
                    matchingGeneratedData !== undefined ? (
                      matchingGeneratedData.map((image) => {
                        const matchingRecord = lastImageRecord.length > 0 && lastImageRecord.find(
                          (lastData) =>
                            lastData.selected_image_id === image.id &&
                            lastData.product_id === image.productId
                          // lastData.status === 'CREATED'
                        );
                        if (matchingRecord) {
                          return (
                            <div className="result-thumbnail-cover" key={`LastloadingThumbnail-${image.id}`}>
                              <div className="result-thumbnail" style={resultThumbnail}>
                                <LastRecordLoadingThumbnail
                                  id={image.id}
                                  pId={image.productId}
                                  changeModelData={true}
                                  imageGenerateStatus={image.status}
                                  {...generatedImageData}
                                  isGeneratedImg={isGeneratedImg && isProcessing}
                                />
                              </div>
                            </div>
                          );
                        }

                        return null;
                      })
                    ) : (
                      !skipAllPreviousExecution && lastImageRecord.length > 0 && lastImageRecord.map((lastData) => {
                        if (!stopCallingLoadingState && lastData.selected_image_id === image.id && lastData.product_id === image.productId && lastData.status === 'CREATED') {

                          return (
                            <div className="result-thumbnail-cover" key={`loadingThumbnail-${image.id}`}>
                              <div className="result-thumbnail" style={resultThumbnail}>
                                {lastData.selected_image_id && lastData.product_id === image.productId && (
                                  <LastRecordLoadingThumbnail
                                    id={image.id}
                                    pId={image.productId}
                                    changeModelData={true}
                                    imageGenerateStatus={lastData.status}
                                    {...generatedImageData}
                                    isGeneratedImg={isGeneratedImg && isProcessing}
                                  />
                                )}
                              </div>
                            </div>
                          );
                        }
                        return null;
                      })
                    )
                  }


                  {/* ---------------------- */}

                  {matchingGeneratedData && matchingGeneratedData.length > 0 ? matchingGeneratedData.map((d, key) => (
                    <React.Fragment key={key}>
                      {image.id === d.id && image.productId === d.productId && d?.generated_images.map((data, dataIndex) => {
                        const id = image.id;
                        const productId = image.productId;
                        const keyId = dataIndex;

                        const altText = image.altText;
                        const height = image.height;
                        const width = image.width;
                        const temp = {
                          ...data,
                          id,
                          keyId,
                          productId,
                          altText,
                          height,
                          width,
                        };


                        return (
                          <div className={`result-thumbnail-inner-div`} style={resultThumbnailInnerDiv} key={dataIndex}>
                            <div className="result-thumbnail-cover" style={resultThumbnailCover}
                              onMouseEnter={() => handleMouseEnter(dataIndex, d.productId, image.id, key)}
                              onMouseLeave={() => handleMouseLeave(dataIndex)}>
                              <>
                                <div className="result-thumbnail" style={resultThumbnail}>
                                  <CustomThumbnail
                                    id={dataIndex}
                                    source={data.image_url != null ? data.image_url : "https://cdn.shopify.com/s/files/1/0848/0440/3514/products/Main_52f8e304-92d9-4a36-82af-50df8fe31c69.jpg?v=1700660284"} // Provide a default image URL if 'url' is null or undefined
                                    size="large"
                                    alt={data.positive_prompt}
                                    style={{ width: '144px', height: 'auto' }}
                                  />
                                </div>
                              </>
                              {replaceChangedImg?.image?.keyId === dataIndex && replaceChangedImg !== null && replaceChangedImg?.image?.id === id && (
                                <div className="result-image-label" style={resultImageLabel}>
                                  <Badge size="medium" tone="success">Currenly live</Badge>
                                </div>
                              )}
                              {addedNewProductImg?.newImages[0]?.keyId === dataIndex && addedNewProductImg?.newImages[0]?.oldImageId === image.id && addedNewProductImg !== null && addedNewProductImg?.product?.id === productId && (
                                <div className="result-image-label" style={resultImageLabel}>
                                  <Badge size="medium" tone="success">Added as new</Badge>
                                </div>
                              )}
                              {isHovered && hoveredIndex?.index === dataIndex && hoveredIndex?.productId === d.productId && hoveredIndex?.imageId === image.id && (
                                <>

                                  <div className="result-zoom-image-label" style={resultZoomImageLabel}>
                                    <Tooltip content="Zoom">
                                      <Button variant="plain"
                                        onClick={() => handleZoomModalToggle(matchingSelectedData, matchingGeneratedData, {
                                          keyId: dataIndex,
                                          image_url: data?.image_url,
                                          background_prompt: data?.background_prompt,
                                          negative_prompt: data?.negative_prompt,
                                          positive_prompt: data?.positive_prompt
                                        })}><Icon source={BlockMinor} tone="base" /></Button>
                                    </Tooltip>
                                  </div>

                                  <div className="btn-cover" style={btnCover}>
                                    <Form method="post">
                                      <div className="replace-btn">
                                        <input type="hidden" name="userData" value={JSON.stringify(temp)} />
                                        {(replaceFlag && productId) ? (
                                          <Button submit onClick={handleReplaceClick}
                                            loading={replaceFlag}>Replace</Button>
                                        ) : (
                                          // (!imgReplaceOnce && productId) && (
                                          //   <Button submit onClick={handleReplaceClick}>Replace</Button>)
                                          <Button submit onClick={handleReplaceClick}>Replace</Button>

                                        )}
                                      </div>
                                    </Form>
                                    <Form method="post">
                                      <div className="add-as-new-btn">
                                        <input type="hidden" name="addNewProductImage" value={JSON.stringify(temp)} />
                                        {addNewImgFlag && addedNewProductImg == null ? (
                                          <Button submit onClick={handleAddNewImageClick} loading>Add as new</Button>
                                        ) : (
                                          <Button submit onClick={handleAddNewImageClick}>Add as new</Button>
                                        )}
                                      </div>
                                    </Form>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        )
                        // }
                      })}
                    </React.Fragment>
                  ))
                    :
                    matchingLastGeneratedData && matchingLastGeneratedData.length > 0 ? matchingLastGeneratedData.map((d, key) => (

                      <React.Fragment key={key}>
                        {image.id === d.selected_image_id && image.productId === d.product_id && d?.image_url?.generated_images.map((data, dataIndex) => {
                          const id = image.id;
                          const productId = image.productId;
                          const keyId = dataIndex;

                          const altText = image.altText;
                          const height = image.height;
                          const width = image.width;
                          const temp = {
                            ...data,
                            id,
                            keyId,
                            productId,
                            altText,
                            height,
                            width,
                          };

                          return (
                            <div className={`result-thumbnail-inner-div`} style={resultThumbnailInnerDiv} key={dataIndex}>
                              <div className="result-thumbnail-cover" style={resultThumbnailCover}
                                onMouseEnter={() => handleMouseEnter(dataIndex, d.product_id, image.id, key)}
                                onMouseLeave={() => handleMouseLeave(dataIndex)}>
                                <>
                                  <div className="result-thumbnail" style={resultThumbnail}>
                                    <CustomThumbnail
                                      id={dataIndex}
                                      source={data.image_url != null ? data.image_url : "https://cdn.shopify.com/s/files/1/0848/0440/3514/products/Main_52f8e304-92d9-4a36-82af-50df8fe31c69.jpg?v=1700660284"} // Provide a default image URL if 'url' is null or undefined
                                      size="large"
                                      alt={data.positive_prompt}
                                      style={{ width: '144px', height: 'auto' }}
                                    />
                                  </div>
                                </>
                                {replaceChangedImg?.image?.keyId === dataIndex && replaceChangedImg !== null && replaceChangedImg?.image?.id === id && (
                                  <div className="result-image-label" style={resultImageLabel}>
                                    <Badge size="medium" tone="success">Currenly live</Badge>
                                  </div>
                                )}
                                {addedNewProductImg?.newImages[0]?.keyId === dataIndex && addedNewProductImg?.newImages[0]?.oldImageId === image.id && addedNewProductImg !== null && addedNewProductImg?.product?.id === productId && (
                                  <div className="result-image-label" style={resultImageLabel}>
                                    <Badge size="medium" tone="success">Added as new</Badge>
                                  </div>
                                )}
                                {/* {isHovered && hoveredIndex?.index === dataIndex && hoveredIndex?.productId === d.product_id && hoveredIndex?.imageId === data.id && ( */}

                                {isHovered && hoveredIndex?.index === dataIndex && hoveredIndex?.productId === d.product_id && hoveredIndex?.imageId === image.id && (

                                  <>

                                    <div className="result-zoom-image-label" style={resultZoomImageLabel}>
                                      <Tooltip content="Zoom">
                                        <Button variant="plain"
                                          onClick={() => handleLastZoomModalToggle(matchingLastSelectedData, matchingLastGeneratedData, {
                                            keyId: dataIndex,
                                            image_url: data?.image_url,
                                            background_prompt: data?.background_prompt,
                                            negative_prompt: data?.negative_prompt,
                                            positive_prompt: data?.positive_prompt
                                          })}><Icon source={BlockMinor} tone="base" /></Button>
                                      </Tooltip>
                                    </div>

                                    <div className="btn-cover" style={btnCover}>
                                      <Form method="post">
                                        <div className="replace-btn">
                                          <input type="hidden" name="userData" value={JSON.stringify(temp)} />
                                          {(replaceFlag && productId) ? (
                                            <Button submit onClick={handleReplaceClick}
                                              loading={replaceFlag}>Replace</Button>
                                          ) : (
                                            // (!imgReplaceOnce && productId) && (
                                            //   <Button submit onClick={handleReplaceClick}>Replace</Button>)
                                            <Button submit onClick={handleReplaceClick}>Replace</Button>
                                          )}
                                        </div>
                                      </Form>
                                      <Form method="post">
                                        <div className="add-as-new-btn">
                                          <input type="hidden" name="addNewProductImage" value={JSON.stringify(temp)} />
                                          {addNewImgFlag && addedNewProductImg == null ? (
                                            <Button submit onClick={handleAddNewImageClick} loading>Add as new</Button>
                                          ) : (
                                            <Button submit onClick={handleAddNewImageClick}>Add as new</Button>
                                          )}
                                        </div>
                                      </Form>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        }
                        )}
                      </React.Fragment>
                    )) : null}

                </div>
                <div className="thumbnial-divider" style={thumbnailDivider}>
                  <Divider borderColor="border" />
                </div>
              </div>
            )
          })}

          {modalActive ? (
            <div className="modal-div">
              {(() => {
                const id = modalImageOriginalData.id;
                const productId = modalImageOriginalData.productId;
                const altText = modalImageOriginalData.altText;
                const height = modalImageOriginalData.height;
                const width = modalImageOriginalData.width;
                // console.log('Selected Gen Img Data ==>', selectedGenImgData);
                const temp = {
                  ...selectedGenImgData,
                  id,
                  productId,
                  altText,
                  height,
                  width,
                };
                return (
                  <Frame>
                    <Modal
                      size="large"
                      activator={activator}
                      open={modalActive}
                      onClose={() => setModalActive(false)}
                      title="Preview"
                      style={{ color: 'red' }}

                    >
                      <Modal.Section>
                        <div className="modal-parent-div" style={modalParentDiv}>
                          <div className="original-img-div" style={originalImgDiv}>
                            <div className="original-txt" style={originalTxt}>
                              <Text variant="headingLg" as="p">
                                Original
                              </Text>
                            </div>
                            <div className="original-img">
                              <CustomOriginalThumbnail
                                source={modalImageOriginalData?.url} // Provide a default image URL if 'url' is null or undefined
                                size="large"
                                alt={modalImageOriginalData?.altText}
                                style={{ width: modalImageOriginalData?.width, height: modalImageOriginalData?.height }}
                              />
                            </div>
                          </div>
                          <div className="generated-img-div" style={generatedImgDiv}>
                            <div className="generated-txt" style={generatedTxt}>
                              <Text variant="headingLg" as="p">
                                Generated
                              </Text>
                            </div>
                            <div className="generated-img-cover" style={generatedImgCover}>
                              <div className="generated-img">
                                <CustomOriginalThumbnail
                                  source={selectedGenImgData?.image_url}
                                  size="large"
                                  alt={`${selectedGenImgData?.positive_prompt},${selectedGenImgData?.negative_prompt}`}
                                  style={{ width: '144px', height: 'auto' }}
                                />
                              </div>
                              {replaceChangedImg != null && replaceChangedImg.image.keyId === selectedGenImgData.keyId && (
                                <div className="result-image-label" style={resultImageLabel}>
                                  <Badge size="medium" tone="success">Currenly live</Badge>
                                </div>
                              )}

                              {addedNewProductImg != null && addedNewProductImg?.newImages.some(img => img.keyId === selectedGenImgData.keyId && img.oldImageId === selectedGenImgData.id) && addedNewProductImg !== null && addedNewProductImg?.product?.id === productId && (
                                <div className="result-image-label" style={resultImageLabel}>
                                  <Badge size="medium" tone="success">Added as new</Badge>
                                </div>
                              )}
                              <>
                                <div className="btn-cover" style={btnCover2}>
                                  <Form method="post">
                                    <div className="replace-btn">
                                      <input type="hidden" name="userData" value={JSON.stringify(temp)} />
                                      {replaceFlag && productId ? (
                                        <Button submit onClick={handleReplaceClick}
                                          loading={replaceFlag}>Replace</Button>
                                      ) : (
                                        // !imgReplaceOnce && (
                                        //   <Button submit onClick={handleReplaceClick}>Replace</Button>)
                                        <Button submit onClick={handleReplaceClick}>Replace</Button>
                                      )}
                                    </div>
                                  </Form>
                                  <Form method="post">
                                    <div className="add-as-new-btn">
                                      <input type="hidden" name="addNewProductImage" value={JSON.stringify(temp)} />
                                      {addNewImgFlag && productId && addedNewProductImg == null ? (
                                        <Button submit onClick={handleAddNewImageClick} loading={addNewImgFlag}>Add as new</Button>
                                      ) : (
                                        <Button submit onClick={handleAddNewImageClick}>Add as new</Button>
                                      )}
                                    </div>
                                  </Form>
                                </div>

                              </>
                            </div>
                            <div className="slider-img" style={sliderImgThumbnailStyle}>
                              {modalImageGeneratedData.length > 0 && modalImageGeneratedData.map((data, index) => (

                                <SliderImageThumbnail
                                  key={index}
                                  source={data.image_url}
                                  size="large"
                                  alt={`${data.positive_prompt},${data.negative_prompt}`}
                                  style={{
                                    width: 'auto',
                                    cursor: 'pointer',
                                    border: selectedThumbnailIndex === index ? '2px solid green' : 'none',
                                  }}
                                  isSelected={selectedThumbnailIndex === index}
                                  onChange={() => handleThumbnailClick(index, data)}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </Modal.Section>
                    </Modal>
                  </Frame>
                );
              })()}
            </div>
          ) : modalLastActive ? (

            <div className="modal-div">
              {(() => {
                const id = modalImageOriginalData.id;
                const productId = modalImageOriginalData.productId;
                const altText = modalImageOriginalData.altText;
                const height = modalImageOriginalData.height;
                const width = modalImageOriginalData.width;
                const temp = {
                  ...selectedGenImgData,
                  id,
                  productId,
                  altText,
                  height,
                  width,
                };
                return (
                  <Frame>
                    <Modal
                      size="large"
                      activator={lastActivator}
                      open={modalLastActive}
                      onClose={() => setModalLastActive(false)}
                      title="Preview"
                      style={{ color: 'red' }}

                    >
                      <Modal.Section>
                        <div className="modal-parent-div" style={modalParentDiv}>
                          <div className="original-img-div" style={originalImgDiv}>
                            <div className="original-txt" style={originalTxt}>
                              <Text variant="headingLg" as="p">
                                Original
                              </Text>
                            </div>
                            <div className="original-img">
                              <CustomOriginalThumbnail
                                source={modalImageOriginalData?.url} // Provide a default image URL if 'url' is null or undefined
                                size="large"
                                alt={modalImageOriginalData?.altText}
                                style={{ width: modalImageOriginalData?.width, height: modalImageOriginalData?.height }}
                              />
                            </div>
                          </div>
                          <div className="generated-img-div" style={generatedImgDiv}>
                            <div className="generated-txt" style={generatedTxt}>
                              <Text variant="headingLg" as="p">
                                Generated
                              </Text>
                            </div>
                            <div className="generated-img-cover" style={generatedImgCover}>
                              <div className="generated-img">
                                <CustomOriginalThumbnail
                                  source={selectedGenImgData?.image_url}
                                  size="large"
                                  alt={`${selectedGenImgData?.positive_prompt},${selectedGenImgData?.negative_prompt}`}
                                  style={{ width: '144px', height: 'auto' }}
                                />
                              </div>
                              {replaceChangedImg != null && replaceChangedImg.image.keyId === selectedGenImgData.keyId && (
                                <div className="result-image-label" style={resultImageLabel}>
                                  <Badge size="medium" tone="success">Currenly live</Badge>
                                </div>
                              )}
                              {addedNewProductImg != null && addedNewProductImg?.newImages.some(img => img.keyId === selectedGenImgData.keyId && img.oldImageId === selectedGenImgData.id) && addedNewProductImg !== null && addedNewProductImg?.product?.id === productId && (
                                <div className="result-image-label" style={resultImageLabel}>
                                  <Badge size="medium" tone="success">Added as new</Badge>
                                </div>
                              )}
                              <>
                                <div className="btn-cover" style={btnCover2}>
                                  <Form method="post">
                                    <div className="replace-btn">
                                      <input type="hidden" name="userData" value={JSON.stringify(temp)} />
                                      {replaceFlag && productId ? (
                                        <Button submit onClick={handleReplaceClick}
                                          loading={replaceFlag}>Replace</Button>
                                      ) : (
                                        // !imgReplaceOnce && (
                                        //   <Button submit onClick={handleReplaceClick}>Replace</Button>)
                                        <Button submit onClick={handleReplaceClick}>Replace</Button>
                                      )}
                                    </div>
                                  </Form>
                                  <Form method="post">
                                    <div className="add-as-new-btn">
                                      <input type="hidden" name="addNewProductImage" value={JSON.stringify(temp)} />
                                      {addNewImgFlag && productId && addedNewProductImg == null ? (
                                        <Button submit onClick={handleAddNewImageClick} loading={addNewImgFlag}>Add as new</Button>
                                      ) : (
                                        <Button submit onClick={handleAddNewImageClick}>Add as new</Button>
                                      )}
                                    </div>
                                  </Form>
                                </div>

                              </>
                            </div>
                            <div className="slider-img" style={sliderImgThumbnailStyle}>
                              {modalLastImageGeneratedData.length > 0 && modalLastImageGeneratedData.map((data, index) => (

                                <SliderImageThumbnail
                                  key={index}
                                  source={data.image_url}
                                  size="large"
                                  alt={`${data.positive_prompt},${data.negative_prompt}`}
                                  style={{
                                    width: 'auto',
                                    cursor: 'pointer',
                                    border: selectedThumbnailIndex === index ? '2px solid green' : 'none',
                                  }}
                                  isSelected={selectedThumbnailIndex === index}
                                  onChange={() => handleThumbnailClick(index, data)}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </Modal.Section>
                    </Modal>
                  </Frame>
                );
              })()}
            </div>
          ) : null}

        </div>
        <div style={{ height: '250px' }}>
          <Frame>
            {toastMarkup}
          </Frame>

          {replaceFlag && replaceChangedImg == null ? (
            <Frame>
              {replaceToastMessageProcess}
            </Frame>
          ) : (
            <Frame>
              {replacedToast}
            </Frame>
          )}

          {addNewImgFlag && addedNewProductImg == null ? (
            <Frame>
              {addNewToastMessageProcess}
            </Frame>
          ) : addedNewProductImg !== null ? (
            <Frame>
              {addNewToastMessageDone}
            </Frame>
          ) : null}
        </div>
      </Layout.Section>
    </div>
  );
}

export default ResultSection;
