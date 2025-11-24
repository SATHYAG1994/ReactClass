import React from "react";

const PropsComponent = ({data,name,handle}) => {
    // console.log(props.msg,props.name);
    
    return(
        <>
        <div>
        props component{data} {name}
        <button onClick={handle}>click me</button>
        </div>

        </>
    )
    
}
export default PropsComponent;