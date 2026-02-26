import React,{ useState,useEffect } from "react";
import RestaurentCard from "./Cards";
import resDataList from "../Utils/mockDatalist";

/**let restaurentList = [
      { id:"1",resName:"Gowtham foods", cuisine:"Biryani, North Indian",price:"400",rating:"3.9",deliveryTime:"30"},
    { id:"2",resName:"Tinespo", cuisine:"South Indian Meals",price:"300",rating:"4.2",deliveryTime:"30"},
      { id:"3",resName:"Pista House", cuisine:"Haleem,Biryani",price:"450",rating:"3.8",deliveryTime:"36"},
    { id:"4",resName:"McDonalds", cuisine:"Burger, Chicken wings",price:"700",rating:"4.5",deliveryTime:"40"}
]**/


const Body = () => {
	const [listOfRestaurants,setListOfRestaurants] = useState(resDataList);
    const [allRestaurants] = useState(resDataList);
    const [searchListOfRestaurants,setSearchListOfRestaurants] = useState(resDataList);
	const handleFilterTopRated = () => {
    const filtered = listOfRestaurants.filter((res) => res.rating >= 4.1);
    setSearchListOfRestaurants(filtered);
    };
    const resetFilter = () => {
    setSearchListOfRestaurants(allRestaurants);
    }
    const [searcText,setSearchText] = useState("");
    const searchResults = () => {
    const filteredSearchList = listOfRestaurants.filter(
        (res) => res.resName.toLowerCase().includes(searcText.toLowerCase())
    );
    setSearchListOfRestaurants(filteredSearchList);
    }
    useEffect(
         ()=> {
            console.log("useEffect called");
        },
        []
    );
    if(listOfRestaurants.length === 0) {
        return <h1>Loading ....</h1>
    }
    return (
        <div className="body">
            <div className="search"> 
                <input type="text" className="search-box" id="search_box" value={searcText} onChange={
                    (e) => {
                        setSearchText(e.target.value);
                    }
                } />        
                <button className="search-btn" onClick={searchResults}>Search</button> 
                <button className="filter-btn" onClick={handleFilterTopRated}>filter</button>
                <button className="filter-btn-reset" onClick={resetFilter}>reset</button>
                </div>
            <div className="rest-container">
				 <div className="filterlist">
                    {searchListOfRestaurants.map((rest) => (
                        <RestaurentCard key={rest.id} restData={rest} />
                    ))}
            </div>         
            </div>
        </div>
    )
}
export default Body;