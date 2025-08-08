import React, { useState } from 'react';
import { Frame, Modal, Spinner } from '@shopify/polaris';
import { Form, useLoaderData } from "@remix-run/react";
import { useData } from '../DataContext';
import {
    customReqDiv,
} from '../style/Common_Style';

import { progressCount, progressTxt, headerProgressBar } from '../style/Faq_Style';

function SubscriptionModal({ setOpenSubscription }) {
    const [active, setActive] = useState(true); // Set initial state to true
    const { shopId, getPurchasePlan } = useLoaderData();
    const { apiUsageProgressBar, apiTotalProgressBar } = useData();
    // const [purchaseplan, setPurchasePlan] = useState(false);
    const [purchaseInProccess, setPurchaseInProccess] = useState(false);
    const handleChooseBundle = async ({ plan, reqCall, price }) => {
        setPurchaseInProccess(true);
        const purchasePlanReqBody = {
            storeUrl: shopId,
            purchasePlan: plan,
            maxLimit: reqCall,
            apiUsageCount: 0,
        };
        try {
            localStorage.setItem('purchasePlanReqBody', JSON.stringify(purchasePlanReqBody));
        } catch (error) {
            console.error('Error storing object in local storage:', error);
        }
    }

    // useEffect(() => {
    //     if (apiUsageProgressBar !== null && getPurchasePlan.length > 0) {
    //         localStorage.setItem('API_USE_PROGRESS_BAR', 0);
    //     }
    // }, [apiUsageProgressBar, getPurchasePlan ]);



    const CustomPricePlanCard1 = ({ plan, reqCall, reqText, price, perRequestPrice, textLabel, handleChooseBundle }) => {
        const handleClick = () => {
            handleChooseBundle({ plan, reqCall, price });
        };

        const storedApiTotal = typeof localStorage !== 'undefined' ? localStorage.getItem('API_TOTAL_PROGRESS_BAR') : null;
        const totalItems = getPurchasePlan.length > 0 ? parseInt(getPurchasePlan[0].max_limit) : 10; // Adjust this based on your total count
        const completedItems = storedApiTotal != null && storedApiTotal != 100 ? parseInt(apiUsageProgressBar) : 0; // Adjust this based on your completed count
        const remainingCalls = getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic' ? 0 : (totalItems - completedItems)
        const progressPercentage = (completedItems / totalItems) * 100;

        return (
            <div className='custom-paln-card-cover' style={{
                display: 'flex',
                flexDirection: 'column',
                width: '304px',
                height: '452px',
                // background: '#F4F4F4',
                background: plan === 'Trial' ? '#F4F4F4' : '#4000FF',
                borderRadius: '20px',
                position: 'relative',
                // cursor: 'pointer',
                border: '1px',
                alignItems: 'center',
            }} >
                <div className="custom-request-div" style={customReqDiv}>
                    <div className='purchase-pan-box-txt1'>
                        <h3 className='box-txt1' style={{
                            fontSize: '16px',
                            lineHeight: '20px',
                            fontWeight: '650',
                            textAlign: 'center',
                            fontVariant: 'slant-zero',
                            color: plan === 'Trial' ? '#000000' : '#FFFFFF'
                        }}>
                            {plan}
                        </h3>
                    </div>
                    <div className='purchase-pan-box1-txt2' style={{
                        marginTop: '40px',
                    }}>
                        <h3 className='box1-txt2' style={{
                            fontWeight: '650',
                            fontSize: '40px',
                            lineHeight: '32px',
                            textAlign: 'center',
                            fontVariant: 'slashed-zero',
                            color: plan === 'Trial' ? '#000000' : '#FFFFFF'

                        }}>
                            {reqCall}
                        </h3>
                    </div>
                    <div className='purchase-pan-box2-txt2' >
                        <h3 className='box2-txt2' style={{
                            fontWeight: '650',
                            fontSize: '28px',
                            lineHeight: '32px',
                            textAlign: 'center',
                            fontVariant: 'slashed-zero',
                            color: plan === 'Trial' ? '#000000' : '#FFFFFF'

                        }}>
                            {reqText}
                        </h3>
                    </div>
                    <div className='purchase-pan-box-txt3' style={{
                        width: '240px',
                        height: '18.37px',
                        marginTop: '14px',
                    }}>
                        <h3 className='box-txt3' style={{
                            fontWeight: '450',
                            fontSize: '13px',
                            lineHeight: '20px',
                            textAlign: 'center',
                            fontVariant: 'slashed-zero',
                            color: plan === 'Trial' ? '#4A4A4A80' : '#FFFFFF99'
                        }}>
                            {textLabel}
                        </h3>
                    </div>
                    <div className='purchase-pan-box-txt4' style={{
                        marginTop: '40px',
                        display: 'flex',
                        // display: getPurchasePlan[0].purchase_plan === plan ? 'flex' : 'none',
                        flexDirection: 'column',
                        alignItems: 'center',
                        // visibility: (getPurchasePlan.length > 0 ? getPurchasePlan[0].purchase_plan : 'Trial') === plan ? 'visible' : 'hidden'
                    }}>
                        <div style={{ display: 'flex' }}>
                            <p className='progress-count'
                                style={{
                                    ...progressCount,
                                    // color: plan === 'Trial' ? '#4A4A4A80' : '#FFFFFF', // Replace 'defaultColor' with your default color
                                    // color: remainingCalls === 0 ? '#FF1313' :'#4000FF',
                                    // color: getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic' ? '#4A4A4A80' : plan === 'Trial' && remainingCalls !== 0  ? '#4A4A4A80' : '#FF1313',
                                    color: (getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic') || (plan === 'Trial' && remainingCalls !== 0) ? '#4A4A4A80' : '#FF1313',
                                    marginRight: '4px'
                                }}
                            >{completedItems} / {getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic' ? 10 : totalItems} free</p>
                            <p className='progress-txt'
                                style={{
                                    ...progressTxt,
                                    color: plan === 'Trial' ? '#1B1D1D' : '#FFFFFF', // Replace 'defaultColor' with your default color
                                }}
                            > generations left</p>
                        </div>
                        <div className="header-progress-bar" style={headerProgressBar} >
                            {/* <div className='progressbar' style={{ width: `${progressPercentage}%`, height: '7px', borderRadius: '15px', background: plan === 'Trial' ? '#DCDDDF' : '#FFFFFF' }}>
                            </div> */}

                            <div
                                className='progressbar'
                                style={{
                                    width: '182px',
                                    height: '7px',
                                    borderRadius: '15px',
                                    background: plan === 'Trial' ? '#DCDDDF' : '#6633ff',
                                    overflow: 'hidden', // Ensure the progress bar doesn't extend beyond the fixed width
                                }}
                            >

                                <div
                                    style={{
                                        width: `${progressPercentage}%`,
                                        height: '100%',
                                        background: plan === 'Trial' ? '#4000FF' : '#FFFFFF',
                                    }}
                                ></div>
                            </div>


                        </div>


                    </div>
                    {/* )} */}
                    <div className='purchase-pan-box-txt5' style={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginTop: '57.27px',
                    }}>
                        <h3 className='box-txt5' style={{
                            fontWeight: '700',
                            fontSize: '32px',
                            lineHeight: '20px',
                            color: plan === 'Trial' ? '#1D1F20' : '#FFFFFF',
                        }}>
                            {plan !== 'Trial' ? `$` + price : price}
                        </h3>
                    </div>
                    {plan != 'Trial' && (
                        <div className='purchase-pan-box-txt5' style={{

                            display: 'flex',
                            justifyContent: 'center',
                            marginTop: '16px',
                        }}>
                            <h3 className='box-txt5' style={{
                                fontWeight: '550',
                                fontSize: '13px',
                                lineHeight: '20px',
                                color: '#FFFFFF99',
                                fontVariant: 'slashed-zero'
                            }}>
                                {perRequestPrice}
                            </h3>
                        </div>
                    )}
                    <div className='purchase-pan-box-txt6' style={{
                        marginTop: '59px',
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                        {/* <h3 className='box-txt6' style={{
                                fontWeight: '550',
                                fontSize: '13px',
                                lineHeight: '20px',
                                textAlign: 'center',
                                fontVariant: 'slashed-zero',
                                color: '#1D1F20',
                            }}>
                                Your current plan
                            </h3> */}


                        <button type='button' className='purchase-button'
                            style={{

                                width: '240px',
                                height: '43px',
                                borderRadius: '8px',
                                padding: '6px 12px',
                                fontWeight: '550',
                                fontSize: '13px',
                                lineHeight: '20px',
                                textAlign: 'center',
                                fontVariant: 'slashed-zero',
                                background: '#f4f4f4',
                                color: '#1D1F20',
                                border: 'none',
                                // Disable the button based on conditions
                                // pointerEvents: totalItems === 10 && remainingCalls === 0 && progressPercentage === 0 ? 'none' : 'auto',
                                // opacity: totalItems === 10 && remainingCalls === 0 && progressPercentage === 0 ? 0.5 : 1,

                                // pointerEvents: totalItems === 10 ? 'none' : 'auto',
                                opacity: totalItems === 10 ? 0.5 : 1,
                            }}
                            onClick={handleClick}
                            // disabled={totalItems === 10 && remainingCalls === 0 && progressPercentage === 0}
                            disabled={totalItems === 10 || getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic'}
                        > Your current plan</button>

                    </div>

                </div>
            </div>
        )
    }

    const CustomPricePlanCard2 = ({ plan, reqCall, reqText, price, perRequestPrice, textLabel, handleChooseBundle }) => {
        const temp = {
            plan: plan,
            reqCall: reqCall,
            reqText: reqText,
            price: price,
            perRequestPrice: perRequestPrice,
            textLabel: textLabel
        }

        const handleClick = () => {
            handleChooseBundle({ plan, reqCall, price });
        };

        const storedApiTotal = typeof localStorage !== 'undefined' ? localStorage.getItem('API_TOTAL_PROGRESS_BAR') : null;
        const totalItems = storedApiTotal !== null && storedApiTotal === 100 ? 100
            : getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic'
                ? parseInt(getPurchasePlan[0].max_limit)
                : 100;
        const storedApiUsage = typeof localStorage !== 'undefined' ? localStorage.getItem('API_USE_PROGRESS_BAR') : null;
        const completedItems = storedApiUsage != null && getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Trial' ? storedApiUsage : parseInt(apiUsageProgressBar); // Adjust this based on your completed count
        const progressPercentage =
            getPurchasePlan.length > 0 &&
                getPurchasePlan[0].purchase_plan === 'Trial' &&
                apiTotalProgressBar === 100 ?
                (completedItems / totalItems) * 100 :
                (completedItems / totalItems) * 100;

        return (
            <Form method='post' onSubmit={handleClick}>
                <div className='custom-paln-card-cover' style={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '304px',
                    height: '452px',
                    // background: '#F4F4F4',
                    background: plan === 'Trial' ? '#F4F4F4' : '#4000FF',
                    borderRadius: '20px',
                    position: 'relative',
                    cursor: 'pointer',
                    border: '1px',
                    alignItems: 'center',
                }} >
                    {/* <form method="post"> */}
                    {/* <form method="post" onSubmit={(e) => {
                    e.preventDefault();
                    console.log('Form submitted');
                    handleClick();
                }}> */}
                    <input type="hidden" name="purchasePlanData" value={JSON.stringify(temp)} />
                    <div className="custom-request-div" style={customReqDiv}>
                        <div className='purchase-pan-box-txt1'>
                            <h3 className='box-txt1' style={{
                                fontSize: '16px',
                                lineHeight: '20px',
                                fontWeight: '650',
                                textAlign: 'center',
                                fontVariant: 'slant-zero',
                                color: plan === 'Trial' ? '#000000' : '#FFFFFF'
                            }}>
                                {plan}
                            </h3>
                        </div>
                        <div className='purchase-pan-box1-txt2' style={{
                            marginTop: '40px',
                        }}>
                            <h3 className='box1-txt2' style={{
                                fontWeight: '650',
                                fontSize: '40px',
                                lineHeight: '32px',
                                textAlign: 'center',
                                fontVariant: 'slashed-zero',
                                color: plan === 'Trial' ? '#000000' : '#FFFFFF'

                            }}>
                                {reqCall}
                            </h3>
                        </div>
                        <div className='purchase-pan-box2-txt2' >
                            <h3 className='box2-txt2' style={{
                                fontWeight: '650',
                                fontSize: '28px',
                                lineHeight: '32px',
                                textAlign: 'center',
                                fontVariant: 'slashed-zero',
                                color: plan === 'Trial' ? '#000000' : '#FFFFFF'

                            }}>
                                {reqText}
                            </h3>
                        </div>
                        <div className='purchase-pan-box-txt3' style={{
                            width: '240px',
                            height: '18.37px',
                            marginTop: '14px',
                        }}>
                            <h3 className='box-txt3' style={{
                                fontWeight: '450',
                                fontSize: '13px',
                                lineHeight: '20px',
                                textAlign: 'center',
                                fontVariant: 'slashed-zero',
                                color: plan === 'Trial' ? '#4A4A4A80' : '#FFFFFF99'
                            }}>
                                {textLabel}
                            </h3>
                        </div>
                        <div className='purchase-pan-box-txt4' style={{
                            marginTop: '40px',
                            display: 'flex',
                            // display: getPurchasePlan[0].purchase_plan === plan ? 'flex' : 'none',
                            flexDirection: 'column',
                            alignItems: 'center',
                            // visibility: getPurchasePlan[0].purchase_plan === plan ? 'visible' : 'hidden'
                            // visibility: 
                            // (getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic') || 
                            // (storedApiTotal !== null && storedApiTotal === 100 ) 
                            // ? 'visible' : 'hidden',
                            visibility: (storedApiTotal != null && storedApiTotal != 100) || storedApiTotal === null ? 'hidden' : 'visible',

                        }}>
                            <div style={{ display: 'flex' }}>
                                <p className='progress-count'
                                    style={{
                                        ...progressCount,
                                        // color: plan === 'Trial' ? '#4A4A4A80' : '#FFFFFF', // Replace 'defaultColor' with your default color
                                        // color: remainingCalls === 0 ? '#FF1313' :'#4000FF',
                                        // color: (plan === 'Basic' && remainingCalls !== 0) || (storedApiTotal !== null && storedApiTotal === 100) ? '#FFFFFF' : '#FF1313',

                                        color: storedApiTotal !== null && parseInt(storedApiTotal) === 100 ? '#FFFFFF' : '#FF1313',

                                        // color: (getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic') || (storedApiTotal !== null && storedApiTotal === 100)? '#FFFFFF' : '#FF1313',

                                        // color: completedItems !== 100 ? '#FFFFFF' : '#F91818',

                                        marginRight: '4px'
                                    }}
                                // >{remainingCalls} / {totalItems} free</p>
                                // >{getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Trial' && apiTotalProgressBar == 100 ? (completedItems - 10) : completedItems} / {getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic' ? 100 : totalItems} free</p>
                                >{completedItems} / {getPurchasePlan.length > 0 && getPurchasePlan[0].purchase_plan === 'Basic' ? 100 : totalItems} free</p>

                                <p className='progress-txt'
                                    style={{
                                        ...progressTxt,
                                        color: plan === 'Trial' ? '#1B1D1D' : '#FFFFFF', // Replace 'defaultColor' with your default color
                                    }}
                                > generations left</p>
                            </div>
                            <div className="header-progress-bar" style={headerProgressBar} >
                                {/* <div className='progressbar' style={{ width: `${progressPercentage}%`, height: '7px', borderRadius: '15px', background: plan === 'Trial' ? '#DCDDDF' : '#FFFFFF' }}>
                            </div> */}

                                <div
                                    className='progressbar'
                                    style={{
                                        width: '182px',
                                        height: '7px',
                                        borderRadius: '15px',
                                        background: plan === 'Trial' ? '#DCDDDF' : '#6633ff',
                                        overflow: 'hidden', // Ensure the progress bar doesn't extend beyond the fixed width
                                    }}
                                >

                                    <div
                                        style={{
                                            width: `${progressPercentage}%`,
                                            height: '100%',
                                            background: plan === 'Trial' ? '#4000FF' : '#FFFFFF',
                                        }}
                                    ></div>
                                </div>


                            </div>


                        </div>
                        {/* )} */}
                        <div className='purchase-pan-box-txt5' style={{
                            display: 'flex',
                            justifyContent: 'center',
                            marginTop: '57.27px',
                        }}>
                            <h3 className='box-txt5' style={{
                                fontWeight: '700',
                                fontSize: '32px',
                                lineHeight: '20px',
                                color: plan === 'Trial' ? '#1D1F20' : '#FFFFFF',
                            }}>
                                {plan !== 'Trial' ? `$` + price : price}
                            </h3>
                        </div>
                        {plan != 'Trial' && (
                            <div className='purchase-pan-box-txt5' style={{

                                display: 'flex',
                                justifyContent: 'center',
                                marginTop: '16px',
                            }}>
                                <h3 className='box-txt5' style={{
                                    fontWeight: '550',
                                    fontSize: '13px',
                                    lineHeight: '20px',
                                    color: '#FFFFFF99',
                                    fontVariant: 'slashed-zero'
                                }}>
                                    {perRequestPrice}
                                </h3>
                            </div>
                        )}

                        <div className='purchase-pan-button'
                            style={{
                                marginTop: '15px'
                            }}
                        >
                            <button type='submit' className='purchase-button'
                                style={{

                                    width: '240px',
                                    height: '43px',
                                    borderRadius: '8px',
                                    padding: '6px 12px',
                                    fontWeight: '650',
                                    fontSize: '16px',
                                    lineHeight: '20px',
                                    textAlign: 'center',
                                    fontVariant: 'slashed-zero',
                                    background: '#FFFFFF',
                                    color: '#4000FF',
                                    border: 'none',
                                    // pointerEvents: totalItems === 10 ? 'none' : 'auto',
                                    cursor: 'pointer'

                                    // }} onClick={handleClick}>
                                }}
                            // onClick={handleClick}
                            >
                                {purchaseInProccess ? <Spinner accessibilityLabel="Small spinner example" size="small" /> : 'Purchase'}
                            </button>


                            {/* <div className='btn-div-cover'
                             style={{

                                width: '240px',
                                height: '43px',
                                borderRadius: '8px',
                                padding: '6px 12px',
                                fontWeight: '650',
                                fontSize: '16px',
                                lineHeight: '20px',
                                textAlign: 'center',
                                fontVariant: 'slashed-zero',
                                background: '#FFFFFF',
                                color: '#4000FF',
                                border: 'none',
                                // pointerEvents: totalItems === 10 ? 'none' : 'auto',
                                cursor: 'pointer'

                                // }} onClick={handleClick}>
                            }} 
                            > */}


                            {/* {purchaseInProccess ? (
                                <Button submit
                                    size="large"
                                    onClick={handleClick}
                                    loading
                                >Purchase
                                </Button>
                            ) : (
                                <Button submit
                                    size="large"
                                >Purchase
                                </Button>
                            )} */}




                        </div>

                    </div>
                </div>
            </Form>
        )
    }

    const totalItems = getPurchasePlan.length > 0 ? parseInt(getPurchasePlan[0].max_limit) : 10; // Adjust this based on your total count
    const completedItems = parseInt(apiUsageProgressBar); // Adjust this based on your completed count
    const remainingCalls = (totalItems - completedItems)
    return (
        <div className='subscription-modal' style={{ height: '500px' }}>
            <Frame>
                <Modal
                    size="large"
                    open={active}
                    onClose={() => { setActive(false); setOpenSubscription(false) }}
                >
                    <div className="modal-section-one" style={{
                        display: 'flex',
                        justifyContent: 'center',
                        height: '32px',
                        // marginTop: '36px',
                        // marginTop: remainingCalls !== 0 ? '58px' : '66px',
                        marginTop: remainingCalls !== 0 ? '33px' : '33px',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}>
                        {(getPurchasePlan.length > 0 ? getPurchasePlan[0].purchase_plan : 'Trial') === 'Trial' && remainingCalls !== 0 ? (
                            <h3 className='plan-heading-title' style={{
                                fontWeight: '650',
                                fontSize: '24px',
                                lineHeight: '32px',
                                color: '#000000'
                            }}>{apiTotalProgressBar != 100 ? `Upgrade your plan` : `Your Plan is Basic`}</h3>
                            // ) : getPurchasePlan[0].purchase_plan === 'Basic' ? ( 
                        ) : (getPurchasePlan.length > 0 ? getPurchasePlan[0].purchase_plan : 'Trial') === 'Basic' ? (

                            <h3 className='plan-heading-title' style={{
                                fontWeight: '650',
                                fontSize: '24px',
                                lineHeight: '32px',
                                color: '#000000'
                            }}>Your Plan is Basic</h3>
                        ) : (
                            <>
                                <h3 className='plan-heading-title' style={{
                                    fontWeight: '650',
                                    fontSize: '30px',
                                    lineHeight: '32px',
                                    textAlign: 'center',
                                    color: '#000000'
                                }}>You’ve reached generation limit</h3>
                                <h3 className='plan-heading-title' style={{
                                    fontWeight: '500',
                                    fontSize: '13.82px',
                                    lineHeight: '23.03px',
                                    textAlign: 'center',
                                    color: '#1B1D1D',
                                    marginTop: '17px'
                                }}>Switch to Basic Plan to continue</h3>
                            </>
                        )}
                    </div>
                    <div className="modal-section-two">
                        <Modal.Section>
                            <div className="subscription-card-cover" style={{
                                display: 'flex', gap: '14px',
                                // width: '622px', 
                                height: '452px',
                                // marginTop: '58px', 
                                marginTop: '30px',
                                // marginLeft: '65px'
                                justifyContent: 'center',
                                marginLeft: '65px',
                                marginRight: '65px',
                            }}>

                                <CustomPricePlanCard1 key={1} handleChooseBundle={handleChooseBundle} plan={`Trial`} reqCall={`10`} reqText={`generations`} price={`Free`} perRequestPrice={``} textLabel={`Photos with Aiuta's watermark`} />
                                <CustomPricePlanCard2 key={2} handleChooseBundle={handleChooseBundle} plan={`Basic`} reqCall={`100`} reqText={`generations`} price={`40`} perRequestPrice={`$0.40 / request`} textLabel={`Photos w/o Aiuta's watermark`} />
                            </div>
                        </Modal.Section>
                    </div>
                </Modal>
            </Frame>
        </div >





    );
}

export default SubscriptionModal;
