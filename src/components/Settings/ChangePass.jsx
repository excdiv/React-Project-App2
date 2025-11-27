import React from "react";
import { Link } from "react-router-dom";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave } from "@fortawesome/free-solid-svg-icons";

function ChangePass() {
    
    return(
        <div className="body--container">
            <div className="navbar--container">
                 <Navbar />
            </div>

            <div className="content--container">
                 <SearchBar />
             <div className="main-content-container">
               <div className="sidelink">

                   <div className="sidebar--patient-info">
                         <img 
                             src="/images/2150908611.jpg" // Replace this with the patient's image URL
                             alt="Patient"
                             className="patient-image"
                           />
                         <div>
                             <h3 className="patient-name">Dr. Albert Excel</h3> {/* Replace with dynamic name */}
                             <span className="patient-email">albertexcel@gmail</span>
                             <p className="patient-phone">+123 456 7890</p> {/* Replace with dynamic phone */}
                           </div>
                   </div>

                    <ul className="sidebar--links">
                        <li><Link to="/person-info">Personal Information</Link></li>
                        <li><Link to="/chan-pass">Change Password</Link></li>
                    </ul>
               </div>
               <div className="change--pass">
                                       <form>
                                           <div className="change-text">
                                           <label>Old Password</label>
                                           <input type="password" />
                                           </div>
                                           <div className="change-text">
                                               <label>New Password</label>
                                               <input type="password" />
                                           </div>
                                           <div className="change-text">
                                               <label>Confirm Password</label>
                                               <input type="password" />
                                           </div>
                                           <div className="btn-div">
                                               <button className="div--button">
                                               <FontAwesomeIcon icon={faSave} style={{marginRight: '8px'}}/>
                                                   save changes</button>
                                           </div>
                                       </form>
                                   </div>
              
                    </div>
            </div>
        </div>
           
    )
}

export default ChangePass