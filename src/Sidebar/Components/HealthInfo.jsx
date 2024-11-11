import React, { useState } from 'react';
import Sidebar from '../Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import './HealthInfo.css'


function HealthInfo() {

    const [bloodGroup, setBloodGroup] = useState('');

    const handleBloodGroupChange = (e) => {
       setBloodGroup(e.target.value);
    };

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
                    <button className="back-button"  onClick={handleBackNavigation}>
                        <FontAwesomeIcon icon={faArrowLeft} /> {/* Arrow icon */}
                    </button>
                    <h1 className="btn--name">Hugo Lloris</h1>
                </div>

                {/* Wrapping Sidebar and Medical Record in a flex container */}
                <div className="main-content-container">
                    <Sidebar />
                    {/* Add additional content here if needed */}
                    <div className='health-container'>
                      <form>
                        <div>
                         <label htmlFor="blood-group">Blood Group:</label>
                            <select
                               id="blood-group"
                               value={bloodGroup}
                               onChange={handleBloodGroupChange}
                              >
                             <option value="" disabled>Blood Type...</option>
                             <option value="A+">A+</option>
                             <option value="A-">A-</option>
                             <option value="B+">B+</option>
                             <option value="B-">B-</option>
                             <option value="AB+">AB+</option>
                              <option value="AB-">AB-</option>
                              <option value="O+">O+</option>
                              <option value="O-">O-</option>
                           </select>
                        </div>

                           <div>
                           <label>Weight</label>
                           <input type='text' placeholder='60kg' />
                           </div>

                           <div>
                           <label>Height</label>
                           <input type='text' placeholder='5.5ft' />
                           </div>

                           <div>
                           <label>Allergies</label>
                           <textarea type='text' placeholder='beans, nuts, etc' />
                           </div>

                           <div>
                           <label>Habits</label>
                           <textarea type='text' placeholder='smoking, drinking, etc' />
                           </div>

                           <div>
                           <label>Medical History</label>
                           <textarea type='text' placeholder='diabetes, malaria, glaucoma, etc' />
                           </div>

                           <div className='change--container'>
                             <button type='button' className='change-btn'> 
                                save changes
                              <FontAwesomeIcon icon={faSave} style={{marginLeft: "7px"}} />
                                 </button>
                           </div>
                       </form>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default HealthInfo