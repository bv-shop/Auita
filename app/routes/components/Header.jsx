import React, { useEffect, useRef } from 'react';
import { useData } from '../DataContext';
import logoSvg from '../../public/assets/images/Logo.svg';
import { useLoaderData } from "@remix-run/react";
import { headeLogoCover, headerMainCover, logo, headerProgressBar, commonHederStyle, headerTxtCover, headerProgressBarTitleCover, purchaseButton } from '../style/Faq_Style';

const Header = ({ handleFaqButtonClick, handleOpenSubscriptionModal }) => {
    const { apiUsageProgressBar, apiTotalProgressBar } = useData();
    const { getPurchasePlan } = useLoaderData();
    useEffect(() => {
        if (apiUsageProgressBar !== null && getPurchasePlan.length > 0) {
            localStorage.setItem('API_USE_PROGRESS_BAR', `${apiUsageProgressBar}`);
        }
        if (apiTotalProgressBar !== null && getPurchasePlan.length > 0) {
            localStorage.setItem('API_TOTAL_PROGRESS_BAR', `${apiTotalProgressBar}`);
        }
    }, [apiUsageProgressBar, apiTotalProgressBar, getPurchasePlan]);

    // const handleOpenSubscriptionModalCallback = useCallback(() => {
    //     handleOpenSubscriptionModal();
    //   }, [handleOpenSubscriptionModal]);

    const handleOpenSubscriptionModalRef = useRef(handleOpenSubscriptionModal);
    useEffect(() => {
        const handleOpenSubscriptionModal = handleOpenSubscriptionModalRef.current;
        if (getPurchasePlan.length > 0 && apiUsageProgressBar === (getPurchasePlan.length > 0 ? parseInt(getPurchasePlan[0].max_limit) : 10)) {
            // handleOpenSubscriptionModalCallback();
            handleOpenSubscriptionModal();
        }
    }, [getPurchasePlan, apiUsageProgressBar])

    const storedApiTotal = typeof localStorage !== 'undefined' ? localStorage.getItem('API_TOTAL_PROGRESS_BAR') : null;
    const storedApiUsage = typeof localStorage !== 'undefined' ? localStorage.getItem('API_USE_PROGRESS_BAR') : null;

    const totalItems = getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Trial' && apiTotalProgressBar === 100 ? 100 : getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Trial' ? parseInt(getPurchasePlan[0].max_limit) : storedApiTotal !== null && parseInt(storedApiTotal) === 100 ? 100 : 10;

    
    const completedItems = storedApiUsage != null && getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Trial' ? parseInt(storedApiUsage) : parseInt(apiUsageProgressBar); // Adjust this based on your completed count
    
    const remainingCalls = (totalItems - completedItems)
    const progressPercentage = (completedItems / totalItems) * 100;
    
    const purchasePlan = getPurchasePlan.length > 0 ? getPurchasePlan[0].purchase_plan : 'Trial';
    const isTrial = purchasePlan === 'Trial' && remainingCalls !== 0;
    const isApiTotalProgressBar100 = apiTotalProgressBar === 100;
    const buttonText = isApiTotalProgressBar100 ? 'Plans' : isTrial ? 'Trial' : purchasePlan === 'Basic' ? 'Plans' : 'Purchase';

    return (
        <div className='header-main-cover' style={headerMainCover}>
            <div className="header-logo-cover" style={headeLogoCover}>
                <img src={logoSvg} alt="Logo" style={logo} />
            </div>
            <div className="common-div" style={commonHederStyle}>
                <div className="header-progress-bar-title-cover" style={headerProgressBarTitleCover}>
                    <div style={{ display: 'flex' }}>
                        <h3 className='progress-count' style={{
                            fontWeight: '500',
                            fontSize: '12px',
                            lineHeight: '20px',
                            textAlign: 'right',
                            color: remainingCalls === 0 ? '#FF1313' : '#4000FF',
                            marginRight: '4px'
                        }}>{ completedItems } / {storedApiTotal != null ? apiTotalProgressBar : totalItems} free</h3>

                        {/* }}>{getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Trial' && apiTotalProgressBar == 100 && checkapicalls ? (completedItems - 10) : completedItems} / {storedApiTotal != null ? apiTotalProgressBar : totalItems} free</h3> */}
                        
                        <h3 className='progress-txt' style={{
                            fontWeight: '500',
                            fontSize: '13px',
                            lineHeight: '20px',
                            textAlign: 'right',
                        }}> generations left</h3></div>
                    <div className="header-progress-bar" style={headerProgressBar} >
                        <div
                            className='progressbar'
                            style={{
                                width: '182px',
                                height: '7px',
                                borderRadius: '15px',
                                background: '#DCDDDF',
                                overflow: 'hidden', // Ensure the progress bar doesn't extend beyond the fixed width
                            }}
                        >
                            <div
                                style={{
                                    width: `${progressPercentage}%`,
                                    height: '100%',
                                    background: '#4000FF',
                                }}
                            ></div>
                        </div>
                    </div>

                </div>
                <div className="header-txt-cover" style={headerTxtCover}>
                    {/* <button type='button' className='purchase-btn' style={purchaseButton} onClick={handleOpenSubscriptionModal}>{(getPurchasePlan.length > 0 ? getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan : 'Trial') === 'Trial' && remainingCalls !== 0 ? `Trial` : (getPurchasePlan.length > 0 ? getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan : 'Trial') === 'Basic' ? `Plans` : `Purchase`}</button> */}

                    <button type='button' className='purchase-btn' style={purchaseButton} onClick={handleOpenSubscriptionModal}>{buttonText}</button>

                </div>
            </div>
        </div>
    );
};

export default Header;
