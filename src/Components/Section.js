import React from "react";
import './styles/Section.scss'
import boy from '../Assests/images.jpeg';



const Section = () =>{
    return(
        <div className="sections">


            <div className="sections__container">
                <div className="section__img">
                    <img src={boy} alt=""/>

                </div>


            <div className="section__content">
                <h1>Kotipalli Manoj</h1>
                <p>Engineering Student</p>
                <p>Python</p>
                <p>C Language</p>
                <p>HTML CSS & JS</p>
            </div>



            </div>

        </div>
    );
};
export default  Section
