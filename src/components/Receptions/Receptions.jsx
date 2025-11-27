import React, { useState } from 'react';
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash, faTimes, faSave } from '@fortawesome/free-solid-svg-icons';
import DropImage from '../../DropImage/DropImage';
import './Receptions.css';

function Receptions() {

    // Sample patient data
    const [patients] = useState([
        { id: 1, receptionist: "Jane Smith", createdDate: "2024-01-12", phone: "123-456-7890", title: "Dr.", email: "jane@example.com", profileImage: "/images/woman-face 1.jpg" },
        { id: 2, receptionist: "Sara Lee", createdDate: "2024-02-14", phone: "987-654-3210", title: "Dr.", email: "sara@example.com", profileImage: "/images/woman-face 2.jpg" },
        { id: 3, receptionist: "Tom White", createdDate: "2024-03-18", phone: "555-123-4567", title: "Dr.", email: "tom@example.com", profileImage: "/images/man-face3.jpg" },
        { id: 4, receptionist: "George Brown", createdDate: "2023-01-23", phone: "555-667-9596", title: "Dr.", email: "george@example.com", profileImage: "/images/man-face4.jpg" },
        { id: 5, receptionist: "Mary Johnson", createdDate: "2024-11-18", phone: "350-223-7467", title: "Dr.", email: "mary@example.com", profileImage: "/images/woman-face4.jpg" },
        { id: 6, receptionist: "John Doe", createdDate: "2023-06-19", phone: "234-193-4117", title: "Dr.", email: "john@example.com", profileImage: "/images/man-face2.jpg" },
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [dropdownVisible, setDropdownVisible] = useState(null);
    const [selectedPatient, setSelectedPatient] = useState(null);

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const toggleDropdown = (id) => {
        setDropdownVisible(dropdownVisible === id ? null : id);
    };

    const openPopup = (patient) => {
        setSelectedPatient(patient);
    };

    const closePopup = () => {
        setSelectedPatient(null);
    };

    const filteredPatients = patients.filter(patient =>
        patient.receptionist.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const [selectedTitle, setSelectedTitle] = useState('');

    // List of titles to choose from
    const titles = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];

    // Handle dropdown change
    const handleTitleChange = (e) => {
        setSelectedTitle(e.target.value);
    };

    const permissions = ["Patient", "Appointment", "Invoice", "Payment"];

    return (
        <div className="body--container">
            <div className="navbar--container">
                <Navbar />
            </div>

            <div className="content--container">
                <SearchBar />

                <div className='reception'>
                    <h2>Receptions</h2>
                </div>
                <div className='reception--content'>
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search 'Amina Smith' "
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>

                    <table className="patient-table">
                        <thead className='thead--th'>
                            <tr>
                                <th>ID</th>
                                <th>Receptionist</th>
                                <th>Created At</th>
                                <th>Phone Number</th>
                                <th>Title</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPatients.map((patient) => (
                                <tr key={patient.id} className='tr--hove'>
                                    <td>{patient.id}</td>
                                    <td className="name-col">
                                         {/* Display the patient's unique profile image */}
                                       <img 
                                      src={patient.profileImage} 
                                      alt={patient.receptionist} 
                                       className="profile-img"
                                      />
                                       <span className="patient-names">{patient.receptionist}</span>
                                    </td>
                                    {/* <td>{patient.receptionist}</td> */}
                                    <td>{patient.createdDate}</td>
                                    <td> <span className='phone--color'>{patient.phone}</span> </td>
                                    <td>{patient.title}</td>
                                    <td>{patient.email}</td>
                                    <td>
                                        <button className='dot--btn' onClick={() => toggleDropdown(patient.id)}>...</button>
                                        {dropdownVisible === patient.id && (
                                            <div className="dropdown">
                                                <button className="dropdown-item" onClick={() => openPopup(patient)}>
                                                    <FontAwesomeIcon icon={faEye} style={{color: "#4c956c"}} /> View
                                                </button>
                                                <button className="dropdown-item">
                                                    <FontAwesomeIcon icon={faTrash} style={{color: "#4c956c"}} /> Delete
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="table-button-wrapper2">
                           <button className="add-patient-button2" onClick={openPopup}>+</button>
                    </div>
                </div>
            </div>

            {/* Popup Modal */}
            {selectedPatient && (
                <div className="popup">
                    <div className="popup-content">
                        <button className="close-button" onClick={closePopup}>
                            <FontAwesomeIcon icon={faTimes} />
                        </button>
                        <h3 className='edit--text'>Edit Stuff</h3>
                        <h4 className='prof--img'>Profile Image</h4>
                        <div>
                          <DropImage />
                        </div>
                        <div className='form--group'>
                          <form>
                            <div className='full--name'>
                            <label>Full Name</label>
                            <input type='text' placeholder='John Doe' />
                            </div>
                            <div>
                              <label className='label--labels'>Title</label>
                              <select 
                                id="title" 
                                value={selectedTitle} 
                                onChange={handleTitleChange}
                               >
                               <option value="">Dr..</option>
                                 {titles.map((title) => (
                                   <option key={title} value={title}>
                                      {title}
                                    </option>
                                  ))}
                               </select>
                            </div>
                            <div>
                              <label className='label--labels'>Email</label>
                              <input type='text' />
                            </div>
                            <div>
                              <label className='label--labels'>Phone Number</label>
                              <input type='text' />
                            </div>
                            <div>
                              <label className='label--labels'>Password</label>
                              <input type='text' />
                            </div>
                          </form>
                        </div>
                        <div>
                          <h3 className='head--header'>Access</h3>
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
                                       <button type='button' className='cancel--btn'>Cancel</button>
                                        <button type='button' className='save2--btn'>Save
                                        <FontAwesomeIcon icon={faSave}  style={{marginLeft: '10px', fontSize: '14px', cursor: 'pointer'}} />
                                        </button>
                               </div>
                        </div>
                        
                    </div>
                </div>
            )}
        </div>
    );
}

export default Receptions;
