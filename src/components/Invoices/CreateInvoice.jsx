import React, { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCancel, faDeleteLeft, faDumpster, faSave, faTrash, faUpload, faTimes } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "./CreateInvoice.css"


function CreateInvoice() {
    
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Function to open modal
  const openModal = () => setIsModalOpen(true);
  
  // Function to close modal
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="body--container">
      <div className="navbar--container">
        <Navbar />
      </div>

      <div className="content--container">
        <SearchBar />
        <div className="back-button-container1">
          <div className="left-section">
            <button className="back-button1" onClick={() => navigate(-1)}>
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
            <h2 className="h2--payment">Create Invoice</h2>
          </div>
        </div>
        <div className="paid3">
            <div className="paid--items">
               <h4>Paid</h4>
               <div className="details-container1">
                   <p className="value2">Date</p>
                   <p className="value3">12/4/2023 - 15/4/2023</p>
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
                    <button className="paid-button" onClick={openModal}>+ Add</button>
                  </div>
              </div>

              {/* Modal */}
          {isModalOpen && (
            <div className="modal-overlay-invoce">
              <div className="modal-content-invoice">
                <h3>Add New Item</h3>
                <form>
                  <label>Item Name</label>
                  <input type="text" placeholder="Enter item name" />
                  
                  <label>Price</label>
                  <input type="number" placeholder="Enter price" />
                  
                  <label>Quantity</label>
                  <input type="number" placeholder="Enter quantity" />
                  
                  <button type="submit" className="save-btn-invoice">Save</button>
                  <button type="button" className="close-btn-invoice" onClick={closeModal}>
                    <FontAwesomeIcon icon={faTimes} /> Close
                  </button>
                </form>
              </div>
            </div>
          )}
              <div className="paid--tables-and-expense">
                  <div className="paid--tables">
                    <table>
                     <thead>
                        <tr>
                          <th>Item</th>
                          <th>Item Price</th>
                          <th>Quantity</th>
                          <th>Amount</th>
                          <th>Action</th>
                       </tr>
                     </thead>
                     <tbody>
                        <tr>
                           <td className="paid-td">Dental Implants</td>
                           <td>5000</td>
                            <td>1</td>
                            <td>5000</td>
                            <td>
                               <button>
                                  <FontAwesomeIcon icon={faTrash} style={{background: "rgb(228, 186, 186)", color: "red"}} />
                                </button>
                            </td>
                         </tr>
                          <tr>
                             <td className="paid-td">Dental Crowns</td>
                             <td>15000</td>
                             <td>2</td>
                             <td>32000</td>
                             <td>
                               <button>
                                  <FontAwesomeIcon icon={faTrash} style={{background: "rgb(228, 186, 186)", color: "red"}} />
                                </button>
                            </td>
                          </tr>
                          <tr>
                             <td className="paid-td">Dental Sealants</td>
                             <td>10000</td>
                              <td>3</td>
                              <td>30000</td>
                              <td>
                                <button>
                                <FontAwesomeIcon icon={faTrash} style={{background: "rgb(228, 186, 186)", color: "red"}} />
                                </button>
                            </td>
                          </tr>
                          <tr>
                            <td className="paid-td">Dental Sealants</td>
                            <td>20000</td>
                            <td>4</td>
                            <td>80000</td>
                            <td>
                               <button>
                                <FontAwesomeIcon icon={faTrash} style={{background: "rgb(228, 186, 186)", color: "red"}} />
                                </button>
                            </td>
                         </tr>
                       </tbody>
                     </table>
                   </div>
                   <div className="paid-expense">
                    <div className="t"> 
                    <div className="tax">
                        <form>
                            <label>Tax</label>
                            <input type="text" placeholder="3000" />
                            <label>Discount</label>
                            <input type="text" placeholder="3" />
                        </form>
                    </div>
                    </div>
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
                        <button className="update--btn">Save and Send 
                            <FontAwesomeIcon icon={faSave} style={{ marginLeft: "15px", color: "#fff" }} />
                        </button>
                     </div>
                   </div>
                </div>
            </div>
        </div>
    </div>
 )
 }

 export default CreateInvoice
