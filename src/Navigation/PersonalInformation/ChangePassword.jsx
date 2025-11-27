import React from "react";   
import Navigation from "../Navigation";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import "./ChangePassword.css"



function ChangePassword() {
    const navigate = useNavigate();

    const handleBackNavigation = () => {
        navigate('/doctors'); // Replace '/desired-page' with the actual path

    }
    return(
        <div className="body--container">
            <div className="navbar--container">
                <Navbar />
            </div>

            <div className="content--container">
                <SearchBar />

                <div className="back-button-container">
                    <button className="back-button" onClick={handleBackNavigation}>
                        <FontAwesomeIcon icon={faArrowLeft} /> {/* Arrow icon */}
                    </button>
                    <h1 className="btn--name">Hugo Lloris</h1>
                </div>

                {/* Wrapping Sidebar and Medical Record in a flex container */}
                <div className="main-content-container">
                    <Navigation />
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

export default ChangePassword