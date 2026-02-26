import { useEffect, useState } from "react";
import resDataList from "../Utils/mockDatalist";
const RestaurantMenu = () => {
    //const {resDataList} = props;
    //const {resName,cuisine,price} = resDataList;
    return (
        <div className="res-menu">
             {resDataList.map(
                (rest) => 
                <div key={rest.id}> 
                    <h2 >{rest.resName}</h2>
                    <p>{rest.cuisine} - ₹{rest.price} for Two</p>
                </div>
                
            )}
            <h1>{resDataList[0].resName}</h1>
            <p>{resDataList[0].cuisine} - ₹{resDataList[0].price} for two </p>
        </div>
    )
}
// const RestaurantMenu = (props) => {
//     const {resDataList} = props ;
//     const {resName,cuisine,price} = resDataList;
//     return (
//         <div className="res-card">
//             <h3>{resName}</h3>
//             <h4>{cuisine}</h4>
//             <h4>{price} for Two</h4>
//         </div>    
//     )
// }
export default RestaurantMenu;
