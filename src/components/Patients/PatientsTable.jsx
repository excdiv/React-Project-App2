import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css"; // Calendar's default CSS
import './PatientsTable.css'

const initialPatients = [
  { id: 1, name: "Hugo Lloris", dateCreated: "2024-09-20", gender: "Male", bloodGroup: "O+", age: 29,  profileImage: "/images/man-face.jpg" },
  { id: 2, name: "Mauris Auctor", dateCreated: "2024-09-18", gender: "Female", bloodGroup: "A-", age: 34, profileImage: "/images/woman-face 1.jpg" },
  { id: 3, name: "Micheal Owen", dateCreated: "2024-09-15", gender: "Male", bloodGroup: "B+", age: 40, profileImage: "/images/man-face2.jpg" },
  { id: 4, name: "Sarah Connor", dateCreated: "2024-08-25", gender: "Female", bloodGroup: "AB-", age: 22, profileImage: "/images/first-face.jpeg" },
  { id: 5, name: "Amina Smith", dateCreated: "2022-08-09", gender: "Female", bloodGroup: "A-", age: 25, profileImage: "/images/woman-face 2.jpg" },
  { id: 6, name: "Minhall Khan", dateCreated: "2023-08-22", gender: "Male", bloodGroup: "AB-", age: 51, profileImage: "/images/man-face3.jpg" },
  { id: 7, name: "Alex Morgan", dateCreated: "2022-06-15", gender: "Female", bloodGroup: "AB+", age: 39, profileImage: "/images/woman-face4.jpg" },
  { id: 8, name: "John Doe", dateCreated: "2023-08-27", gender: "Male", bloodGroup: "O+", age: 45, profileImage: "/images/man-face4.jpg" },
  // More sample data
];

function PatientsTable() {
  const [patients, setPatients] = useState(initialPatients);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [genderFilter, setGenderFilter] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false); // State to toggle calendar visibility
  const [selectedDate, setSelectedDate] = useState(new Date());

  const navigate = useNavigate();  // Initialize navigate for redirection

  const filteredPatients = patients
    .filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (genderFilter === "All" || patient.gender === genderFilter)
    )
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.dateCreated) - new Date(a.dateCreated);
      } else {
        return new Date(a.dateCreated) - new Date(b.dateCreated);
      }
    });

  const toggleDropdown = (id) => {
    if (dropdownOpen === id) {
      setDropdownOpen(null); // Close the dropdown if clicked again
    } else {
      setDropdownOpen(id); // Open the dropdown for this row
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSort = (e) => {
    setSortOrder(e.target.value);
  };

  const handleGenderFilter = (e) => {
    setGenderFilter(e.target.value);
  };

  const toggleCalendar = () => {
    setShowCalendar(prev => !prev); // Toggle the state correctly
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setShowCalendar(false); // Close calendar after selecting a date
  };

  // Navigate to Add Patient page on button click
  const goToMedicalRecord = () => {
    navigate("/medical-record");
  };

  const goToAddPatient = () => {
    navigate("/add-patient");
  };


  return (
    <div className="patients-table-container">

      {/* Filters and Calendar */}
      <div className="filters-container">
        {/* Search Bar */}
        <input
          type="text"
          className="search-input"
          placeholder="Search Patients"
          value={searchTerm}
          onChange={handleSearch}
        />

        {/* Sort Options */}
        <select className="sort-select" value={sortOrder} onChange={handleSort}>
          <option value="newest">Sort by Newest</option>
          <option value="oldest">Sort by Oldest</option>
        </select>

        {/* Gender Filter */}
        <select className="gender-select" value={genderFilter} onChange={handleGenderFilter}>
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        {/* Calendar Dropdown */}
        <div className="calendar-dropdown">
          <button className="calendar-toggle" onClick={toggleCalendar}>
            {selectedDate ? selectedDate.toDateString() : "Select Date"}
          </button>
          {showCalendar && (
            <div className="calendar-container">
              <Calendar onChange={handleDateChange} value={selectedDate} />
            </div>
          )}
        </div>
      </div>

      {/* Patients Table */}
      <table className="patients-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Date Created</th>
            <th>Gender</th>
            <th>Blood Group</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.length > 0 ? (
            filteredPatients.map((patient) => (
              <tr key={patient.id} >
                <td>{patient.id}</td>
                <td className="name-column">
                   {/* Display the patient's unique profile image */}
                 <img 
                    src={patient.profileImage} 
                    alt={patient.name} 
                    className="profile-image"
                     />
                 <span className="patient-name">{patient.name}</span>
                </td>
                <td>{new Date(patient.dateCreated).toLocaleDateString()}</td>
                <td className={`gender-column ${patient.gender}`}>
                  {patient.gender}
                </td>
                <td>{patient.bloodGroup}</td>
                <td>{patient.age}</td>
                <td>
                  {/* Action Button with three dots */}
                  <div
                    className="action-button"
                    onClick={() => toggleDropdown(patient.id)}
                  >
                    ...
                  </div>

                  {/* Dropdown Menu */}
                  {dropdownOpen === patient.id && (
                    <div className="dropdown-menu">
                      <button className="dropdown-item" onClick={goToMedicalRecord}>
                      <FontAwesomeIcon icon={faEye} size="1x" style={{ marginRight: '10px', cursor: 'pointer', color: '#4c956c' }} />
                        Edit</button>
                      <button className="dropdown-item">
                      <FontAwesomeIcon icon={faTrash} size="1x" style={{ cursor: 'pointer', color: '#4c956c', marginRight: '10px' }} />
                        Delete</button>
                    </div>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No patients found</td>
            </tr>
          )}
          {/* Button Row at the Bottom of the Table */}
            <tr>
             <td colSpan="7">
             <div className="table-button-wrapper">
                 <button className="add-patient-button" onClick={goToAddPatient}>+</button>
             </div>
            </td>
         </tr>
        </tbody>
      </table>
    </div>
  );
}

export default PatientsTable;
