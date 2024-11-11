import React from "react";
import './SearchBar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-solid-svg-icons';
// import profileimg from "./public/images/2150908611.jpg"


function SearchBar() {
    return (
        <div>
            <div className="search--container" >
              <input type="text" placeholder='Search "Patients"' />

              <div className="navigation-section">
                <div className="notification-bar">
                  <FontAwesomeIcon className="bell-icon" icon={faBell}  />
                  <div className="notify-numbers"> 
                    <span>5</span>
                  </div>
                </div>
                <div className="profile-bar">
                  <div className="profile-img-container">
                    <img src="/images/2150908611.jpg" alt="Profile" />
                  </div>
                  <p>Mrs Excel</p>
                </div>
              </div>
            </div>
         </div>
    )
}

export default SearchBar;
