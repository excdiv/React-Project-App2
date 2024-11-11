import React from "react";
import Sidebar from '../Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faEye } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import './Invoice2.css'

function Invoice2() {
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
                    <div className="appoint-head">
                        <label className="head">Invoice</label>
                      <table>
                           <thead className="appoint">
                              <tr>
                                  <th>Invoice ID</th>
                                  <th>Create Date</th>
                                  <th>Due Date</th>
                                  <th>Amount</th>
                                  <th>Action</th>
                               </tr>
                           </thead>
                           <tbody>
                            <tr>
                                <td>#200719</td>
                                <td>12/06/2021</td>
                                <td>16/06/2021</td>
                                <td>$6070</td>
                                <td>
                                 <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                </td>
                            </tr>
                            <tr>
                                <td>#203799</td>
                                <td>10/02/2021</td>
                                <td>14/02/2021</td>
                                <td>$10000</td>
                                <td>
                                 <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                </td>
                            </tr>
                            <tr>
                                <td>#453899</td>
                                <td>09/01/2023</td>
                                <td>13/01/2023</td>
                                <td>$50000</td>
                                <td>
                                 <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                </td>
                            </tr>
                            <tr>
                                <td>#875600</td>
                                <td>08/01/2023</td>
                                <td>12/01/2023</td>
                                <td>$19000</td>
                                <td>
                                 <FontAwesomeIcon className="eye-icon3" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer"  }} /> 
                                </td>
                            </tr>
                           </tbody>
                       </table>
                   </div>
                </div>
            </div>
        </div>
    )
}

export default Invoice2;
