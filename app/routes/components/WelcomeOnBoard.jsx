import { Frame, Modal, Text } from '@shopify/polaris';
import { useState } from 'react';
import { commonModalImage, continueBtn, modalCombineImage, modalCustomImage, modalImagesCover,
  modalInnerCombineImageCover, modalInnerProgressBar, modalProgressBar, modalWelcomeText, welcomeBtn,
  welcomeParaText, welcomeStepTwoText } from "../style/Common_Style";
import image1 from '../images/image 1.png';
import image2 from '../images/image 2.png';
import image3 from '../images/image 3.png';
import image4 from '../images/image 5.png';
import image5 from '../images/image 9.png';
import image6 from '../images/image 10.png';
import image7 from '../images/image 11.png';
import image8 from '../images/image 12.png';
import image9 from '../images/image 14.png';
import image10 from '../images/image 15.png';
import image11 from '../images/image 16.png';
import image12 from '../images/image 17.png';
import image13 from '../images/image 18.png';
import image14 from '../images/image 19.png';
function WelcomeOnBoard() {
    const [active, setActive] = useState(true); // Set initial state to true

    // This is custom progress bar

    const CustomProgressBar = ({ progress = 0, size = 'medium', animated = true, ariaLabelledBy, tone = 'highlight' }) => {
        const barStyle = {
            height: 8,
            backgroundColor: '#eee',  // Set a default background color
            borderRadius: 10,
            position: 'relative',
        };
        // Custom styling based on tone
        const fillStyle = {
            width: `${progress}%`,
            height: '100%',
            backgroundColor: tone === 'highlight' ? '#4000FF' : '#4000FF',    // highlight color
            borderRadius: 10,
            transition: animated ? 'width 0.5s ease-in-out' : 'none',  // Add transition if animated
        };

        return (
            <div style={barStyle} aria-labelledby={ariaLabelledBy}>
                <div style={fillStyle}></div>
            </div>
        );
    };

    /* Welcome on board step one custom thumbnail image */
    const CustomImage = ({ source, altText }) => {
        return (
            <div className='modal-custom-image' style={modalCustomImage}>
                <img src={source} alt={altText} className="common-modal-image" style={commonModalImage} />
            </div>
        )
    }
    /* --------------------------------------- */

    /* Welcome on board step two custom thumbnail image */
    const CustomSecondImage = ({ source, altText }) => {
        return (
            <div className='modal-custom-image' style={modalCustomImage}>
                <img src={source} alt={altText} className="common-modal-image" style={commonModalImage} />
            </div>
        )
    }
    const CustomSecondCombineImage = ({ source, altText }) => {
        return (
            <div className='modal-combine-image' style={modalCombineImage}>
                <img src={source} alt={altText} className="common-modal-image" style={commonModalImage} />
            </div>
        )
    }
    /* ------------------------------------------------ */

    const [firstModalSection, setFirstModalSection] = useState(true);
    const [secondModalSection, setSecondModalSection] = useState(false);
    const [, setThirdModalSection] = useState(false);

    const handleStepOneContinue = () => {
        console.log('Hello Continue');
        setFirstModalSection(false);
        setSecondModalSection(true);

    }

    const handleStepTwoContinue = () => {
        console.log('Hello Step Two');
        setSecondModalSection(false);
        setThirdModalSection(true)
    }

    const handleContinue = () => {
        setActive(false)
    }
    return (
        <div className='welcome-modal' style={{ height: '500px' }}>
            <Frame>
                <Modal
                    size="large"
                    // activator={activator}
                    open={active}
                    onClose={() => setActive(false)}
                    // title="Preview"
                >
                    <Modal.Section>
                    <div className="welcome-modal-cover" >
                        {firstModalSection ? (
                            <>
                            {/* <div className="welcome-modal-cover" > */}
                                <div className="modal-progress-bar" style={modalProgressBar}>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={100}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                    <div  className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={0}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={0}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                </div>
                                <div className="modal-images-cover" style={modalImagesCover}>
                                    <CustomImage source={image1} altText={`image1`} />
                                    <CustomImage source={image2} altText={`image2`} />
                                    <CustomImage source={image3} altText={`image3`} />
                                    <CustomImage source={image4} altText={`image4`} />

                                </div>

                                <div className="modal-welcome-text" style={modalWelcomeText}>
                                    <div className="welcome-txt">
                                        <Text variant="heading2xl" as="h3">
                                            Welcome to Aiuta Studio
                                        </Text>
                                    </div>
                                    <div className="welcome-para-text" style={welcomeParaText} >
                                        <Text variant="bodyMd" as="p">
                                            Variety of models generated just from one image.
                                            Realistic photoshoots produced in moments.
                                        </Text>
                                    </div>
                                    <div className="welcome-btn" style={welcomeBtn} >
                                        <button className='continue-btn' style={continueBtn} onClick={handleStepOneContinue}>Continue</button>
                                    </div>
                                </div>
                            {/* </div> */}
                            </>
                        ) : secondModalSection ? (

                            <>

                            {/* <div className="welcome-modal-cover"> */}
                                <div className="modal-progress-bar" style={modalProgressBar}>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={100}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={100}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={0}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                </div>
                                <div className="modal-images-cover" style={modalImagesCover}>

                                    <CustomSecondImage source={image5} altText={`image5`} />
                                    <CustomSecondImage source={image6} altText={`image6`} />
                                    <CustomSecondImage source={image7} altText={`image7`} />
                                    <div className="modal-inner-combine-image-cover" style={modalInnerCombineImageCover}>
                                        <CustomSecondCombineImage source={image8} altText={`image8`} />
                                        <CustomSecondCombineImage source={image9} altText={`image9`} />
                                    </div>

                                </div>

                                <div className="modal-welcome-text" style={modalWelcomeText}>
                                    <div className="welcome-txt">
                                        <Text variant="heading2xl" as="h3">
                                            Release items faster and cheaper
                                        </Text>
                                    </div>
                                    <div className="welcome-step-two-text" style={welcomeStepTwoText} >
                                        <Text variant="bodyMd" as="p">
                                            Generate photorealistic images of models
                                            from mannequin shots in seconds, not days
                                        </Text>
                                    </div>
                                    <div className="welcome-btn" style={welcomeBtn} >
                                        <button className='continue-btn' style={continueBtn} onClick={handleStepTwoContinue}>Continue</button>
                                    </div>
                                </div>
                            {/* </div> */}
                            </>

                        ) : (


                            <>
                            {/* <div className="welcome-modal-cover" > */}
                                <div className="modal-progress-bar" style={modalProgressBar}>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={100}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={100}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                    <div className='modal-inner-progress-bar' style={modalInnerProgressBar}>
                                        <CustomProgressBar
                                            progress={100}
                                            size="small"
                                            animated={true}
                                            ariaLabelledBy="progress1"
                                            tone="highlight"
                                        />
                                    </div>
                                </div>
                                <div className="modal-images-cover" style={{ ...modalImagesCover, marginBottom: '40px' }}>
                                    <CustomSecondImage source={image10} altText={`image10`} />
                                    <CustomSecondImage source={image11} altText={`image11`} />
                                    <CustomSecondImage source={image12} altText={`image12`} />
                                    <CustomSecondImage source={image13} altText={`image13`} />
                                    <CustomSecondImage source={image14} altText={`image14`} />
                                </div>

                                <div className="modal-welcome-text" style={modalWelcomeText}>
                                    <div className="welcome-txt">
                                        <Text variant="heading3xl" as="h2">
                                            Curated backgrounds for brand's identity
                                        </Text>
                                    </div>
                                    <div className="welcome-step-two-text" style={welcomeStepTwoText} >
                                        <Text variant="bodyMd" as="p">
                                            Easily transform photoshoots background
                                            to conform with brand's aesthetics
                                        </Text>
                                    </div>
                                    <div className="welcome-btn" style={welcomeBtn} >
                                        <button className='continue-btn' style={continueBtn} onClick={handleContinue}>Continue</button>
                                    </div>
                                </div>
                            {/* </div> */}
                            </>
                        )}
                    </div>
                    </Modal.Section>
                </Modal>
            </Frame>
        </div >





    );
}

export default WelcomeOnBoard;
