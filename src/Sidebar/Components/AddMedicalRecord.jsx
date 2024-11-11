import React, {useState} from "react";
import Navbar from '../../components/Navbar/Navbar';
import SearchBar from '../../components/SearchBar/SearchBar';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Add this line
import { faArrowLeft, faTrash } from '@fortawesome/free-solid-svg-icons';
import AddMedicine from "../../AddMedicine/AddMedicine";
import './AddMedicalRecord.css'

function AddMedicalRecord() {

    const navigate = useNavigate()

    // list of doctors
    const doctors = [
      "Minhall Khan",
      "Dr. John Smith",
      "Dr. Emily Johnson",
      "Dr. Michael Brown",
      "Dr. Sarah Davis"
      ];

      const [selectedDoctor, setSelectedDoctor] = useState(""); // State to manage the selected doctor

      const handleDoctorChange = (e) => {
          setSelectedDoctor(e.target.value); // Update the selected doctor
        };

        // const [checkedItems, setCheckedItems] = useState({
        //   Root canel: 
        // })

        const items = [
          "Root Canel",
          "Dental Crowns",
          "Dental Braces",
          "Tooth Extraction",
          "Teeth Whitering",
          "Dental Bridges",
          "Dental Implants",
          "Dental Veneers",
          "Dental Sealants",
          "Dentures"
        ];

        const [checkedItems, setCheckedItems] = useState({});

        const handleChange = (event) => {
          const { name, checked } = event.target;
          setCheckedItems((prevItems) => ({
              ...prevItems,
              [name]: checked,
            }));
        };


    return (
        <div className="body--container">
          <div className="navbar--container">
            <Navbar />
          </div>
      
          <div className="content--container">
             <SearchBar />

               <div className="back-button-container">
                 <button className="back-button" onClick={() => navigate(-1)}>
                   <FontAwesomeIcon icon={faArrowLeft} /> {/* Arrow icon */}
                 </button>
                 <h1 className="btn--name">New Medical Record</h1>
             </div>
             <div className="container">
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
                          <span className="patient-age">29 yrs</span>
                       </div>
                   </div>
                </div>

              <form className="form-container">
                  <div>
                      <label>Doctor</label>
                       <select
                         name="doctor"
                         value={selectedDoctor}
                         onChange={handleDoctorChange}
                         required 
                         >
                           <option value="">Select a doctor</option>
                           {doctors.map((doctor, index) => (
                            <option key={index} value={doctor}>
                              {doctor}
                            </option>
                           ))}

                         </select>
                       
                   </div>

                   <div>
                       <label>Complains</label>
                        <textarea
                          type="email"
                          name="email"
                          placeholder="Severe headache and fever"
                          required
                        />
                    </div>

                    <div>
                        <label>Diagnosis</label>
                        <textarea
                          type="password"
                          name="password"
                          placeholder="Migraine"
                          required
                        />
                  </div>

                  <div>
                      <label>Vital Signs</label>
                      <textarea
                         name="description"
                         placeholder="Headache"
                         required
                       />
                   </div>

                   <div>
                    <label>Treatment</label>
                    <div className="treatment-checkboxes">
                                {items.map((item, index) => (
                                    <label key={index} className="checkboxes">
                                        <input
                                            type="checkbox"
                                            name={item}
                                            checked={!!checkedItems[item]} // Convert to boolean
                                            onChange={handleChange}
                                        />
                                        {item}
                                    </label>
                                ))}
                            </div>
                   </div>
                   <div>
                      <label>Medicine</label>
                       <table className="medicine-table">
                         <thead>
                           <tr>
                             <th>Item</th>
                             <th>Item Price</th>
                             <th>Dosage</th>
                             <th>Instruction</th>
                             <th>Quantity</th>
                              <th>Amount</th>
                             <th>Actions</th>
                            </tr>
                         </thead>
                         <tbody>
                            <tr>
                             <td>Paracetamol</td>
                             <td>$5.00</td>
                              <td>500mg</td>
                              <td>After meals</td>
                             <td>2</td>
                             <td>$50.00</td>
                             <td>
                               <button className="delete-button">
                                 <FontAwesomeIcon icon={faTrash} /> {/* Delete icon */}
                               </button>
                             </td>
                            </tr>
                            <tr>
                               <td>Ibuprofen</td>
                                <td>$3.00</td>
                                <td>200mg</td>
                                <td>Twice daily</td>
                                <td>2</td>
                                <td>$60.00</td>
                                <td>
                                  <button className="delete-button">
                                   <FontAwesomeIcon icon={faTrash} /> {/* Delete icon */}
                                 </button>
                               </td>
                              </tr>
                              <tr>
                                <td>Amoxicillin</td>
                                <td>$8.00</td>
                                <td>250mg</td>
                                <td>Before meals</td>
                                <td>1</td>
                                <td>$112.00</td>
                                <td>
                                  <button className="delete-button">
                                   <FontAwesomeIcon icon={faTrash} /> {/* Delete icon */}
                                 </button>
                                </td>
                             </tr>
                           </tbody>
                         </table>
                         <div>
                          <AddMedicine />
                         </div>
                       </div>
               </form>
               </div>
          </div>
        </div>
    )
}

export default AddMedicalRecord