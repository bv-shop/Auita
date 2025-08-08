import { useLoaderData } from "@remix-run/react";
import {
    Layout,
    Text,
    Card,
    Button,
    TextField,
    Select,
    RadioButton,
    InlineError,
    Divider,
} from "@shopify/polaris";
import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import { useData } from "../DataContext";
import {
    backgroundInnerDiv, changeModelBackgroundCover, changeModelBtn,
    changeModelInnerText, changeModelMainCover, changeModelText, changeModelTitleDiv, changeModelView,
    changeTxt, commonStyle, customBackImg, customBackImgCover, customBackground, customBackgroundDivider,
    customBackgroundThumbnail, customBackgroundThumbnailInnerDiv, customImgBackgroundThumbnail, customParagraphTxt,
    customText, customTxt, ethnicityCustomTxt, ethnicitySelection, generateBtn, generateCoverDiv,
    haircutSelection, radioBtn
} from "../style/Common_Style";
import { aiutaApiEndpoint, getAiutaApiHttpHeaders } from "~/util/api.server";

export async function loader(shop) {
    const options = {
        method: 'GET',
        headers: getAiutaApiHttpHeaders(shop),
    };
    const response = await fetch(`${aiutaApiEndpoint}/mannequin_images_operations_options`, options);
    return await response.json();
}

const ChangeModelView = ({ handleOpenSubscriptionModal }) => {

    const { selectedDataNew, setChangeModel, generateChangeStatus, imageInProgress, imageLoadingInProgress, apiUsageProgressBar, apiTotalProgressBar } = useData();

    const { mannequinOptionsData, getPurchasePlan } = useLoaderData();
    const [describeEthnicity, setDescribeEthnicity] = useState('');
    const [describeHaircut, setDescribeHaircut] = useState('');
    const [generatehandle, setGenerateHandle] = useState(false);
    const [selectedGender, setSelectedGender] = useState('Women');
    const [backgroundPromptText, setBackgroundPromptText] = useState('');
    const [, setSelectedBackgroundData] = useState(null);
    const [describeBackground, setDescribeBackground] = useState('');

    const genderOptions = (mannequinOptionsData?.gender || []).map(option => ({
        label: option === 'Female' ? 'Women' : (option === 'Male' ? 'Men' : option),
        value: option === 'Female' ? 'Women' : (option === 'Male' ? 'Men' : option),
    }));

    const handleGenderChange = (value) => {
        setSelectedGender(value)
    };

    // This code is for Ethnicity
    const [selectedEthnicity, setSelectedEthnicity] = useState('Random');
    const [selectedGenEthnicity, setSelectedGenEthnicity] = useState('');

    /**
     * Date: 30-Jan-2024
     * New code for ethinicityOptions 
     */

    const ethnicityOptions = useMemo(() => {
        const newEthnicityOptionRandom = {
            label: "Random",
            value: "Random",
            positive_prompt: "",
            negative_prompt: "",
        };

        const newEthnicityOptionCustom = {
            label: "Custom",
            value: "Custom",
            positive_prompt: "",
            negative_prompt: "",
        };
        return [
            newEthnicityOptionRandom,
            newEthnicityOptionCustom,
            ...(mannequinOptionsData?.ethnicity.map(option => ({
                label: option.display_text,
                value: option.display_text,
                positive_prompt: option.positive_prompt ? option.positive_prompt : "",
                negative_prompt: option.negative_prompt ? option.negative_prompt : "",
            })) || []),
        ];
    }, [mannequinOptionsData]);

    /* For Randomly selected options into ethnicity dropdown options */
    const getRandomPositivePrompt = useCallback(() => {
        const randomIndex = Math.floor(Math.random() * ethnicityOptions.length);
        return ethnicityOptions[randomIndex]?.positive_prompt || "Asian";
    }, [ethnicityOptions]);


    const handleEthnicityChange = (value) => {
        setDescribeEthnicity("");
        setSelectedEthnicity(value);
        if (value === "Random") {
            const randomPositivePrompt = getRandomPositivePrompt();
            const selectedOption = {
                positive_prompt: randomPositivePrompt,
                negative_prompt: "",
            };
            const positivePrompt = selectedOption.positive_prompt;
            const negativePrompt = selectedOption.negative_prompt;
            const selectEthnicityVal = `${positivePrompt},${negativePrompt}`
            setSelectedGenEthnicity(selectEthnicityVal);
        } else {
            const selectedOption = ethnicityOptions?.find(option => option.value === value);
            const positivePrompt = selectedOption.positive_prompt;
            const negativePrompt = selectedOption.negative_prompt;
            const selectEthnicityVal = `${positivePrompt},${negativePrompt}`
            setSelectedGenEthnicity(selectEthnicityVal);
        }
    };

    // This code is for Haircut
    const [selectedHaircut, setSelectedHaircut] = useState('Random');
    const [selectedGenHaircut, setSelectedGenHaircut] = useState('');
    /**
    * Date: 30-Jan-2024
    * New code for HaircutOptions
    */
    const haircutOptions = useMemo(() => {
        const newHaircutOptionRandom = {
            label: "Random",
            value: "Random",
            positive_prompt: "",
            negative_prompt: "",
        };

        const newHaircutOptionCustom = {
            label: "Custom",
            value: "Custom",
            positive_prompt: "",
            negative_prompt: "",
        };

        return [
            newHaircutOptionRandom,
            newHaircutOptionCustom,
            ...(mannequinOptionsData?.haircut.map(option => ({
                label: option.display_text,
                value: option.display_text,
                positive_prompt: option.positive_prompt ? option.positive_prompt : "",
                negative_prompt: option.negative_prompt ? option.negative_prompt : "",
            })) || []),
        ];
    }, [mannequinOptionsData]);

    /* ---------- New code ----------- */
    const getRandomHaircutPositivePrompt = useCallback(() => {
        const randomIndex = Math.floor(Math.random() * haircutOptions.length);
        return haircutOptions[randomIndex]?.positive_prompt || "Brown long hair";
    }, [haircutOptions]);

    useEffect(() => {
        if (selectedEthnicity === "Random") {
            const randomPositivePrompt = getRandomPositivePrompt();
            const selectedOption = {
                positive_prompt: randomPositivePrompt,
                negative_prompt: "",
            };
            const positivePrompt = selectedOption.positive_prompt;
            const negativePrompt = selectedOption.negative_prompt;
            const selectEthnicityVal = `${positivePrompt},${negativePrompt}`
            setSelectedGenEthnicity(selectEthnicityVal);
        }

        if (selectedHaircut === "Random") {
            const randomPositivePrompt = getRandomHaircutPositivePrompt();
            const selectedOption = {
                positive_prompt: randomPositivePrompt,
                negative_prompt: "",
            };
            const positivePrompt = selectedOption.positive_prompt;
            const negativePrompt = selectedOption.negative_prompt;
            const selectHaircutVal = `${positivePrompt},${negativePrompt}`
            setSelectedGenHaircut(selectHaircutVal);
        }
    }, [selectedEthnicity, selectedHaircut, getRandomPositivePrompt, getRandomHaircutPositivePrompt])

    const handleHaircutChange = (value) => {
        setDescribeHaircut("");
        setSelectedHaircut(value);

        if (value === "Random") {
            const randomPositivePrompt = getRandomHaircutPositivePrompt();
            const selectedOption = {
                positive_prompt: randomPositivePrompt,
                negative_prompt: "",
            };
            const positivePrompt = selectedOption.positive_prompt;
            const negativePrompt = selectedOption.negative_prompt;
            const selectHaircutVal = `${positivePrompt},${negativePrompt}`
            setSelectedGenHaircut(selectHaircutVal);
        } else {
            const selectedOption = haircutOptions?.find(option => option.value === value);
            const positivePrompt = selectedOption.positive_prompt;
            const negativePrompt = selectedOption.negative_prompt;
            const selectHaircutVal = `${positivePrompt},${negativePrompt}`
            setSelectedGenHaircut(selectHaircutVal);
        }
    }

    // This is for radio button
    const [selectedOption, setSelectedOption] = useState('keepExistingBackground'); // Set the default value
    const [, setIsSelected] = useState(false);
    // console.log('Selected Background ==>', selectedOption);
    const handleBackgroundChange = (newValue) => {
        if (newValue === 'keepExistingBackground') {
            setBackgroundPromptText("");
        }
        setSelectedOption(newValue);
        setIsSelected(false);
    };

    /* For Describe Ethnicity  & Describe Haircut */

    // console.log('Set Describe Ethnicity ==>', describeEthnicity);
    const handleDescribeEthnicityChange = (value) => {
        setDescribeEthnicity(value);
        setGenerateHandle(false);

        if (selectedEthnicity === "Custom") {
            setSelectedGenEthnicity(value);
        }
    };

    // console.log('Set Describe Haircut ==>', describeHaircut);
    const handleDescribeHaircutChange = (value) => {
        setDescribeHaircut(value);
        setGenerateHandle(false);
        if (selectedHaircut === "Custom") {
            setSelectedGenHaircut(value);
        }
    }
    /* ---------------------- */


    // const handleOpenSubscriptionModalCallback = useCallback(() => {
    //     handleOpenSubscriptionModal();
    //   }, [handleOpenSubscriptionModal]);

    const handleOpenSubscriptionModalRef = useRef(handleOpenSubscriptionModal);

    useEffect(() => {
        const handleOpenSubscriptionModal = handleOpenSubscriptionModalRef.current;

        if (selectedDataNew.length > 0 && getPurchasePlan.length > 0 && apiUsageProgressBar === (apiTotalProgressBar || parseInt(getPurchasePlan[0].max_limit))) {
            // handleOpenSubscriptionModalCallback();
            handleOpenSubscriptionModal();
        }
    }, [getPurchasePlan, selectedDataNew, apiUsageProgressBar, apiTotalProgressBar])

    /* For Generate Button Change handler */
    const handleGenerateChange = () => {

        setGenerateHandle(true);                    //
        generateChangeStatus(true);                   // Set Handler for useContex

        if (selectedEthnicity === 'Custom' && !describeEthnicity) {
            setGenerateHandle(true);
        } else if (selectedHaircut === 'Custom' && !describeHaircut) {
            setGenerateHandle(true);
        } else if ((selectedEthnicity === 'Custom' && !describeEthnicity) && (selectedHaircut === 'Custom' && !describeHaircut)) {
            setGenerateHandle(true);
        }

        const change_model_data = {
            gender: selectedGender ? selectedGender : "",
            ethnicity: selectedGenEthnicity ? selectedGenEthnicity : "",
            haircut: selectedGenHaircut ? selectedGenHaircut : "",
            describe_ethnicity: describeEthnicity ? describeEthnicity : "",
            describe_haircut: describeHaircut ? describeHaircut : "",
            background: backgroundPromptText ? backgroundPromptText : "",
            isGenerated: true,
        }

        if (selectedDataNew.length > 0) {
            if (getPurchasePlan.length === 0) {
                setChangeModel(change_model_data);
                // } else if (getPurchasePlan[0].api_usage_count != getPurchasePlan[0].max_limit) {
            } else if (parseInt(getPurchasePlan[0].api_usage_count) != apiTotalProgressBar) {
                setChangeModel(change_model_data);
            } else if (apiUsageProgressBar != apiTotalProgressBar) {
                setChangeModel(change_model_data);
            }
            else {
                handleOpenSubscriptionModal();
            }
        }

        // }
    }

    const [, setSelectedBackgroundIndex] = useState(null);

    const [backgroundTextVal, setBackgroundTextVal] = useState('');
    // const [selectedBackgroundIndex, setSelectedBackgroundIndex] = useState(null);

    const [isCustomBackgroundSelected, setIsCustomBackgroundSelected] = useState(false);
    const [selectedThumbnailIndex, setSelectedThumbnailIndex] = useState(null);


    // For toast message of Image Selection
    // const [activeImageSelection, setActiveImageSelection] = useState(false);
    // const toggleActiveImgSelection = useCallback(() => setActiveImageSelection((activeImageSelection) => !activeImageSelection), []);

    // const toastMarkup = active ? (
    //     <Toast content="Prompt is required" error onDismiss={toggleActiveImgSelection} />
    //   ) : null;

    /* ---------------------------------- */
    const handleSelectedBackgroundChange = (index, data) => {
        // console.log("Background data ==>", data);

        // console.log('Handle Change index ==>', index);
        // Update thumbnail selection state
        setSelectedThumbnailIndex(index);


        setIsCustomBackgroundSelected(index === 0); // 0 represents the custom background

        // setIsSelected(!isSelected);
        setSelectedBackgroundIndex(index);
        // setSelectedBackgroundData(data);
        // Update custom background selection state
        // setIsCustomBackgroundSelected(false); // Assuming there is a state variable named isCustomBackgroundSelected

        // Update custom background selection state

        setBackgroundTextVal(data?.background_prompt);

        if (data != null) {
            setBackgroundPromptText(data?.background_prompt)
        }
        if (data?.background_prompt === 'Custom') {
            setSelectedBackgroundData(data?.background_prompt);
        }
    };

    const CustomBackgroundThumbnail = ({ source, size, alt, isSelected, handleSelectedBackgroundChange, data }) => {
        return (
            <div className="custom-background-thumbnail" style={customImgBackgroundThumbnail}>
                <div className="custom-back-img-cover" style={customBackImgCover} onClick={handleSelectedBackgroundChange}>
                    <img src={source} alt={alt} style={{ ...customBackImg, border: isSelected ? '2px solid #29845A' : '2px solid #ddd', }} />
                </div>
                <div className="change-txt" style={changeTxt}>
                    <p className="custom-paragraph-txt" style={customParagraphTxt}>{data.display_text}</p>
                </div>
            </div>
        );
    };



    const handleDescribeBackgroundChange = (value) => {
        setDescribeBackground(value);
        setBackgroundPromptText(value);
    }

    /* ---------------------------------- */

    /* This Code for custom background change */
    const CustomBackground = ({ isSelected, handleSelectedBackgroundChange }) => (
        <div className="background-inner-div" style={backgroundInnerDiv}>
            <div
                className="change-background"
                style={{
                    ...customBackground,
                    border: isSelected ? '2px solid #29845A' : '2px solid #ddd',
                }}
                onClick={handleSelectedBackgroundChange}
            >
                <div className="change-txt">
                    <p className="cust-txt" style={customTxt}>Describe desirable background in the textfield below</p>
                    <div className="custom-background-divider" style={customBackgroundDivider}>
                        <Divider borderColor="border" />
                    </div>
                    <p className="custom-text" style={customText}>Custom</p>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <div className="change-model-main-cover"
                style={changeModelMainCover}>
                <Layout.Section variant="oneThird">
                    <div className="changeModelView" style={changeModelView}>
                        <div className="change-model-title-div" style={changeModelTitleDiv}>
                            <div className="change-model-number-btn" style={changeModelBtn}>
                                <Button variant="primary" size="10">
                                    2
                                </Button>
                            </div>
                            <div className="change-model-txt" style={changeModelText}>
                                <Text variant="headingLg" as="p" style={{ marginLeft: '18px' }}>
                                    Change the model
                                </Text>
                                <div className="change-model-inner-txt" style={changeModelInnerText}>
                                    <Text variant="bodySm" as="p">Select options then click generate</Text>
                                </div>
                            </div>
                        </div>
                        <div className="generate-btn" style={generateBtn}>
                            {selectedDataNew.length > 0 && imageLoadingInProgress ? (
                                <Button size="medium" fullWidth className="generate-custom-button" onClick={handleGenerateChange} disabled>Generate</Button>
                            ) :
                                selectedDataNew.length > 0 && !imageInProgress ? (
                                    <Button size="medium" variant="primary" tone="success" fullWidth className="generate-custom-button" onClick={handleGenerateChange}>
                                        Generate
                                    </Button>
                                ) :
                                    (
                                        <Button size="medium" fullWidth className="generate-custom-button" onClick={handleGenerateChange} disabled>Generate</Button>
                                    )}
                        </div>
                        <div className="generate-cover-div" style={generateCoverDiv}>
                            <Card>
                                <div className="gender-selection">
                                    <Select
                                        label="Gender"
                                        options={genderOptions}
                                        onChange={handleGenderChange}
                                        value={selectedGender}
                                    />
                                </div>
                                <div className="ethnicity-selection" style={ethnicitySelection}>
                                    <Select
                                        label="Ethnicity"
                                        options={ethnicityOptions}
                                        onChange={handleEthnicityChange}
                                        value={selectedEthnicity}
                                    />
                                </div>
                                {selectedEthnicity === 'Custom' && (
                                    <div className="ethnicity-custom-txt" style={ethnicityCustomTxt}>
                                        <div className="describe-txtbox">
                                            <TextField
                                                label="Describe ethnicity"
                                                name="describeEthnicity"
                                                value={describeEthnicity}
                                                onChange={handleDescribeEthnicityChange}
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                        <div className="ethnicity-error">
                                            {(generatehandle && describeEthnicity === '') && (
                                                <InlineError message="Describe ethnicity field is required" fieldID="describeethnicity" />
                                            )}
                                        </div>
                                    </div>
                                )}
                                <div className="haircut-selection" style={haircutSelection}>
                                    <div className="ethnicity-selection" style={ethnicitySelection}>
                                        <Select
                                            label="Haircut"
                                            options={haircutOptions}
                                            onChange={handleHaircutChange}
                                            value={selectedHaircut}
                                        />
                                    </div>
                                </div>
                                {selectedHaircut === 'Custom' && (
                                    <div className="haircut-custom-txt" style={commonStyle}>
                                        <div className="haircut-txtbox">
                                            <TextField
                                                label="Describe haircut"
                                                name="describeHaircut"
                                                value={describeHaircut}
                                                onChange={handleDescribeHaircutChange}
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                        <div className="haircut-error">
                                            {(generatehandle && describeHaircut === '') && (
                                                <InlineError message="Describe haircut field is required" fieldID="describehaircut" />
                                            )}
                                        </div>
                                    </div>
                                )}
                                <div className="background-selection" style={commonStyle}>
                                    <div style={{ marginTop: '8px' }}>
                                        <Text variant="bodyMd" as="h6">Background</Text>
                                    </div>
                                    <div className="radio-btn" style={radioBtn}>
                                        <RadioButton
                                            label="Keep existing background"
                                            checked={selectedOption === 'keepExistingBackground'} // Set the checked state
                                            id="keepExistingBackground"
                                            name="backgroundOption"
                                            onChange={() => handleBackgroundChange('keepExistingBackground')}
                                        />
                                        <RadioButton
                                            label="Change background"
                                            checked={selectedOption === 'changeBackground'} // Set the checked state
                                            id="changeBackground"
                                            name="backgroundOption"
                                            onChange={() => handleBackgroundChange('changeBackground')}
                                        />
                                    </div>
                                    {selectedOption === "changeBackground" && (
                                        <div className="change-model-background-cover" style={changeModelBackgroundCover}>
                                            <CustomBackground isSelected={isCustomBackgroundSelected} handleSelectedBackgroundChange={() => handleSelectedBackgroundChange(0, { background_prompt: 'Custom' })} />
                                            {mannequinOptionsData?.background.map((data, index) => (
                                                <div className="custom-background-thumbnail-inner-div" style={customBackgroundThumbnailInnerDiv} key={index}>
                                                    <div className="custom-background-thumbnail" style={customBackgroundThumbnail}>
                                                        <CustomBackgroundThumbnail
                                                            id={`${index + 1}`}
                                                            source={`${data?.background_images_urls[0]}`}
                                                            size="large"
                                                            alt={data?.display_text}
                                                            style={{ width: '144px', height: 'auto' }}
                                                            isSelected={selectedThumbnailIndex === index + 1}
                                                            handleSelectedBackgroundChange={() => handleSelectedBackgroundChange(index + 1, data)}
                                                            data={data}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {isCustomBackgroundSelected && backgroundTextVal === "Custom" && (
                                        <div className="describe-background" style={commonStyle}>
                                            <TextField
                                                label="Describe background"
                                                name="describebackground"
                                                value={describeBackground}
                                                onChange={handleDescribeBackgroundChange}
                                                labelAction={{ content: 'Help' }}
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </div>
                    </div>
                </Layout.Section>
            </div>
        </>
    );
}

export default ChangeModelView;
