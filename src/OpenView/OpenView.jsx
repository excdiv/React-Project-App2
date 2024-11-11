import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import "./OpenView.css";

function OpenView({closeModal}) {

    return (
        <div className="openview-modal">
                <div className="first--class">
                    <h3>12 May 2021</h3>
                    <button onClick={closeModal}  className="close-modal2">
                        &times; {/* Close button */}
                    </button>
                    <form className="form">
                        <label>Complaint</label>
                              <input 
                               type="text" 
                               placeholder="Bleeding Gums, Toothache, Bad breath"
                             />
                        <label>Diagnosis</label>
                              <input 
                                type="text" 
                                placeholder="Gingivitis, Periodontitis"
                            />
                        <label>Treatment</label>
                              <input 
                                type="text" 
                                placeholder="Filling, Extraction, Implant"
                             />
                        <label>Vital Signs</label>
                            <input 
                              type="text" 
                              placeholder="Blood Pressure 120/180, Pulse Rate 80 bpm, Oxygen Saturation 98%"
                           />
                        <label className="single--label">Prescription</label>
                        <table className="medicine--table">
                            <thead>
                                <tr>
                                    <th>Item</th>
                                    <th>Item Price</th>
                                    <th>Dosage</th>
                                    <th>Instruction</th>
                                    <th>Quantity</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Paracetamol</td>
                                    <td>$5.00</td>
                                    <td>500mg</td>
                                    <td>After meals</td>
                                    <td>2</td>
                                    <td>10000</td>
                                </tr>
                                <tr>
                                    <td>Ibuprofen</td>
                                    <td>$3.00</td>
                                    <td>200mg</td>
                                    <td>Twice daily</td>
                                    <td>2</td>
                                    <td>4600</td>
                                </tr>
                                <tr>
                                    <td>Amoxicillin</td>
                                    <td>$8.00</td>
                                    <td>250mg</td>
                                    <td>Before meals</td>
                                    <td>1</td>
                                    <td>15000</td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="button-container">
                           <button className="view--button">
                           View Invoice
                           <FontAwesomeIcon className="eye-icon" icon={faEye} size="1x" style={{ color: "#fff", cursor: "pointer" }} />
                           </button>
                        </div>
                    </form>
                </div>
        </div>
    );
}

export default OpenView;
