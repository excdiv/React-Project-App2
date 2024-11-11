import React from "react";
import Sidebar from '../Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import "./DentalChart.css";


function DentalChart() {
    const navigate = useNavigate();

    const handleBackNavigation = () => {
        navigate('/patients'); // Replace '/desired-page' with the actual path

    }

    return (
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
                    <Sidebar />
                    {/* Add additional content here if needed */}
                    <div className="soon">
                        <h3 className="text--soon">Coming Soon</h3>
                    </div>
                </div>
          </div>
      </div>
    )

}

export default DentalChart