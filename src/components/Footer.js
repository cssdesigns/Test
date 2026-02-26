import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <div className="footer">
            <span>© 2026</span>
          
                <ul className="footer-items">
                <li><Link>Terms</Link></li>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li> <Link>Privacy</Link></li> 
                </ul>
       
        </div>
        
    )
}



export default Footer;