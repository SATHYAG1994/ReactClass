import React from "react";
import { Link } from "react-router-dom";

const Page1 = () => {
  return (
    <div>
      This is Page1
      <Link to={"/page2"}>go to page2</Link>
    </div>
  );
};

export default Page1;
