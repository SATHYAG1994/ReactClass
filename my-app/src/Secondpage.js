import React from "react";
import { Navbar } from "./practice";

const Secondpage = () => {
    return (
        <div>
        <Navbar/>
        <Footer/>
    </div>
    );
    
};
     export function Footer(){
      return(
        <>
        <div>
            <h1 id="footer">Footer</h1>
        </div>
        </>
      );

};

export default Secondpage;