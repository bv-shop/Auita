import './style/custom.css';
import {
  Page,
  Layout,
  Divider
} from "@shopify/polaris";
import { dividerCls, faqPageCover } from "./style/Faq_Style";
import FAQPage from '../routes/components/FAQPage';
import FAQHeader from "./components/FAQHeader";
import { DataProvider } from "./DataContext";

export default function FAQHelp() {
  return (
    <DataProvider>
    <Page fullWidth>
      <FAQHeader />
      <div className="divider-cls" style={dividerCls}>
        <Divider borderColor="border" />
      </div>
      <div className="faq-page-cover" style={faqPageCover}>
          <Layout>
            <FAQPage />
          </Layout>
      </div>
    </Page >
    </DataProvider>
  );
}
