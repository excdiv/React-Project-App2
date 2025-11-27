import React, { useState } from 'react';
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import "./Medicine.css"

function Medicine() {

    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const openPopup = (patient) => {
        setSelectedPatient(patient);
    };

    const medicines = [
        { name: "Paracetamol",  price: 40000, status: "Enabled", inStock: 1000, measure: "Tablet" },
        { name: "Amoxicillin",  price: 20000, status: "Enabled", inStock: 2300, measure: "Capsule" },
        { name: "Ibuprofen",  price: 50000, status: "Disabled", inStock: 5000, measure: "mm" },
        { name: "Aspirin",  price: 34000, status: "Enabled", inStock: 3500, measure: "cm" },
        { name: "Diazepam", price: 1032, status: "Disabled", inStock: 12000, measure: "gm" },
        { name: "Lorazepam", price: 150000, status: "Disabled", inStock: 15500, measure: "mg" },
        { name: "Codeine",  price: 23000, status: "Enabled", inStock: 30000, measure: "ml" },
        { name: "Tramadol",  price: 40000, status: "Enabled", inStock: 200, measure: "lb" },
      ];

    // const filteredPatients = patients.filter(patient =>
    //     patient.receptionist.toLowerCase().includes(searchQuery.toLowerCase())
    // );
    return(

       
        
        <div className="body--container" >

            <div className="navbar--container">
                 <Navbar />
            </div>

            <div className="content--container">
                 <SearchBar />
                 <div className='reception'>
                    <h2>Medicine</h2>
                </div>
                <div className='reception--content1'>
                      <div className="search-container">
                          <input
                              type="text"
                              placeholder="Search 'Amina Smith' "
                              value={searchQuery}
                              onChange={handleSearchChange}
                          />
                       </div>
                       <div className="patient-table1">
                        <table>
                            <thead className="thead--th">
                                <tr>
                                    <td>Name</td>
                                    <td>Price</td>
                                    <td>Status</td>
                                    <td>Instock</td>
                                    <td>Measure</td>
                                    <td>Actions</td>
                                </tr>
                            </thead>
                            <tbody>
                               {medicines.map((medicine, index) => (
                               <tr key={index}>
                                  <td>{medicine.name}</td>
                                  <td>{medicine.price}</td>
                                  <td className={medicine.status === "Enabled" ? "avaliable-status" : "outstock-status"}>
                                     {medicine.status}
                                    </td>
                                  <td>{medicine.inStock}</td>
                                 <td>{medicine.measure}</td>
                                 <td>
                                     <button>...</button>
                                 </td>
                             </tr>
                           ))}
                       </tbody>
                        </table>
                        <div className="table-button-wrapper4">
                                    <button onClick={openPopup}>+</button>
                             </div>
                       </div>
                    </div>
            </div>
        </div>
    )
}

export default Medicine