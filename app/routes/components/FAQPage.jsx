import '../style/custom.css';
import {
    Layout,
    Text,
    Card,
    Button,
    FormLayout,
    TextField,
    Divider,
    Collapsible,
} from "@shopify/polaris";
import {
    AddMajor,
    MinusMinor,
} from '@shopify/polaris-icons';
import { useState, useCallback } from "react";
import { accordianCardNo, btnTxt, collapseTxt, faqAccordian, faqAccordianBtn, faqTitleCover,
  faqViewInnerCover, formCoverDiv, formDivider, titleCover, titleCoverInnerTxt } from "../style/Faq_Style";
const FAQPage = () => {

    const [email, setEmail] = useState('bernadette.lapresse@jadedpixel.com');
    const [message, setMessage] = useState('');

    const handleEmailChange = (value) => {
        setEmail(value);
    };


    const handleMessageChange = (value) => {
        setMessage(value)
    }

    const handleSendEmail = () => {
        const subject = encodeURIComponent("Support");
        const sanitizedMessage = message.replace(/Sent from.*$/, '').trim();
        const emailTemplate = `
Hello,

From: ${email}

Support Message: ${sanitizedMessage}
        `;

        const dataUrl = encodeURIComponent(emailTemplate);
        const mailtoLink = `mailto:shopify-support@aiuta.com?subject=${subject}&body=${dataUrl}`;
        window.open(mailtoLink, '_blank');

        console.log("Email template generated successfully");
    };



    // console.log('Email Data ==>', emailData);

    const [open, setOpen] = useState(false);
    const handleToggle = useCallback(() => setOpen((open) => !open), []);

    const [open2, setOpen2] = useState(false);
    const handleToggle2 = useCallback(() => setOpen2((open2) => !open2), []);

    const [open3, setOpen3] = useState(false);
    const handleToggle3 = useCallback(() => setOpen3((open3) => !open3), []);

    const [open4, setOpen4] = useState(false);
    const handleToggle4 = useCallback(() => setOpen4((open4) => !open4), []);

    const [open5, setOpen5] = useState(false);
    const handleToggle5 = useCallback(() => setOpen5((open5) => !open5), []);

    const [open6, setOpen6] = useState(false);
    const handleToggle6 = useCallback(() => setOpen6((open6) => !open6), []);

    const [open7, setOpen7] = useState(false);
    const handleToggle7 = useCallback(() => setOpen7((open7) => !open7), []);

    const [open8, setOpen8] = useState(false);
    const handleToggle8 = useCallback(() => setOpen8((open8) => !open8), []);

    const [open9, setOpen9] = useState(false);
    const handleToggle9 = useCallback(() => setOpen9((open9) => !open9), []);

    const [open10, setOpen10] = useState(false);
    const handleToggle10 = useCallback(() => setOpen10((open10) => !open10), []);

    const [open11, setOpen11] = useState(false);
    const handleToggle11 = useCallback(() => setOpen11((open11) => !open11), []);

    const [open12, setOpen12] = useState(false);
    const handleToggle12 = useCallback(() => setOpen12((open12) => !open12), []);

    const [open13, setOpen13] = useState(false);
    const handleToggle13 = useCallback(() => setOpen13((open13) => !open13), []);




    return (
        // <div className="product-view-cover" style={{margin: 'auto' }}>
        <>
            <Layout.Section>
                <div className="faq-view">
                    <div className="faq-view-inner-cover" style={faqViewInnerCover}>
                        <div className="title-cover" style={titleCover}>
                            <div className="title-txt">
                                <Text variant="headingLg" as="h5">
                                    Support & request features
                                </Text>
                            </div>
                            <div className="title-cover-inner-txt" style={titleCoverInnerTxt}>
                                <Text variant="bodySm" as="p">Send us a note and we will get back to you within a day, if not sooner.</Text>
                            </div>
                        </div>
                        <div className="form-cover-div" style={formCoverDiv}>
                            <FormLayout>
                                <TextField
                                    label="Your email"
                                    name="email"
                                    value={email}
                                    onChange={handleEmailChange}
                                />
                                <TextField
                                    label="Message"
                                    name="message"
                                    value={message}
                                    onChange={handleMessageChange}
                                    multiline={4}
                                    autoComplete="off"
                                />
                                <Button onClick={handleSendEmail}>Send</Button>
                            </FormLayout>
                        </div>
                    </div>
                    <div className="form-divider" style={formDivider}>
                        <Divider borderColor="border" />
                    </div>
                </div>
            </Layout.Section>
            <Layout.Section>
                <div className="faq-view-cover2">
                    <div className="faq-view-inner-cover" style={faqViewInnerCover}>
                        <div className="faq-title-cover" style={faqTitleCover}>
                            <div className="title-txt">
                                <Text variant="headingLg" as="h5">
                                    Frequently Asked Questions
                                </Text>
                            </div>
                        </div>
                        <div className="faq-accordian" style={faqAccordian}>
                            <div className="accordian-card">
                                <Card>
                                    {/* <Button
                                    onClick={handleToggle}
                                    ariaExpanded={open}
                                    ariaControls="basic-collapsible"
                                ><Icon source={AddMajor} tone="base" onClick={handleToggle} ariaExpanded={open} ariaControls="basic-collapsible"/>
                                </Button> */}
                                    {/* <button
                                    onClick={handleToggle}
                                    ariaExpanded={open}
                                    ariaControls="basic-collapsible">
                                        <Icon source={AddMajor} tone="base" onClick={handleToggle} ariaExpanded={open} ariaControls="basic-collapsible" />
                                </button> */}
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle}
                                            ariaExpanded={open}
                                            ariaControls="basic-collapsible" icon={open ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">What is Auita</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open}
                                        id="basic-collapsible"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            OnModel enables clothing stores to create variations of their model photos with AI by changing the model ethnicity, age, expression and more. You can also easily convert product images to on-model photos for categories such as Tshirts and Basic Tops.
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card2 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle2}
                                            ariaExpanded={open2}
                                            ariaControls="basic-collapsible-2" icon={open2 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">How do I get started?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open2}
                                        id="basic-collapsible-2"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card3 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle3}
                                            ariaExpanded={open3}
                                            ariaControls="basic-collapsible-3" icon={open3 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">What license rights do we have for the generated images?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open3}
                                        id="basic-collapsible-3"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card4 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle4}
                                            ariaExpanded={open4}
                                            ariaControls="basic-collapsible-4" icon={open4 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">The output image at times has some issues, how can I improve it?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open4}
                                        id="basic-collapsible-3"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card5 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle5}
                                            ariaExpanded={open5}
                                            ariaControls="basic-collapsible-5" icon={open5 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">I have a lot of images to process, do I have to generate images one by one?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open5}
                                        id="basic-collapsible-5"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card6 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle6}
                                            ariaExpanded={open6}
                                            ariaControls="basic-collapsible-6" icon={open6 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">How do I place a tshirt on to a model?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open6}
                                        id="basic-collapsible-6"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card7 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle7}
                                            ariaExpanded={open7}
                                            ariaControls="basic-collapsible-7" icon={open7 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">What poses are supported?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open7}
                                        id="basic-collapsible-7"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card8 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle8}
                                            ariaExpanded={open8}
                                            ariaControls="basic-collapsible-8" icon={open8 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">When will more product categories be supported for converting product images to model images?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open8}
                                        id="basic-collapsible-8"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card9 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle9}
                                            ariaExpanded={open9}
                                            ariaControls="basic-collapsible-9" icon={open9 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">Do you support kids or baby models?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open9}
                                        id="basic-collapsible-9"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card10 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle10}
                                            ariaExpanded={open10}
                                            ariaControls="basic-collapsible-10" icon={open10 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">Do you support jewelry and footwear?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open10}
                                        id="basic-collapsible-10"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card11 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle11}
                                            ariaExpanded={open11}
                                            ariaControls="basic-collapsible-11" icon={open11 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">For placing clothing to models, what types of images are supported?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open11}
                                        id="basic-collapsible-11"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card12 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle12}
                                            ariaExpanded={open12}
                                            ariaControls="basic-collapsible-12" icon={open12 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">What kind of image formats do you support?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open12}
                                        id="basic-collapsible-12"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                            <div className="accordian-card13 accordian-card-no" style={accordianCardNo}>
                                <Card>
                                    <div className="plus-btn" style={faqAccordianBtn}>
                                        <Button onClick={handleToggle13}
                                            ariaExpanded={open13}
                                            ariaControls="basic-collapsible-13" icon={open13 ? MinusMinor : AddMajor}></Button>
                                        <div className="btn-txt" style={btnTxt}>
                                            <Text variant="headingSm" as="h6">I want to use images that are not on Shopify. Do I have to create a Shopify product each time?</Text>
                                        </div>
                                    </div>
                                    <Collapsible
                                        open={open13}
                                        id="basic-collapsible-13"
                                        transition={{ duration: '500ms', timingFunction: 'ease-in-out' }}
                                        expandOnPrint
                                    >
                                        <p className="collapse-txt" style={collapseTxt}>
                                            Your mailing list lets you contact customers or visitors who
                                        </p>
                                    </Collapsible>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </Layout.Section>
        </>
        // </div>
    )
}

export default FAQPage;
