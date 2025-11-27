import React, { useState, useEffect, useRef } from "react";
import SearchBar from "../SearchBar/SearchBar";
import Navbar from "../Navbar/Navbar";
import "./Services.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";

function Services() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const openPopup = () => {
    setSelectedPatient({});
  };

  const closePopup = () => {
    setSelectedPatient(null);
  };

  const toggleButton = () => {
    setIsEnabled(!isEnabled);
  };

  const toggleDropdown = (index) => {
    setDropdownOpen(dropdownOpen === index ? null : index);
  };

  const handleEditService = (service) => {
    setSelectedService(service);
    setEditModalOpen(true);
  };

  const handleDeleteService = (serviceName) => {
    console.log(`Deleting ${serviceName}`);
    // Add deletion logic here
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedService(null);
  };

  const services = [
    { name: "Root Canal", date: "23 June, 2021", price: 40000, status: "Enabled" },
    { name: "Teeth Whitening", date: "12 Jan, 2022", price: 20000, status: "Enabled" },
    { name: "Dental Implants", date: "12 April, 2023", price: 50000, status: "Disabled" },
    { name: "Dental Crowns", date: "10 Aug, 2022", price: 34000, status: "Enabled" },
    { name: "Dental Bridges", date: "23 June, 2022", price: 1032, status: "Disabled" },
    { name: "Dental Veneers", date: "09 Dec, 2021", price: 150000, status: "Disabled" },
    { name: "Dental Braces", date: "05 Feb, 2022", price: 23000, status: "Enabled" },
    { name: "Dental Sealants", date: "16 Nov, 2022", price: 40000, status: "Enabled" },
    { name: "Dentures", date: "02 Jan, 2020", price: 19000, status: "Disabled" },
  ];

  return (
    <div className="body--container">
      <div className="navbar--container">
        <Navbar />
      </div>

      <div className="content--container">
        <SearchBar />
        <div className="reception">
          <h2>Services</h2>
        </div>
        <div className="reception--content1">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search Services"
              value={searchQuery}
              onChange={handleSearchChange}
              aria-label="Search services"
            />
          </div>
          <div className="patient-table1">
            <table>
              <thead className="thead--th">
                <tr>
                  <th>Name</th>
                  <th>Created At</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service, index) => (
                  <tr key={index}>
                    <td>{service.name}</td>
                    <td>{service.date}</td>
                    <td>{service.price}</td>
                    <td className={service.status === "Enabled" ? "color" : "color2"}>
                      {service.status}
                    </td>
                    <td>
                      <button onClick={() => toggleDropdown(index)} aria-label="More actions">
                        ...
                      </button>
                      {dropdownOpen === index && (
                        <div className="dropdown-menu5" ref={dropdownRef}>
                          <button
                            onClick={() => handleEditService(service)}
                            aria-label="Edit service"
                          >
                            <FontAwesomeIcon icon={faEdit} style={{ marginRight: "5px", color: "#4c956c" }} />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteService(service.name)}
                            aria-label="Delete service"
                          >
                            <FontAwesomeIcon icon={faTrash} style={{ marginRight: "5px", color: "#4c956c" }} />
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-button-wrapper4">
              <button className="wrapped1-btn" onClick={openPopup}>
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {selectedPatient && (
        <div className="popup-up">
          <div className="popup-container">
            <button className="close-button" onClick={closePopup} aria-label="Close popup">
              x
            </button>
            <h4>New Service</h4>
            <form>
              <label>Service Name</label>
              <input type="text" required />
              <label>Price (Tsh)</label>
              <input type="number" required />
              <label>Description</label>
              <textarea placeholder="Write description here..." required />
              <div className="toggle-container" onClick={toggleButton}>
                <div
                  className={`toggle-switch ${
                    isEnabled ? "enabled" : "disabled"
                  }`}
                >
                  <span>{isEnabled ? "Enabled" : "Disabled"}</span>
                </div>
              </div>
              <div>
                <button type="button" onClick={closePopup}>
                  Cancel
                </button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="popup-up">
          <div className="popup-container">
            <button className="close-button" onClick={closeEditModal} aria-label="Close edit modal">
              x
            </button>
            <h4>Edit Service</h4>
            <form>
              <label>Service Name</label>
              <input
                type="text"
                defaultValue={selectedService?.name}
                placeholder="Service Name"
                required
              />
              <label>Price (Tsh)</label>
              <input
                type="number"
                defaultValue={selectedService?.price}
                placeholder="Price"
                required
              />
              <label>Description</label>
              <textarea placeholder="Write description here..." required />
              <div className="toggle-container" onClick={toggleButton}>
                <div
                  className={`toggle-switch ${
                    isEnabled ? "enabled" : "disabled"
                  }`}
                >
                  <span>{isEnabled ? "Enabled" : "Disabled"}</span>
                </div>
              </div>
              <div>
                <button type="button" onClick={closeEditModal}>
                  Cancel
                </button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Services;
