// WithoutLayout.jsx
import React from "react";
import EnquiryButton from "../../components/enquiryButton/EnquiryButton";

const WithoutLayout = ({ children }) => {
  return <div>
       <EnquiryButton />{children}</div>;
};

export default WithoutLayout;
