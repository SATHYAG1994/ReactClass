import React, {useState} from "react";

const FormCollection = () => {
    
    // const [name,setname] = useState("");
    // const [email,setemail] = useState("");
    const [details,setdetails]= useState([]);

    // array method postMessage,put,get,delete

    const[data,setData]=useState({
        name:"",
        email:"",
    });
    const handle=(e)=>{
        e.preventDefault();
        // console.log(data);

        if(!data.name || !data.email){
            alert("please fill all the fields");
        }
        else{
            setdetails([...details,{...data,id:details.length+1}]);
            setData({...data,name:"",email:""})
        }
    };
    console.log(details);

    return(
        <div>
            <form onSubmit={handle}>
                <input
                type="text"
                 placeholder="Username"
                  value={data.name}
                 onChange={(e)=>{setData({...data,name:e.target.value})
                 }}/>
                 <br/>
                 <br/>
                <input
                 type="email"
                 placeholder="Usermail"
                 value={data.email} 
                 onChange={(e)=>{setData({...data,email:e.target.value})}}/><br/><br/>
                <button type="submit">submit</button>
                </form>
                <br/>
                <br/>
                <table border={1} cellPadding={8}>
                    <thead>
                        <tr>
                            <th>S.NO</th>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {details &&
                        details?.map((item,index)=>{
                            let {name,email,id}=item;
                            return(
                                <tr>
                                    <td>{index+1}</td>
                                    <td>{name}</td>
                                    <td>{email}</td>
                                </tr>
                            
                            );
                        })}
                        </tbody>
                         </table>
                        </div>
    )
    
};
export default FormCollection;
