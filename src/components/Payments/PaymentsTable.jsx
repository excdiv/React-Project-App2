import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faTrash, faFileExport, faEdit } from "@fortawesome/free-solid-svg-icons";
import Calendar from "react-calendar";
import { useNavigate } from "react-router-dom";
import "react-calendar/dist/Calendar.css"; // Default Calendar styles
import "./PaymentsTable.css";

const initialPayments = [
  { id: 1, patient: "Hugo Lloris", date: "2024-12-01", status: "Pending", amount: "$200", method: "Cash" },
  { id: 2, patient: "Mauris Auctor", date: "2024-11-30", status: "Paid", amount: "$150", method: "NCHF Insurance" },
  { id: 3, patient: "Micheal Owen", date: "2024-11-28", status: "Cancelled", amount: "$300", method: "Britarn Insurance" },
  { id: 4, patient: "Sarah Connor", date: "2024-11-25", status: "Pending", amount: "$100", method: "Cash" },
  { id: 5, patient: "Amina Smith", date: "2022-08-09", status: "Paid", amount: "$5900", method: "Cash" },
  { id: 6, patient: "Minhall Khan", date: "2023-08-22", status: "Cancelled", amount: "$500", method: "NCHF Insurance" },
  { id: 7, patient: "Alex Morgan", date: "2022-06-15", status: "Paid", amount: "$1000", method: "Cash" },
  { id: 8, patient: "John Doe", date: "2023-08-27", status: "Pending", amount: "$390", method: "Britarn Insurance" },
];

function PaymentsTable() {
  const [payments, setPayments] = useState(initialPayments);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [showExportText, setShowExportText] = useState(false);

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.patient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || payment.status === statusFilter;
    const matchesMethod = methodFilter === "All" || payment.method === methodFilter;
    const matchesDate = !selectedDate || new Date(payment.date).toDateString() === selectedDate.toDateString();
    return matchesSearch && matchesStatus && matchesMethod && matchesDate;
  });

  const handleSearch = (e) => setSearchTerm(e.target.value);
  const handleStatusFilter = (e) => setStatusFilter(e.target.value);
  const handleMethodFilter = (e) => setMethodFilter(e.target.value);
  const toggleCalendar = () => setShowCalendar((prev) => !prev);
  const handleDateChange = (date) => {
    setSelectedDate(date);
    setShowCalendar(false); // Close calendar after selecting a date
  };

  const toggleDropdown = (id) => {
    setDropdownOpen(dropdownOpen === id ? null : id);
  };

  const navigate = useNavigate();
  const goToPaymentPreview = () => {
    navigate("/payment-preview");
  };

  const toggleExportText = () => setShowExportText((prev) => !prev);

  return (
    <div className="payments-table-container">
      {/* Filters */}
      <div className="filters-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search Patients"
          value={searchTerm}
          onChange={handleSearch}
        />
        <select value={statusFilter} onChange={handleStatusFilter} className="status-select">
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <select value={methodFilter} onChange={handleMethodFilter} className="method-select">
          <option value="All">All Methods</option>
          <option value="Cash">Cash</option>
          <option value="NCHF Insurance">NCHF Insurance</option>
          <option value="Britarn Insurance">Britarn Insurance</option>
        </select>

        {/* Calendar Dropdown */}
        <div className="calendar-dropdown">
          <button className="calendar-toggle" onClick={toggleCalendar}>
            {selectedDate ? selectedDate.toDateString() : "Select Date"}
          </button>
          {showCalendar && (
            <div className="calendar-container">
              <Calendar onChange={handleDateChange} value={selectedDate} />
            </div>
          )}
        </div>
      </div>

      {/* Payments Table */}
      <table className="payments-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayments.length > 0 ? (
            filteredPayments.map(payment => (
              <tr key={payment.id}>
                <td>{payment.id}</td>
                <td>{payment.patient}</td>
                <td>{new Date(payment.date).toLocaleDateString()}</td>
                <td className={`status-${payment.status.toLowerCase()}`}>{payment.status}</td>
                <td>{payment.amount}</td>
                <td>{payment.method}</td>
                <td style={{ position: "relative" }}>
                  <button
                    className="action-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDropdown(payment.id);
                    }}
                  >
                    ...
                  </button>
                  {dropdownOpen === payment.id && (
                    <div className="dropdown-menu1">
                      <button className="dropdown-item">
                        <FontAwesomeIcon
                          icon={faEdit}
                          size="1x"
                          style={{ cursor: "pointer", color: "#4c956c", marginRight: "10px" }}
                        />
                        Edit
                      </button>
                      <button className="dropdown-item" onClick={goToPaymentPreview}>
                        <FontAwesomeIcon
                          icon={faEye}
                          size="1x"
                          style={{ marginRight: "10px", cursor: "pointer", color: "#4c956c" }}
                        />
                        View
                      </button>
                      <button className="dropdown-item">
                        <FontAwesomeIcon
                          icon={faTrash}
                          size="1x"
                          style={{ cursor: "pointer", color: "#4c956c", marginRight: "10px" }}
                        />
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No payments found</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="export-container">
        <button
          className={`export-btn ${showExportText ? "expanded" : "rounded"}`}
          onClick={toggleExportText}
        >
          <FontAwesomeIcon icon={faFileExport} size="sm" />
          {showExportText && <span className="export-text">Export</span>}
        </button>
      </div>
    </div>
  );
}

export default PaymentsTable;
