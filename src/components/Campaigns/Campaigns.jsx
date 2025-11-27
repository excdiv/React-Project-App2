import React, { useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import data from "./data";
import Cards from "./Cards";
import { FaTimes, FaWhatsapp } from "react-icons/fa";
import { Mail, MessageCircle } from "lucide-react";
import "./Campaigns.css";
import "./Cards.css";
import DropImage from "../../DropImage/DropImage";

function Campaigns() {
    const [viewModalOpener, setViewModalOpener] = useState(false);
    const [selectedForm, setSelectedForm] = useState("email"); // Default form

    const handleFormChange = (formType) => {
        setSelectedForm(formType);
    };

    const cards = data.map((item) => (
        <div key={item.title} className="campaign-card-container">
            <Cards item={item} />
        </div>
    ));

    return (
        <div className="body--container">
            <div className="navbar--container">
                <Navbar />
            </div>

            <div className="content--container">
                <SearchBar />
                <div className="campaigns--content">
                    <div className="campaign-header">
                        <h3>Campaigns</h3>
                        <button className="new-campaigns-button" onClick={() => setViewModalOpener(true)}>
                            New Campaign +
                        </button>
                    </div>
                    <div className="campaigns-grid">{cards}</div>
                </div>
            </div>

            {viewModalOpener && (
                <div className="modal-over">
                    <div className="modal-contact">
                        <button className="close-button" onClick={() => setViewModalOpener(false)}>
                            <FaTimes />
                        </button>
                        <h3>Create Campaign</h3>

                        {/* Communication Buttons */}
                        <div className="button-group">
                            <button
                                className={`contact-button ${selectedForm === "email" ? "clicked" : ""}`}
                                onClick={() => handleFormChange("email")}
                            >
                                <Mail size={20} />
                                Email
                            </button>
                            <button
                                className={`contact-button ${selectedForm === "whatsapp" ? "clicked" : ""}`}
                                onClick={() => handleFormChange("whatsapp")}
                            >
                                <FaWhatsapp size={20} />
                                WhatsApp
                            </button>
                            <button
                                className={`contact-button ${selectedForm === "sms" ? "clicked" : ""}`}
                                onClick={() => handleFormChange("sms")}
                            >
                                <MessageCircle size={20} />
                                SMS
                            </button>
                        </div>

                        {/* Dynamic Form Rendering */}
                        {selectedForm === "email" && (
                            <form>
                                <label>Campaign Title</label>
                                <input type="text" placeholder="Offer on dental checkup" />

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

                                <label>Message</label>
                                <textarea placeholder="Dear Patient, We are delighted to offer you a free dental checkup..."></textarea>

                                <div>
                                    <label>Image (Optional)</label>
                                    <DropImage />
                                </div>
                            </form>
                        )}

                        {selectedForm === "whatsapp" && (
                            <form>
                                <label>Campaign Title</label>
                                <input type="text" placeholder="Offer dental checkup" />

                                <label>Send To</label>
                                <input type="text" placeholder="All Patients" />

                                <label>Message</label>
                                <textarea placeholder="Dear Delight patients..."></textarea>

                            </form>
                        )}

                        {selectedForm === "sms" && (
                            <form>
                                <label>Campaign Title</label>
                                <input type="text" placeholder="Offer dental checkup" />

                                <label>Send To</label>
                                <input type="text" placeholder="All Patients" />

                                <label>Message</label>
                                <textarea placeholder="Dear Delight patients..."></textarea>
                            </form>
                        )}

                        {/* Send Campaign Button */}
                        <button className="send-campaign-button">Send Campaign</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Campaigns;
