import React from "react";   
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import Settings from "../Settings/Settings"
import Dropped from "../../Dropped/Dropped";


function PersonalInformation2() {
    const navigate = useNavigate();

    const handleBackNavigation = () => {
        navigate('/settings'); // Replace '/desired-page' with the actual path

    }
    return(
        <div>
                {/* Wrapping Sidebar and Medical Record in a flex container */}
                <div className="main-content-container">
                
                    <Settings />
                    <div className="back-button-container">
                    <button className="back-button" onClick={handleBackNavigation}>
                        <FontAwesomeIcon icon={faArrowLeft} /> {/* Arrow icon */}
                    </button>
                    <h1 className="btn--name">Hugo Lloris</h1>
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
                                <button className="personal-delete2">Delete Account</button>
                                <button className="personal-save2">Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            
                 
    )
}

export default PersonalInformation2