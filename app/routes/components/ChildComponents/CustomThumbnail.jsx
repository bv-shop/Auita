import { resultCustomThumbnail } from "../../style/Common_Style";

export const CustomThumbnail = ({ id, source, size, alt, checkedIds, onChange }) => {
    // const isChecked = checkedIds.includes(id);
    return (
      <>
      {/* <div className="in-custum-thumbnail" style={{ position: 'relative', display: 'inline-block' }}> */}
        <img src={source} alt={alt} style={resultCustomThumbnail} />
        
      {/* </div> */}
      </>
    );
  };