import React, { useState } from "react";
import "./AddMedicine.css";

function AddMedicine() {
    const [showModal, setShowModal] = useState(false);
    const [medicine, setMedicine] = useState("");
    const [instruction, setInstruction] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [dosageQuantity, setDosageQuantity] = useState("");
    const [dosageTimes, setDosageTimes] = useState({
        morning: false,
        afternoon: false,
        evening: false,
    });

    const toggleModal = () => {
        setShowModal(!showModal);
    };

    const handleAddMedicine = () => {
        // Logic for adding the medicine item to the list
        toggleModal(); // Close modal after adding
    };

    return (
        <div>
            <button className="add-medicine-button" onClick={toggleModal}>
                Add Medicine +
            </button>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal">
                       <div className="modal-header">
                            <h3>Add Item</h3> {/* Title at the top */}
                            <button onClick={toggleModal} className="close-modal">
                                &times; {/* Close button */}
                            </button>
                        </div>
                        <form className="medicine-form">
                            <label>Choose Medicine</label>
                            <input
                                type="text"
                                value={medicine}
                                onChange={(e) => setMedicine(e.target.value)}
                                placeholder="Medicine name"
                                required
                            />

                            <label>Instruction</label>
                            <select
                                value={instruction}
                                onChange={(e) => setInstruction(e.target.value)}
                                required
                            >
                                <option value="">Select instruction</option>
                                <option value="Before meals">Before meals</option>
                                <option value="After meals">After meals</option>
                            </select>

                            <label>Quantity</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                min="1"
                                required
                            />

                            <label>Dosage Quantity</label>
                            <input
                                type="text"
                                value={dosageQuantity}
                                onChange={(e) => setDosageQuantity(e.target.value)}
                                placeholder="e.g., 500mg"
                                required
                            />

                            <label>Dosage Timing</label>
                            <div className="dosage-checkboxes">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={dosageTimes.morning}
                                        onChange={() =>
                                            setDosageTimes((prev) => ({
                                                ...prev,
                                                morning: !prev.morning,
                                            }))
                                        }
                                    />
                                    Morning
                                </label>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={dosageTimes.afternoon}
                                        onChange={() =>
                                            setDosageTimes((prev) => ({
                                                ...prev,
                                                afternoon: !prev.afternoon,
                                            }))
                                        }
                                    />
                                    Afternoon
                                </label>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={dosageTimes.evening}
                                        onChange={() =>
                                            setDosageTimes((prev) => ({
                                                ...prev,
                                                evening: !prev.evening,
                                            }))
                                        }
                                    />
                                    Evening
                                </label>
                            </div>

                            <div className="summary">
                                <p>
                                    <strong>Summary:</strong> {medicine}, {dosageQuantity}, {instruction}, Quantity: {quantity}
                                </p>
                            </div>

                            <button type="button" className="add-button" onClick={handleAddMedicine}>
                                Add +
                            </button>
                        </form>
                        <button className="close-modal" onClick={toggleModal}>
                            
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AddMedicine;
