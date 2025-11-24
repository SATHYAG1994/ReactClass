import React from 'react';
import ReactDOM from 'react-dom/client';
// import { Navbar,Slider } from './practice';
// import Secondpage ,{Footer} from './Secondpage';
// import  ParentComponent  from './ParentComponent';
// import TotalParent from "./19.09.25 router_usecontext/TotalParent"
import FormCollection from './FormDataCollection/formcollection';

// import App from "./App";


// import "./style.css"
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import Page1 from "./19-09-25 router_usecontext/page1";
// import Page2 from "./19-09-25 router_usecontext/page2";

// import UseStateFun from './17.09.25 Usestate-events/UseStateFun';
// import PropsComponent from './17.09.25 Usestate-events/PropsComponent';
// import UseEffectFun from "./18.09.25-UseEffectFun/UseEffectFun";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <>
{/* <BrowserRouter>
<Routes>
   <Route path="/" element={ <ParentComponent/>}/>
   <Route path="/page1" element={ <Page1/>}/>
   <Route path="/page2" element={ <Page2/>}/>
   </Routes>
</BrowserRouter> */}
    {/* <TotalParent/> */}
    <FormCollection/>

 
  {/* <UseStateFun/> */}
  {/* <PropsComponent/> */}
  {/* <UseEffectFun/> */}
  
  
   </>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

