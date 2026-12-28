import React from "react";

const UseCallbackChild = ({ interview }) => {
  console.log("callback child component......");
};

export default React.memo(UseCallbackChild);
