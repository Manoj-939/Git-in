import React, { useState } from "react";
import './styles/Header.scss'
import { Close, MenuBookOutlined } from "@mui/icons-material";
import { Link } from 'react-router-dom';

const Header = () =>{
    const [active,setActive] =useState(false);

    const showMenu= () =>{
        setActive(!active)
    }







    return(
        <div className="header">
            <div className="header__logo">
                <h1>Kotipalli Manoj</h1>
            </div>

        <nav>
            <ul>
                <div className="closed">
                    <Close className='close' onclick={showMenu}/>
                </div>

                <li>
                    <Link to ='/'><b> Home </b></Link> 
                </li>
                
                <li>
                    <Link to ='/'><b>About</b></Link> 
                </li>
                
                <li>
                    <Link to ='/'><b>Portfolios</b></Link> 
                </li>
                
                <li>
                    <Link to ='/'><b>Blogs</b></Link> 
                </li>
                
                <li>
                    <Link to ='/'><b>Contact Page</b></Link> 
                </li>            
            </ul>
        </nav>

        <div className="changer">
            <MenuBookOutlined className="menu" onclick={showMenu}/>
            </div> 




        </div>
    )
}
export default Header