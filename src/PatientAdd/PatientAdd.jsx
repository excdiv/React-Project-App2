import React, { useState } from 'react';
import './PatientAdd.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Add this line
import { faTrash, faSave } from '@fortawesome/free-solid-svg-icons';
import Dropzone from '../DropZone/DropZone';

function PatientAdd() {
  const [formData, setFormData] = useState({
    profilePicture: null,
    fullName: '',
    phoneNumber: '',
    email: '',
    gender: '',
    emergencyContact: '',
    dateOfBirth: '',
    address: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // const handleFileChange = (e) => {
  //   setFormData({ ...formData, profilePicture: e.target.files[0] });
  // };

  // const handleSaveChanges = (e) => {
  //   e.preventDefault();
  //   console.log('Patient data saved:', formData);
  // };

  const handleDeleteAccount = () => {
    // Handle account deletion logic
    console.log('Patient account deleted');
  };


  return (
         <div className="add-patient-contain">
                      <h2>Create Patients</h2>
                      <form className="add-patient-form" >
                          <div >
                             <Dropzone />
                          </div>

                           <div className="form-group">
                               <label>Full Name:</label>
                               <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                required
                               />
                          </div>

                          <div className="form-group">
                              <label>Phone Number:</label>
                              <input
                              type="tel"
                              name="phoneNumber"
                              value={formData.phoneNumber}
                              onChange={handleInputChange}
                              required
                               />
                          </div>

                           <div className="form-group">
                              <label>Email:</label>
                              <input
                               type="email"
                               name="email"
                               value={formData.email}
                               onChange={handleInputChange}
                               required
                               />
                           </div>

                           <div className="form-group">
                                <label>Gender:</label>
                                <select
                                  name="gender"
                                  value={formData.gender}
                                  onChange={handleInputChange}
                                  required
                                    >
                                 <option value="">Select Gender</option>
                                 <option value="Male">Male</option>
                                 <option value="Female">Female</option>
                               </select>
                          </div>

                          <div className="form-group">
                              <label>Emergency Contact:</label>
                              <input
                              type="tel"
                              name="emergencyContact"
                              value={formData.emergencyContact}
                              onChange={handleInputChange}
                              required
                                />
                           </div>

                           <div className="form-group">
                               <label>Date of Birth:</label>
                               <input
                               type="date"
                               name="dateOfBirth"
                               value={formData.dateOfBirth}
                               onChange={handleInputChange}
                               required
                             />
                           </div>

                          <div className="form-group">
                              <label>Address:</label>
                              <textarea
                              name="address"
                              value={formData.address}
                              onChange={handleInputChange}
                              required
                              />
                         </div>

                          {/* Buttons Inside the Form */}
                         <div className="form-buttons">
                             <button
                             type="button"
                             className="delete-btn"
                             onClick={handleDeleteAccount}
                              >
                              Delete Account
                              <FontAwesomeIcon icon={faTrash} style={{marginLeft: '10px', fontSize: '14px', cursor: 'pointer'}} />
                                </button>

                               <button type="submit" className="save-btn">
                                  Save Changes
                                  <FontAwesomeIcon icon={faSave}  style={{marginLeft: '10px', fontSize: '14px', cursor: 'pointer'}} />
                                </button>
                          </div>
                     </form>
            </div>
   );
}

export default PatientAdd;
