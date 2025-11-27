import React from "react";   
import Navigation from "../Navigation";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faEye } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import "./Pay.css"



function Pay() {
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
                    <div className="appoint-time2">
                        <label className="head">Payments</label>
                      <table>
                           <thead className="appoint">
                              <tr>
                                  <th>Date</th>
                                  <th>Doctor</th>
                                  <th>Status</th>
                                  <th>Amount</th>
                                  <th>Method</th>
                                  <th>Action</th>
                               </tr>
                           </thead>
                           <tbody>
                            <tr>
                                <td>Jun 12, 2021</td>
                                <td>Hugo Lloris</td>
                                <td className="col3">Paid</td>
                                <td>$1000</td>
                                <td>Cash</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>Feb 21, 2021</td>
                                <td>Mauris auctor</td>
                                <td className="col3">Paid</td>
                                <td>$2300</td>
                                <td>NHCF</td>
                                <td>
                                    <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                 
                                </td>
                            </tr>
                            <tr>
                                <td>March 12, 2023</td>
                                <td>Micheal Owen</td>
                                <td className="col">Pending</td>
                                <td>$12000</td>
                                <td>Britarm</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>Apr 06, 2023</td>
                                <td>Amira Smith</td>
                                <td className="col2">Cancel</td>
                                <td>$1400</td>
                                <td>NHCF</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>May 18, 2021</td>
                                <td>Minhall Khan</td>
                                <td className="col">Pending</td>
                                <td>$15000</td>
                                <td>Cash</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>June 18, 2021</td>
                                <td>John Doe</td>
                                <td className="col3">Paid</td>
                                <td>$8000</td>
                                <td>NHCF</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>May 28, 2022</td>
                                <td>Alex Morgan</td>
                                <td className="col2">Cancel</td>
                                <td>$1500</td>
                                <td>Britarm</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
                                </td>
                            </tr>
                            <tr>
                                <td>Aug 2, 2022</td>
                                <td>Jane Doe</td>
                                <td className="col">Pending</td>
                                <td>$1009</td>
                                <td>Britarm</td>
                                <td>
                                <button>
                                    <FontAwesomeIcon className="eye-icon2" icon={faEye} size="1x" style={{ color: "#007a44", cursor: "pointer" }} /> 
                                    </button>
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

export default Pay