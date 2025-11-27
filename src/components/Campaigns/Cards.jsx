import React, { useState } from "react";
import { FaEllipsisV, FaEnvelope, FaWhatsapp, FaSms, FaEye, FaTrash, FaTimes } from "react-icons/fa"; 
import "./Cards.css";
import DropImage from "../../DropImage/DropImage";

function Cards({ item }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [viewModalOpen, setViewModalOpen] = useState(false);

    const iconMap = {
        FaEnvelope: <FaEnvelope className="FaEnvelope" />,
        FaWhatsapp: <FaWhatsapp className="FaWhatsapp" />,
        FaSms: <FaSms className="FaSms" />
    };

    return (
        <>
            <div className="card-container">
                <div className="card-header">
                    <div className="title-container">
                        <h5>
                            {iconMap[item.icon] || <FaEnvelope className="FaEnvelope" />}
                            {item.title}
                        </h5>
                        <p className="subtitle">{item.subtitle}</p>
                    </div>
                    <div className="menu-container-cam">
                        <button className="menu-button-cam" onClick={() => setMenuOpen(!menuOpen)}>
                            <FaEllipsisV />
                        </button>
                        {menuOpen && (
                            <div className="dropdown-menu-cam">
                                <button className="dropdown-item-cam" onClick={() => setViewModalOpen(true)}>
                                    <FaEye className="dropdown-icon" style={{ color: "#4c956c" }} /> View
                                </button>
                                <button className="dropdown-item-cam delete">
                                    <FaTrash className="dropdown-icon" style={{ color: "#4c956c" }} /> Delete
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <h6>{item.text}</h6>
                <p>{item.paragraph}</p>
                <button>{item.days}</button>
            </div>

            {/* View Modal - Render outside the card container */}
            {viewModalOpen && (
                <div className="modal-over">
                    <div className="modal-contact">
                        <button className="close-button" onClick={() => setViewModalOpen(false)}>
                            <FaTimes />
                        </button>
                        <h3>View Campaign</h3>
                        <form>
                            {/* First input - Takes full width */}
                            <label>Campaign Title</label>
                            <input type="text" placeholder="Offer on dental checkup" />

                            {/* Grid layout for next 4 inputs */}
                            <div className="input-grid">
                                <div>
                                    <label>Send To</label>
                                    <input type="text" placeholder="All Patients" />
                              </div>
                               <div>
                                   <label>Email Subject</label>
                                   <input type="text" placeholder="Delight patients with a free dental checkup" />
                               </div>
                                <div>
                                    <label>Header</label>
                                    <input type="text" placeholder="How do I avail this offer" />
                               </div>
                               <div>
                                    <label>Sub-header</label>
                                    <input type="text" placeholder="Offer on dental checkup" />
                                </div>
                           </div>

                           {/* Textarea - Takes full width */}
                            <label>Message</label>
                             <textarea typeof="text" placeholder="Dear Patient, We are delighted to offer you a free dental checkup, please visit our clinic to avail this offer. Thank you, have a nice day and welcome to our clinic..."></textarea>

                             <div>
                                <label>Image (Optional)</label>
                                <DropImage />
                             </div>
                      </form>

                    </div>
                </div>
            )}
        </>
    );
}

export default Cards;
