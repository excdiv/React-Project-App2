import React from "react";
import { Link } from "react-router-dom";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import Dropped from "../../Dropped/Dropped";
import "./Settings.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave, faTrash } from "@fortawesome/free-solid-svg-icons";

function Settings() {
    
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
               <div className="personal--info">
                        <h2 className="personal--text">Profile Image</h2>
                        <div className="dropped">
                            <Dropped />
                        </div>
                        <div>
                            <form>
                                <label className="label--text">Title</label>
                                <input type="text" placeholder="Dr." className="input--info" />
                                <label  className="label--text">Full Name</label>
                                <input type="text" className="input--info" />
                                <label  className="label--text">Phone Number</label>
                                <input type="text" className="input--info" />
                                <label  className="label--text">Email</label>
                                <input type="text" className="input--info" />
                            </form>
                            <div className="personal-buttons2">
                                <button className="personal-delete2">
                                    <FontAwesomeIcon icon={faTrash} style={{color: "#fff", marginRight: "10px"}} />
                                    Delete Account</button>
                                <button className="personal-save2">
                                    <FontAwesomeIcon icon={faSave} style={{color: "#fff", marginRight: "10px"}} />
                                    Save Changes</button>
                            </div>
                        </div>
                    </div>
                    </div>
            </div>
        </div>
           
    )
}

export default Settings