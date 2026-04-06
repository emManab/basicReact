import React from "react";

function Card({image,name,price}){
    return(
        <div className="card">
            <img src={image} alt="" />
            <h1>{name}</h1>
            <h2>{price}</h2>
        </div>
    )
}

export { Card };
export default Card;