import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLoaderData } from "@remix-run/react";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [selectedDataNew, setSelectedDataNew] = useState([]);
  const [changeModelData, setChangeModelData] = useState(null);
  const [generateHandler, setGenerateHandler] = useState(false);
  const [replaceImgData, setReplaceImgData] = useState(null);
  const [adminData, setAdminData] = useState(null); // Assuming you want to use adminData
  const { getPurchasePlan } = useLoaderData();

  const [apiUsageProgressBar, setAPIUsageProgressBar] = useState(() => {
    // Initialize with the value from localStorage or default to 0
    // const apiUsage = getPurchasePlan.length > 0 ? getPurchasePlan[0].api_usage_count : typeof localStorage !== 'undefined' ? localStorage.getItem('API_USE_PROGRESS_BAR') : null;
    const apiUsage = getPurchasePlan.length > 0 ? getPurchasePlan[0].api_usage_count : null;
    // console.log('apiUsage ==>', apiUsage);
    const initialVal = apiUsage !== null ? parseInt(apiUsage, 10) : 0;
    return initialVal;
  });

  const [apiTotalProgressBar, setAPITotalProgressBar] = useState(() => {
    // Initialize with the value from localStorage or default to 0
    // const apiUsage = getPurchasePlan.length > 0 ? getPurchasePlan[0].api_usage_count : typeof localStorage !== 'undefined' ? localStorage.getItem('API_USE_PROGRESS_BAR') : null;
    const storedApiUsage = typeof localStorage !== 'undefined' ? localStorage.getItem('API_TOTAL_PROGRESS_BAR') : null;

    // console.log('Initial Stored Api Usage ==>', storedApiUsage);

    // console.log({storedApiUsage});
    const apiUsage = getPurchasePlan.length > 0 ? getPurchasePlan[0].max_limit : null;

    // console.log('Initial API Usage ==>', apiUsage);
    // const apiUsage = getPurchasePlan.length > 0 ? getPurchasePlan[0].max_limit : null;

    const initialVal = storedApiUsage !== null ? parseInt(storedApiUsage, 10) : (apiUsage !== null ? parseInt(apiUsage, 10) : 10);

    // console.log('Initial Val ==>', initialVal);
    // console.log('initialVal ==>', initialVal);
    // const initialVal = apiUsage !== null ? parseInt(apiUsage, 10) : 0;
    return initialVal;
  });

  const [imageInProgress, setImageInProgress] = useState(false);
  const [lastSelectedImage, setLastSelectedImage] = useState(null);
  const [imageLoadingInProgress, setImageLoadingInProgress] = useState();
  useEffect(() => {
    const storedImageLoadingInProgress = typeof localStorage !== 'undefined' ? localStorage.getItem('imageLoadingInProgress') : null;
    if (storedImageLoadingInProgress !== null) {
      setImageLoadingInProgress(storedImageLoadingInProgress === 'true');
    }
  }, []);

  const setNewData = (newData) => {
    setSelectedDataNew(newData);
  };

  const handleLastSelectedImage = (newVal) => {
    setLastSelectedImage(newVal);
  }

  const setChangeModel = (newData) => {
    setChangeModelData(newData);
  }

  const generateChangeStatus = (newData) => {
    setGenerateHandler(newData)
  }

  const handleReplaceImgData = (newData) => {
    setReplaceImgData(newData)
  }

  const handleAdminData = (newData) => {
    setAdminData(newData)
  }

  const handleAPIUsageChange = (newVal) => {
    if (newVal === 0) {
      if (apiUsageProgressBar === apiTotalProgressBar) {
        setAPIUsageProgressBar(0); 
        localStorage.setItem('API_USE_PROGRESS_BAR', 0); 
      } else {
        setAPIUsageProgressBar(newVal); 
        localStorage.setItem('API_USE_PROGRESS_BAR', '0'); 
      }
    } else {
      setAPIUsageProgressBar((prevValue) => {
        const updatedValue = prevValue + newVal;
        localStorage.setItem('API_USE_PROGRESS_BAR', `${updatedValue}`);
        return updatedValue;
      });
    }
  };

  const handleAPITotalChange = (newVal) => {
    setAPITotalProgressBar(newVal);
    localStorage.setItem('API_TOTAL_PROGRESS_BAR', `${newVal}`);
  };

  const handleImageInProgress = (value) => {
    setImageInProgress(value);
  }

  const handleImageLoadingInProgress = (value) => {
    setImageLoadingInProgress(value)
  }

  return (
    <DataContext.Provider value={{ selectedDataNew, setNewData, lastSelectedImage, handleLastSelectedImage, changeModelData, setChangeModel, generateHandler, generateChangeStatus, replaceImgData, handleReplaceImgData, adminData, handleAdminData, apiUsageProgressBar, handleAPIUsageChange, imageInProgress, handleImageInProgress, imageLoadingInProgress, handleImageLoadingInProgress, apiTotalProgressBar, handleAPITotalChange }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  return useContext(DataContext);
};
