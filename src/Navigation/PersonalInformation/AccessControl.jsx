import React from "react";   
import Navigation from "../Navigation";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faSave } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import "./AccessControl.css"



function AccessControl() {
    const navigate = useNavigate();

    const handleBackNavigation = () => {
        navigate('/doctors'); // Replace '/desired-page' with the actual path

    }

    const permissions = ["Patient", "Appointment", "Invoice", "Payment"];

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
                    <div className="check--info">
                          <h3 className='head'>Access</h3>
                          <div className="permissions-table-container">
                              <table className="permissions-table">
                                 <thead className='permissions-header'>
                                   <tr>
                                     <th className="permissions-head">Read</th>
                                      <th className="permissions-head">Edit</th>
                                      <th className="permissions-head">Create</th>
                                      <th className="permissions-head">Delete</th>
                                    </tr>
                                  
                                  </thead>
                                   <tbody>
                                      {permissions.map((permission, index) => (
                                         <tr key={index}>
                                            <td className="permission-label">{permission}</td>
                                           <td className='checkbox--box'>
                                             <input type="checkbox" />
                                           </td>
                                            <td className='checkbox--box'>
                                               <input type="checkbox" />
                                            </td>
                                             <td className='checkbox--box'>
                                               <input type="checkbox" />
                                             </td>
                                              <td className='checkbox--box'>
                                                <input type="checkbox" />
                                             </td>
                                            </tr>
                                          ))}
                                       </tbody>
                                    </table>
                              </div>
                               <div className='both--btn'>
                                       <button type='button' className='cancel--btn2'>Cancel</button>
                                        <button type='button' className='save2--btn2'>Save
                                        <FontAwesomeIcon icon={faSave}  style={{marginLeft: '10px', fontSize: '14px', cursor: 'pointer'}} />
                                        </button>
                               </div>
                        </div>
                        
                  </div>
            </div>
        </div>
    ) 
}

export default AccessControl