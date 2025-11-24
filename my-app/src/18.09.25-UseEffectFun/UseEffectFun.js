import axios from "axios";
import React, { useEffect, useState } from "react";

const UseEffectFun = () => {
  // const [data, setData] = useState([
  //   { name: "Sathya", email: "sathya@gmail.com" },
  //   { name: "Guna", email: "guna@gmail.com" },
  //   { name: "Sharu", email: "sharu@gmail.com" },
  //   { name: "Srinish", email: "srinish@gmail.com" },
  // ]);
  // const[num,setnum]=useState(0)

  const[ref ,setref]=useState(true)
 const[getData,setGetData]=useState([])

  function FetchData() {
    axios
    .get("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
      console.log(res.data);
      setGetData(res.data)
      
    })
    .catch((err) => {
      console.log(err);
    })
  }
  

  useEffect(()=>{
   
    FetchData()
    console.log(getData);
  },[ref]);
  
  

  return (
    <div>
      {/* <h2>User List</h2> */}
      {/* {data.map((item, index) => (
        <div key={index}>
          Name:{item.name}
          Email: {item.email}
          
        </div>
      ))} */}
     {/* <h1> {num}</h1> */}
     <button onClick={()=> {
      setref(!ref)
     } }>click</button>
     {
      getData && getData?.map((item,)=>{
        return(
          <div>
            Name:{item.name}
            Email:{item.email}
            Website:{item.website}
            City:{item.address.city}

          </div>
        )
        
      })
     }
    </div>
  );
};

export default UseEffectFun;
