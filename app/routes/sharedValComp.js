let sharedValues = {};
let replaceImgData = {};
let adminData = {};
export const setSharedValues = (values) => {
  sharedValues = { ...sharedValues, ...values };
};

export const getSharedValues = () => ({ ...sharedValues });

export const setReplaceImgValues = (values) => {
  replaceImgData = { ...replaceImgData, ...values };
};

export const getReplaceImgValues = () => ({ ...replaceImgData });

export const setAdminValues = (values) => {
  adminData = { ...adminData, ...values };
};

export const getAdminValues = () => ({ ...adminData });
