import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css'

function Sidebar() {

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
        <li><Link to="/medical-record">Medical Record</Link></li>
        <li><Link to="/appointments2">Appointments</Link></li>
        <li><Link to="/invoice">Invoices</Link></li>
        <li><Link to="/pay-ment">Payments</Link></li>
        {/* <li><Link to="/images">Images</Link></li> */}
        <li><Link to="/dental-chart">Dental Chart</Link></li>
        <li><Link to="/patient-info">Patient Information</Link></li>
        <li><Link to="/health-info">Health Information</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
