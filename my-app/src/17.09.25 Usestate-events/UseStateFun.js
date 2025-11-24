
import React, {useState}from "react";
import PropsComponent from "./PropsComponent";


 const UseStateFun = () => {

    const[data, setdata]= useState(0);

    const handle = () => {
     setdata((prev) => {
      return prev + 1;
     });
     };
    
    
     return(
         <>
      <div>Hai,{data} </div>

      <button 
      onClick={() =>{
        handle();
      }}>
      Click
      </button>

      <PropsComponent data={data} name={"Sathya"} handle={handle}/>
       </>
     );
    
 };

 export default UseStateFun;
//  function UseStateFun() {
//    let a=10;
//    PropsComponent(a)
//  }
//  function PropsComponent(){
//   console.log(num);
  
//  }