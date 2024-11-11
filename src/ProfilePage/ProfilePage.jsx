import React from "react";
import './ProfilePage.css' // For styling
import Navbar from '../components/Navbar/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Add this line
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar/SearchBar';
import Sidebar from "../Sidebar/Sidebar";

function ProfilePage() {

    const navigate = useNavigate();

    return (
        <div className="body--container" >
    
                <div className="navbar--container">
                     <Navbar />
                </div>
    
                <div className="content--container">
                     <SearchBar />
                     <div className="back-button-container">
                     <button className="back-button" onClick={() => navigate(-1)}>
                        <FontAwesomeIcon icon={faArrowLeft} /> {/* Arrow icon */}
                     </button>
                     <h1 className="btn--name">Hugo Lloris</h1>
                     </div>
                     <div>
                        <Sidebar />
                     </div>
                     
                </div>
        </div>
    )
}

export default ProfilePage