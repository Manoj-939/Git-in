import React from "react";
import './styles/Main.scss';
import { Facebook, LinkedIn, Twitter ,Instagram } from "@mui/icons-material";
import  download from '../Assests/download.jpeg';
const Main=() =>{
    return(
        <div className="main">
            <div className="main__container">
                 <div className="main__content">
                     <div className="text">
                        <p>Hello Everyone !</p>
                        <h1>
                            I am K.Manoj
                        </h1>
                        <p>Engineering Student</p>
                        <div className="icons">
                            <Twitter className="icon"/>
                            <Instagram className="icon"/>
                            <Facebook className="icon"/>
                            <LinkedIn className="icon"/>

                        </div>
                        <div className="buttons">
                            <button>Contact Me</button>
                            <button>Hire Me</button>

                        </div>
                     </div>
                 </div>
                 <div className="main__img">
                    <img src={download} alt=""/>
                 </div>
                 
            </div>


        </div>
    )
}
export default Main
