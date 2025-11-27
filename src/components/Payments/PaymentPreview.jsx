import React, { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faShare, faPrint, faFileDownload, faSms, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { faEdit } from "@fortawesome/free-regular-svg-icons";
import "./PaymentPreview.css";
import { faTelegram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";

function PaymentPreview() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleShareClick = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const goToEditPayment = () => {
    navigate("/edit-payment");
  };
  
  

  return (
    <div className={`body--container ${isModalOpen ? "dimmed" : ""}`}>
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
            <h2 className="h2--payment">Payment Preview</h2>
          </div>
          <div className="preview--btns">
            <button onClick={handleShareClick}>
              Share
              <FontAwesomeIcon icon={faShare} style={{ marginLeft: "5px" }} />
            </button>
            <button>
              Download
              <FontAwesomeIcon icon={faFileDownload} style={{ marginLeft: "5px" }} />
            </button>
            <button>
              Print
              <FontAwesomeIcon icon={faPrint} style={{ marginLeft: "5px" }} />
            </button>
            <button onClick={goToEditPayment}>
              Edit
              <FontAwesomeIcon icon={faEdit} style={{ marginLeft: "5px" }} />
            </button>
          </div>
        </div>
        <div className="paid">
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
                   </div>
                 </div> 
                 <div className="paid-notes">
                   <h4>Notes</h4>
                   <p>Thank you for your business. We hope to work with you again soon. You can pay invoice online at <a href="http://www.example.com/payments">www.example.com/payments</a>.</p>
                 </div>
               </div>
             </div>

       {/* Modal */}
{isModalOpen && (
  <div className="modal-overlay9">
    <div className="modal-container9">
      {/* Modal Header */}
      <div className="modal-header9">
        <p className="modal-title9">Share with patient via</p>
        <button onClick={closeModal} className="modal-close-btn9">✖</button>
      </div>

      {/* Sharing Options */}
      <div className="modal-options">
        <div className="modal-option active">
          <div className="option-icon"> <FontAwesomeIcon icon={faEnvelope} style={{color: "#4c956c", backgroundColor: "#fff", borderRadius: "50%", fontSize: "24px", padding: "10px"}}/></div>
          <div>
            <p className="option-title">Email</p>
            <p className="option-subtitle">Send to patient email address</p>
          </div>
        </div>

        <div className="modal-option">
          <div className="option-icon"> <FontAwesomeIcon icon={faSms} style={{color: "blue", backgroundColor: "#fff", borderRadius: "50%", fontSize: "24px", padding: "10px"}} /> </div>
          <div>
            <p className="option-title">SMS</p>
            <p className="option-subtitle">Send to patient phone number</p>
          </div>
        </div>

        <div className="modal-option">
          <div className="option-icon" > <FontAwesomeIcon icon={faWhatsapp} style={{color: 'green', backgroundColor: "#fff", borderRadius: "50%", fontSize: "24px", padding: "10px"}} /></div>
          <div>
            <p className="option-title">WhatsApp</p>
            <p className="option-subtitle">Send to patient WhatsApp account</p>
          </div>
        </div>

        <div className="modal-option">
          <div className="option-icon"> <FontAwesomeIcon icon={faTelegram} style={{color: "blue", backgroundColor: "#fff", borderRadius: "50%", fontSize: "24px", padding: "10px"}} /></div>
          <div>
            <p className="option-title">Telegram</p>
            <p className="option-subtitle">Send to patient Telegram account</p>
          </div>
        </div>
      </div>

      {/* Send Button */}
      <button className="modal-send-btn9">Send</button>
    </div>
  </div>
)}

        </div>
     
     
  );
}

export default PaymentPreview;
