import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Page2 = () => {
  const navigate = useNavigate();

  const NavigatePage = () => {
    navigate("/page1");
  };

  return (
    <div>
      <h1>Page2</h1>
      <button onClick={NavigatePage}>Go to Page1</button>
      <Link to="/page1">Go to Page1</Link>
    </div>
  );
};

export default Page2;
