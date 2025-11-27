import React from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faCalendar, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import '../Patients/Patients.css'
import PatientsTable from "./PatientsTable";
//import PatientsContainer from "./PatientsContainer";



function Patients() {
    return(
        <div className="body--container" >

            <div className="navbar--container">
                 <Navbar />
            </div>

            <div className="content--container">
                 <SearchBar />
                 <div className="patients-container">
                    <div className="patients--1">
                       <h2 className="text--title">Today Patients</h2>
                       <div className="icon--container">
                       <h1 className="header">10</h1>
                       <FontAwesomeIcon icon={faClock} size="sm" style={{backgroundColor: '4c956c', color: 'white', width: '2.5rem', height: '2.5rem', padding: '5px', borderRadius: '4px'}}/>
                       </div>
                       <h3 className="text">Total Patients<span>10</span> today</h3>
                  </div>
                  <div className="patients--1">
                       <h2 className="text--title">Monthly Patients</h2>
                       <div className="icon--container2">
                       <h1 className="header">230</h1>
                       <FontAwesomeIcon icon={faCalendar} size="sm" style={{backgroundColor: 'fb5607', color: 'white', width:'2.5rem', height: '2.5rem', padding: '5px', borderRadius: '4px'}}/>
                       </div>
                       <h3 className="text2">Total Patients<span>230</span> this month</h3>
                   </div>
                    <div className="patients--1">
                       <h2 className="text--title">Yearly Patients</h2>
                       <div className="icon--container3">
                       <h1 className="header">1,500</h1>
                       <FontAwesomeIcon icon={faCalendarAlt} size="sm" style={{backgroundColor: '38b000', color: 'white', width:'2.5rem', height: '2.5rem', padding: '5px', borderRadius: '4px'}}/>
                       </div>
                       <h3 className="text3">Total Patients<span>1,500</span> Today</h3>
                   </div>
              </div>
              <div>
                <PatientsTable />
              </div>
              
            </div>

            
        </div>
    )
}

export default Patients;