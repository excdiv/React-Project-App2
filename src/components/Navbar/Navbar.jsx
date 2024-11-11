import React from "react";
import { Link } from 'react-router-dom';
import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTachometerAlt, faUser, faHospitalUser, faUserMd, faCalendarAlt, faFileInvoiceDollar, faFileInvoice, faCapsules, faChartBar, faCog } from '@fortawesome/free-solid-svg-icons';

function Navbar() {
    return (
        <section className="nav--sec">
            {/* <img src="../images/logo (3).jpg" className="nav--img"></img> */}
            <ul className="nav--orderedlist">
                <Link to="/dashboard" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faTachometerAlt} /> Dashboard
                    </li>
                </Link>
                <Link to="/patients" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faUser} /> Patients
                    </li>
                </Link>
                <Link to="/receptions" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faHospitalUser} /> Receptions
                    </li>
                </Link>
                <Link to="/doctors" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faUserMd} /> Doctors
                    </li>
                </Link>
                <Link to="/appointments" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faCalendarAlt} /> Appointments
                    </li>
                </Link>
                <Link to="/payments" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faFileInvoiceDollar} /> Payments
                    </li>
                </Link>
                <Link to="/invoices" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faFileInvoice} /> Invoices
                    </li>
                </Link>
                <Link to="/services" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faCapsules} /> Services
                    </li>
                </Link>
                <Link to="/medicine" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faCapsules} /> Medicine
                    </li>
                </Link>
                <Link to="/campaigns" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faChartBar} /> Campaigns
                    </li>
                </Link>
                <Link to="/settings" className="fonts">
                    <li className="nav--list">
                        <FontAwesomeIcon className="fonts" icon={faCog} /> Settings
                    </li>
                </Link>
            </ul>
        </section>
    );
}

export default Navbar;
