import React from "react";
import { LOGO_URL } from "../Utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
    const [btnReactName,setBtnReactName] = useState("Login");
    const changeBtnName = () => {
        //setBtnReactName("Logout");
        setBtnReactName((btnName) => (btnName === "Login" ? "Logout" : "Login")) ;
       // btnReactName === "Login" ? setBtnReactName ("Logout") : setBtnReactName("Login");
    }
    


    return (
        <div className="header">
            <div className="logo">
                 <img src={LOGO_URL} />
            </div>
            <div className="nav-items">
                <ul>
                <li><Link to="/">Home</Link></li>
                {/* <li><a href="/about">About-a</a></li> */}
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/cart">Cart</Link></li> 
                <button className="login" onClick={changeBtnName}>
                        {btnReactName}</button>
                </ul>
            </div>
        </div>
      
         

    )
}
export default Header;