import React, { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faUpload } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import './EditPayment.css'

function EditPayment() {

    const status  = ["Pending...", "Cancelled", "Paid"];

    const handleStatusChange = (e) => {
        setSelectedStatus(e.target.value);
    };
  const navigate = useNavigate();
  const [selectedStatus, setSelectedStatus] = useState("");

  

  return (
    <div className="body--container">
      <div className="navbar--container">
        <Navbar />
      </div>

      <div className="content--container">
        <SearchBar />
        <div className="back-button-container1">
          <div className="left-section">
            <button className="back-button1" onClick={() => navigate(-2)}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <h2 className="h2--payment">Edit Preview</h2>
          </div>
        </div>
        <div className="paid3">
            <div className="paid--items">
               <h4>Paid</h4>
               <div className="details-container">
                   <p className="value1">#78291</p>
                   <p>Date: 12/4/2023</p>
                   <p>Date Due: 15/4/2023</p>
               </div>
             </div>
             <div className="paid--section">
                <div className="paid--items2">
                   <h4 className="paid-text">From:</h4>
                    <p className="name-title">Nova Dental Clinic</p>
                    <span>nova@gmail.com</span>
                    <p className="paid-num">+(234)349 459 893</p>
                 </div>
                  <div className="paid--items2">
                    <h4 className="paid-text">To:</h4>
                    <p className="name-title">Hugo Lloris</p>
                    <span>hugolloris@gmail.com</span>
                    <p className="paid-num">+1 349 909 893</p>
                  </div>
              </div>
              <div className="paid--tables-and-expense">
                  <div className="paid--tables">
                    <table>
                     <thead>
                        <tr>
                          <th>Item</th>
                          <th>Item Price</th>
                          <th>Quantity</th>
                          <th>Amount</th>
                       </tr>
                     </thead>
                     <tbody>
                        <tr>
                           <td className="paid-td">Dental Bridges</td>
                           <td>5000</td>
                            <td>1</td>
                            <td>5000</td>
                         </tr>
                          <tr>
                             <td className="paid-td">Dental Veneers</td>
                             <td>15000</td>
                             <td>2</td>
                             <td>32000</td>
                          </tr>
                          <tr>
                             <td className="paid-td">Dental Braces</td>
                             <td>10000</td>
                              <td>3</td>
                              <td>30000</td>
                          </tr>
                          <tr>
                            <td className="paid-td">Dental Sealants</td>
                            <td>20000</td>
                            <td>4</td>
                            <td>80000</td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                   <div className="paid-expense">
                      <div className="expense-item">
                        <span>Paid:</span>
                        <p>NHCF</p>
                     </div>
                     <div className="expense-item">
                        <span>Currency:</span>
                        <p>USD($)</p>
                     </div>
                     <div className="expense-item">
                        <span>Sub Total:</span>
                        <p>$549</p>
                     </div>
                     <div className="expense-item">
                       <span>Discount:</span>
                       <p>$49</p>
                     </div>
                     <div className="expense-item">
                       <span>Tax:</span>
                       <p>$4.90</p>
                     </div>
                     <div className="expense-item">
                         <span>Grand Total:</span>
                        <p className="expense-p">$6000</p>
                     </div>
                     <div className="update-head">
                        <button className="update--btn">Update 
                            <FontAwesomeIcon icon={faUpload} style={{ marginLeft: "15px", color: "#fff" }} />
                        </button>
                     </div>
                   </div>
                 </div> 
                 <div className="status-change">
                    <form>
                        <label className="status-form">Change Status</label>
                        <select
                          className="status-select"
                          id="status"
                          value={selectedStatus}
                          onChange={handleStatusChange}
                          >
                            <option value="Pending">Pending</option>
                            {status.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                          </select>
                          <label className="status-form2">Notes</label>
                          <textarea typeof="text" placeholder="Thank you for your business. We hope to work with you again soon." ></textarea>
                    </form>
                 </div>
                 {/* <div className="paid-notes">
                   <h4>Notes</h4>
                   <p>Thank you for your business. We hope to work with you again soon. You can pay invoice online at <a href="http://www.example.com/payments">www.example.com/payments</a>.</p>
                 </div> */}
               </div>
             </div>
             </div>
)
}

export default EditPayment