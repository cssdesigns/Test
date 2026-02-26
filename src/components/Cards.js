import React from "react";
import { IMG_URL } from "../Utils/constants";

const RestaurentCard = (props) => {
    const {restData} = props ;
    const {resName,cuisine,price,rating,deliveryTime} = restData;
    return (
        <div className="res-card">
             <img alt="rest-logo" className="res-logo"
      src={IMG_URL} />
            <h3>{resName}</h3>
            <h4>{cuisine}</h4>
            <h4>{price} for Two</h4>
            <h4>{rating} stars</h4>
            <h4>{deliveryTime} mins</h4>
        </div>    
    )
}
export default RestaurentCard;