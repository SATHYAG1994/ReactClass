import React, { useContext } from "react";
import { contextData } from "./19.09.25 router_usecontext/TotalParent";
import { Link } from "react-router-dom";

function Navbar() {
  const getData = useContext(contextData);
  const { num, handleUpdate } = getData;

  return (
    <>
      <div>
        <h1>Navbar</h1>
        <h2>Navbar: {num}</h2>
        <button onClick={handleUpdate}>Click</button>
        <Link to="/page1"> Move to Page 1</Link>
      </div>
    </>
  );
}

function Slider() {
  const getData = useContext(contextData);
  const { num, handleUpdate } = getData;

  return (
    <>
      <div>
        <h1>Slider</h1>
        <h2>Slider: {num}</h2>
        <button onClick={handleUpdate}>Click</button>
      </div>
    </>
  );
}

export { Navbar, Slider };


// return(
//     <>
//     <div id="footer"> Hai this is my first react class</div>;
//      <div>
//         <h1>Navbar:{num}</h1>
//         <button onClick={handleUpdate}>click</button>
//      </div>
//     </>
// )

// }

// function Slider(props){

//     return
//    ( <>
   
//      <div> Hai this is my first react class</div>;
//      <div>
//         <h1>slider :{props.num}</h1>
//         <button onClick={props.handleUpdate}>
//        Click
//         </button>
//      </div>

//     </>
//     );
// }
   
// export {Navbar,Slider};