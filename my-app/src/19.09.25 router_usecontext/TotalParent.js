import React, { useState, createContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ParentComponent from "./ParentComponent";
import Page1 from "./page1";
import Page2 from "./page2";


export const contextData = createContext(null);

const TotalParent = () => {
  const [num, setNum] = useState(0);

  const handleUpdate = () => {
    setNum(num + 1);
  };

  return (
    <contextData.Provider value={{ num, handleUpdate }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ParentComponent />} />
          <Route path="/page1" element={<Page1 />} />
          <Route path="/page2" element={<Page2 />} />
        </Routes>
      </BrowserRouter>
    </contextData.Provider>
  );
};


export default TotalParent;
