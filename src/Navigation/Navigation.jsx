import React from 'react';
import { Link } from 'react-router-dom';


function Navigation() {
  return (
    <div className="sidebar">

      <div className="sidebar--patient-info">
        <img
          src="/images/man-face.jpg" // Replace this with the patient's image URL
          alt="Patient"
          className="patient-image"
        />
        <div>
          <h3 className="patient-name">Hugo Lloris</h3> {/* Replace with dynamic name */}
          <span className="patient-email">hugolioris@gmail</span>
          <p className="patient-phone">+123 456 7890</p> {/* Replace with dynamic phone */}
        </div>
      </div>
          <ul className="sidebar--links">
            <li><Link to="/personal-information">Personal Information</Link></li>
            <li><Link to="/patient2">Patients</Link></li>
            <li><Link to="/appoint">Appointments</Link></li>
            <li><Link to="/pay">Payments</Link></li>
            {/* <li><Link to="/images">Images</Link></li> */}
            <li><Link to="/in-voice">Invoices</Link></li>
            <li><Link to="/access-control">Access Control</Link></li>
            <li><Link to="/change-password">Change Password</Link></li>
          </ul>
      </div>
        
    
  )
}

export default Navigation
