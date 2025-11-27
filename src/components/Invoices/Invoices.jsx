import React, { useState } from 'react';
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from "react-router-dom";
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import './Invoices.css';

function Invoices() {
    const [patients] = useState([
        { id: "#00123", doctor: "Hugo Lloris", createdDate: "2024-01-12", dueDate: "2024-01-13", amount: "$1000", profileImage: "/images/man-face3.jpg" },
        { id: "#00124", doctor: "Micheal Owen", createdDate: "2024-02-14", dueDate: "2024-01-13", amount: "$1000", profileImage: "/images/man-face4.jpg" },
        { id: "#00125", doctor: "Amina Smith", createdDate: "2024-03-18", dueDate: "2024-01-13", amount: "$1000", profileImage: "/images/woman-face3.jpg" },
        { id: "#00126", doctor: "Mauris auctor", createdDate: "2023-01-23", dueDate: "2024-01-13", amount: "$1000", profileImage: "/images/man-face2.jpg" },
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [dropdownVisible, setDropdownVisible] = useState(null);
    const [selectedPatient, setSelectedPatient] = useState(null);

    const navigate = useNavigate();
    const goToCreateInvoice = () => {
        navigate("/create-invoice")
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const toggleDropdown = (id) => {
        setDropdownVisible(dropdownVisible === id ? null : id);
    };

    const filteredPatients = patients.filter(patient =>
        patient.doctor.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="body--container">
            <div className="navbar--container">
                <Navbar />
            </div>

            <div className="content--container">
                <SearchBar />

                <div className='reception'>
                    <h2>Invoice</h2>
                </div>
                <div className='reception--content2'>
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search by patient name"
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>

                    <table className="patient-table">
                        <thead className='thead--th'>
                            <tr>
                                <th>ID</th>
                                <th>Patient</th>
                                <th>Created At</th>
                                <th>Due Date</th>
                                <th>Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPatients.map((patient) => (
                                <tr key={patient.id} className='tr--hove'>
                                    <td>{patient.id}</td>
                                    <td className="name-col">
                                        <img 
                                            src={patient.profileImage} 
                                            alt={`${patient.doctor}'s profile`} 
                                            className="profile-img"
                                        />
                                        <span className="patient-names">{patient.doctor}</span>
                                    </td>
                                    <td>{patient.createdDate}</td>
                                    <td>{patient.dueDate}</td>
                                    <td>{patient.amount}</td>
                                    <td>
                                        <button className='dot2--btn' onClick={() => toggleDropdown(patient.id)}>...</button>
                                        {dropdownVisible === patient.id && (
                                            <div className="dropdown">
                                                <button className="dropdown-item">
                                                    <FontAwesomeIcon icon={faEye} style={{ color: "#4c956c" }} /> View
                                                </button>
                                                <button className="dropdown-item">
                                                    <FontAwesomeIcon icon={faTrash} style={{ color: "#4c956c" }} /> Delete
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="table-button-wrapper2">
                        <button className="add-patient-button2" onClick={goToCreateInvoice}>+</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Invoices;
