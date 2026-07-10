import React from "react"
import Icon from "../assets/IconClean.png"
function Card(){
    return(
        <div className="cardbox">
            <div className="cardbox-content">
                <img src={Icon} alt="" className="cardbox-icon" />
                <h1 className="cardbox-title">Venad1t</h1>
                
                
                
                <div>
                    <ul className="card-link">

                        <li><a href="https://www.linkedin.com/in/gideon-v-984b9641b/"target="_blank" rel="noopener noreferrer" >LinkedIn</a></li>

                        <li><a href="https://github.com/Venad1t/" target="_blank" rel="noopener noreferrer" >Github</a></li>

                        <li><a href="http://velvetroom.tech/" target="_blank" rel="noopener noreferrer" >VelvetRoom</a></li>

                    </ul>
                    <small>V0.1 BC</small>
                </div>
            </div>
        </div>
    )
}

export default Card;