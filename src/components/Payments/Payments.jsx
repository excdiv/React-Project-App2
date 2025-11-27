import React from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faCalendar, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import PaymentsTable from "./PaymentsTable";
import './Payments.css'



function Payments() {
    return(
        <div className="body--container" >

            <div className="navbar--container">
                 <Navbar />
            </div>

            <div className="content--container">
                 <SearchBar />
                 <div className="payments--container">
                    <div className="payments-1">
                       <h2 className="text--title">Today Payments</h2>
                       <div className="icon--container1">
                       <h1 className="header">4,42,236</h1>
                       <FontAwesomeIcon 
                          icon={faClock} 
                          size="sm" 
                          style={{
                             backgroundColor: '#4c956c', 
                             color: 'white', 
                             width: '1.5rem', 
                             height: '1.5rem',
                             borderRadius: '50%', /* Makes the background a circle */
                             padding: '0.5rem'    /* Adds space inside the icon */
                           }}
                      />

                       </div>
                       <h3 className="text">Total Patients<span>4,42,236</span> today</h3>
                  </div>
                  <div className="payments-1">
                       <h2 className="text--title">Monthly Payments</h2>
                       <div className="icon--container2">
                       <h1 className="header">12,42,500</h1>
                       <FontAwesomeIcon 
                           icon={faCalendar} 
                           size="sm" 
                           style={{
                             backgroundColor: '#fb5607', 
                             color: 'white', 
                             width: '1.5rem', 
                             height: '1.5rem',
                             borderRadius: '50%', /* Makes the background a circle */
                             padding: '0.5rem'    /* Adds space inside the icon */
                           }}
                        />

                       </div>
                       <h3 className="text2">Total Patients<span>12,42,500</span> this month</h3>
                   </div>
                    <div className="payments-1">
                       <h2 className="text--title">Yearly Payments</h2>
                       <div className="icon--container3">
                       <h1 className="header">345,70,000</h1>
                       <FontAwesomeIcon 
                           icon={faCalendarAlt} 
                           size="sm" 
                           style={{
                             backgroundColor: '#38b000', 
                             color: 'white', 
                             width: '1.5rem', 
                             height: '1.5rem',
                             borderRadius: '50%', /* Makes the background a circle */
                            padding: '0.5rem'    /* Adds space inside the icon */
                          }}
                      />

                       </div>
                       <h3 className="text3">Total Patients<span>345,70,000</span> this year</h3>
                   </div>
              </div>
              <div>
                <PaymentsTable />
              </div>
              
            </div>

            
        </div>
    )
}

export default Payments;