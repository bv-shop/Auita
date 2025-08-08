import {
    Spinner,
} from "@shopify/polaris";
import { loadingCustomTxt, loadingSpan, loadingThumbnailCover } from "../../style/Common_Style";

export const LoadingThumbnail = ({ id, pId, changeModelData, imageGenerateStatus, generatedImageData }) => {
    return (
        <>
            {
                ((changeModelData === true && imageGenerateStatus === 'CREATED') || (changeModelData === true && imageGenerateStatus === 'LOADING')) ? (
                    <div className="loading-thumbnail-cover" style={loadingThumbnailCover} key={id}>
                        <div className="loading-txt">
                            <p style={loadingCustomTxt}>
                                <Spinner accessibilityLabel="Spinner example" size="large" />
                                <span className="loading-span" style={loadingSpan}>Generating photo</span>
                            </p>
                        </div>
                    </div>
                ) : null
            }
        </>
    );
};


export const LastRecordLoadingThumbnail = ({ id, pId, changeModelData, imageGenerateStatus, generatedImageData }) => {
    return (
        <>
            {
                ((changeModelData === true && imageGenerateStatus === 'CREATED') || (changeModelData === true && imageGenerateStatus === 'LOADING')) ? (
                    <div className="loading-thumbnail-cover" style={loadingThumbnailCover} key={id}>
                        <div className="loading-txt">
                            <p style={loadingCustomTxt}>
                                <Spinner accessibilityLabel="Spinner example" size="large" />
                                <span className="loading-span" style={loadingSpan}>Generating photo</span>
                            </p>
                        </div>
                    </div>
                ) : null
            }
        </>
    );
};
