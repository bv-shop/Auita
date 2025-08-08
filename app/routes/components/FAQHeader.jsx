import {
  Text,
  Button,
} from "@shopify/polaris";
import { logoCover, mainHeaderCover, logoFaqCover, faqTxt,
  progressBarTxtCover, txtCover, freeTxt, } from "../style/Faq_Style";
import logoSvg from '../../public/assets/images/Logo.svg';
export default function FAQHeader() {
  return (
    <div className="main-header-cover" style={mainHeaderCover}>
      <div className="logo-faq-cover" style={logoFaqCover}>
        <div className="logo-cover" style={logoCover}>
          <img src={logoSvg} alt="Logo" style={{ cursor: 'pointer' }} />
        </div>
        <div className="faq-txt" style={faqTxt}>
          <Text variant="headingLg" as="h5">Help</Text>
        </div>
      </div>
      <div className="progress-bar-txt-cover" style={progressBarTxtCover}>
        {/* <div className="progress-bar-title-cover" style={progressBarTitleCover}>
          <Text variant="bodySm" as="p"> 15 / 500 model swap images</Text>
          <div className="progress-bar" style={progressBar} >
            <ProgressBar progress={40} size="small" />
          </div>
        </div> */}
        <div className="txt-cover" style={txtCover}>
          <Text variant="bodySm" as="p">Current plan</Text>
          <div className="free-txt" style={freeTxt}>
            {/* <Text variant="bodySm" as="p">Basic</Text> */}
            <Button variant="plain" >Basic</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
