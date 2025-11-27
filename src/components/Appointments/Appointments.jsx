import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import Navbar from "../Navbar/Navbar";
import SearchBar from "../SearchBar/SearchBar";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import "./Appointments.css"; // Import the stylesheet

function Appointments() {
  const CLIENT_ID = "465205691508-tr86i4mj167iek07q75vdbrg7g44eig6.apps.googleusercontent.com";
  const API_KEY = "AIzaSyA1n_9TP6_5lb_rgSXboGmNcQXjSCDEU3k";
  const SCOPES = "https://www.googleapis.com/auth/calendar.events";

  const [events, setEvents] = useState([]);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalEvent, setModalEvent] = useState({
    title: "",
    start: "",
    end: "",
  });
  const [modalPosition, setModalPosition] = useState({
    top: 0,
    left: 0,
  });
  const [errorMessage, setErrorMessage] = useState(""); // Error message state

  useEffect(() => {
    const loadGapiScript = () => {
      const script = document.createElement("script");
      script.src = "https://apis.google.com/js/api.js";
      script.onload = () => gapi.load("client:auth2", () => console.log("GAPI Loaded"));
      document.body.appendChild(script);
    };
    loadGapiScript();
  }, []);

  const handleAuthClick = () => {
    gapi.load("client:auth2", async () => {
      try {
        await gapi.client.init({
          apiKey: API_KEY,
          clientId: CLIENT_ID,
          discoveryDocs: [
            "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest",
          ],
          scope: SCOPES,
        });

        const authInstance = gapi.auth2.getAuthInstance();

        if (authInstance.isSignedIn.get()) {
          setIsSignedIn(true);
          loadEvents();
        } else {
          await authInstance.signIn();
          setIsSignedIn(true);
          loadEvents();
        }
      } catch (error) {
        console.error("Error during authentication:", error);
      }
    });
  };

  const loadEvents = async () => {
    try {
      const response = await gapi.client.calendar.events.list({
        calendarId: "primary",
        timeMin: new Date().toISOString(),
        showDeleted: false,
        singleEvents: true,
        maxResults: 10,
        orderBy: "startTime",
      });
      setEvents(response.result.items || []);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const handleDateClick = (info) => {
    const rect = info.dayEl.getBoundingClientRect();
    setModalPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
    });

    setModalEvent({ title: "", start: info.dateStr, end: info.dateStr });
    setShowModal(true);
  };

  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setModalEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateEvent = async () => {
    const event = {
      summary: modalEvent.title,
      start: { dateTime: modalEvent.start },
      end: { dateTime: modalEvent.end },
    };

    try {
      await gapi.client.calendar.events.insert({
        calendarId: "primary",
        resource: event,
      });
      setShowModal(false);
      loadEvents(); // Refresh events
      setErrorMessage(""); // Clear error message
    } catch (error) {
      console.error("Error creating event:", error);
      setErrorMessage("Failed to create event. Please try again.");
    }
  };

  return (
    <div className="body--container">
      <div className="navbar--container">
        <Navbar />
      </div>
      <div className="content--container">
        <SearchBar />
        <h2>Google Calendar Integration</h2>
        {!isSignedIn ? (
          <button onClick={handleAuthClick}>Authorize Google Calendar</button>
        ) : (
          <button onClick={handleSignoutClick}>Sign Out</button>
        )}
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events.map((event) => ({
            title: event.summary,
            start: event.start.dateTime || event.start.date,
            end: event.end.dateTime || event.end.date,
          }))}
          dateClick={handleDateClick}
        />
      </div>

      {/* Modal for Event Creation */}
      {showModal && (
        <div
          className="modal-overlay"
          style={{
            top: modalPosition.top + "px", 
            left: modalPosition.left + "px",
          }}
        >
          <div className="modal-header">
            <button
              className="close"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h3>Create New Event</h3>
          </div>
          {errorMessage && (
            <div className="error-message">{errorMessage}</div> // Display error
          )}
          <div className="modal-body">
            <Form>
              <Form.Group>
                <Form.Label>Event Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={modalEvent.title}
                  onChange={handleModalChange}
                  placeholder="Enter event title"
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="start"
                  value={modalEvent.start}
                  onChange={handleModalChange}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>End Date</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="end"
                  value={modalEvent.end}
                  onChange={handleModalChange}
                />
              </Form.Group>
            </Form>
          </div>
          <div className="modal-footer">
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateEvent}>
              Create Event
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Appointments;