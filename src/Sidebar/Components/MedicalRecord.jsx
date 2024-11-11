import React, { useState } from 'react';
import Sidebar from '../Sidebar';
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Add this line
import { faArrowLeft, faPlus, faEye, faTrash } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import OpenView from '../../OpenView/OpenView';
import './MedicalRecord.css';


  const MedicalRecord = () => {

    const navigate = useNavigate();

    const handleBackNavigation = () => {
      navigate('/patients'); // Replace '/desired-page' with the actual path

  }

    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  
    // Dummy data for a medical record
    const medicalRecords = [
      {
        date: '2024-10-13',
        complaint: 'Severe headache and fever',
        diagnosis: 'Migraine',
        treatment: 'Pain relief and hydration',
        prescription: 'Paracetamol, Ibuprofen',
        amount: '$150',
      },
      {
        date: '2024-10-10',
        complaint: 'Chest pain and shortness of breath',
        diagnosis: 'Mild heart attack',
        treatment: 'Aspirin, blood thinners',
        prescription: 'Aspirin, Clopidogrel',
        amount: '$2000',
      },
      {
        date: '2024-10-05',
        complaint: 'Sore throat and cough',
        diagnosis: 'Viral infection',
        treatment: 'Rest and fluids',
        prescription: 'Cough syrup, Ibuprofen',
        amount: '$50',
      },
      {
        date: '2024-09-25',
        complaint: 'Back pain',
        diagnosis: 'Lumbar strain',
        treatment: 'Physical therapy and pain relievers',
        prescription: 'Ibuprofen, Muscle relaxants',
        amount: '$100',
      },
    ];
  
    // Toggle functions to open and close modals
    const openViewModal = () => setIsViewModalOpen(true);
    const closeViewModal = () => setIsViewModalOpen(false);

    const openDeleteModal = () => setIsDeleteModalOpen(true);
    const closeDeleteModal = () => setIsDeleteModalOpen(false);

    return (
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
            <Sidebar />
    
            <div className="medical-record-container">
              <div className="header-section">
                <h2>Medical Record</h2>
                <Link to="/add-medical-record">
                  <button className="add-record-button">
                    New Record <FontAwesomeIcon icon={faPlus} />
                  </button>
                </Link>
              </div>
    
                 {medicalRecords.map((record, index) => (
                   <div key={index} className="record-details">
                       <div className="record-row">
                         <div className="date">
                          <p>Date: {record.date}</p>
                         </div>
                       <div className="icons">
                          <FontAwesomeIcon icon={faEye} className="view-icon" onClick={openViewModal} />
                           <FontAwesomeIcon icon={faTrash} className="delete-icon" onClick={openDeleteModal} />
                        </div>
                       </div>
                        <div className="record-row">
                          <div className="details">
                            <p>Complaint: {record.complaint}</p>
                          </div>
                         <div className="icons"></div>
                       </div>
                       <div className="record-row">
                           <div className="details">
                            <p>Diagnosis: {record.diagnosis}</p>
                            </div>
                           <div className="icons"></div>
                       </div>
                        <div className="record-row">
                           <div className="details">
                         <p>Treatment: {record.treatment}</p>
                         </div>
                          <div className="icons"></div>
                       </div>
                       <div className="record-row">
                         <div className="details">
                           <p>Prescription: {record.prescription}</p>
                         </div>
                        <div className="icons"></div>
                       </div>
                        <div className="record-row">
                         <div className="details">
                          <p>Total Amount: {record.amount}</p>
                        </div>
                        <div className="icons"></div>
                      </div>
                      </div>
                    ))}
                    
              {/* View Modal */}
              {/* View Modal */}
               {isViewModalOpen && (
                  <div className="modal-overlay">
                    <div className="modal">
                      <OpenView closeModal={closeViewModal} /> {/* Pass closeModal prop */}
                   </div>
                 </div>
               )}


            {/* Delete Modal */}
            {isDeleteModalOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Delete Medical Record</h3>
                        <p>Are you sure you want to delete this record?</p>
                        <button onClick={closeDeleteModal}>Cancel</button>
                        <button className="delete-confirm-button">Delete</button>
                    </div>
                </div>
            )}
            </div>
          </div>
        </div>
      </div>
    )
  };
  
  export default MedicalRecord