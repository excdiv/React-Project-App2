import React from "react";   
import Navigation from "../Navigation";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import "./Patient2.css"



function Patient2() {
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
                  <div className="pat--info">
                    <label className="pat--text">Patients</label>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Patients</th>
                                <th>Created At</th>
                                <th>Gender</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>2</td>
                                <td>Mauric auctor</td>
                                <td>29 Aug 2020</td>
                                <td className="pat-male">Male</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td>Micheal Owen</td>
                                <td>12 Jan 2021</td>
                                <td className="pat-male">Male</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td>Amina Smith</td>
                                <td>04 Feb 2023</td>
                                <td className="pat-female">Female</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>5</td>
                                <td>Minhan Khan</td>
                                <td>30 Dec 2020</td>
                                <td className="pat-male">Male</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>6</td>
                                <td>Alex Morgan</td>
                                <td>31 Jan 2021</td>
                                <td className="pat-female">Female</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>7</td>
                                <td>Jane Doe</td>
                                <td>19 Mar 2024</td>
                                <td className="pat-female">Female</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>8</td>
                                <td>David Beckham</td>
                                <td>01 Jun 2019</td>
                                <td className="pat-male">Male</td>
                                <td>
                                    <button>...</button>
                                </td>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>Hugo Lloris</td>
                                <td>20 Aug 2021</td>
                                <td className="pat-male">Male</td>
                                <td>
                                    <button className="dot2--btn">...</button>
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

export default Patient2