import React from "react";
import { Navbar,Slider } from "../practice";
// import Page1 from "./19.09.25 router_usecontext/page1";
// import Secondpage,{Footer} from "./Secondpage";

 
const ParentComponent = () => {
  //  const getData = useContext(contextData);
   
      return(
        <>
        {/* <contextData.Provider value={{num,handleUpdate}}> */}
        {/* <Navbar num={num} handleUpdate={handleUpdate}/>
        <Slider num={num} handleUpdate={handleUpdate}/> */}
        <Navbar/>
        <Slider/>
        {/* </contextData.Provider> */}
        </>
    );
};
export default ParentComponent;