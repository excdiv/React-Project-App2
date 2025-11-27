import React, { useState } from "react";
import { gapi } from "gapi-script";

const GoogleCalendar = () => {
  const CLIENT_ID = "465205691508-tr86i4mj167iek07q75vdbrg7g44eig6.apps.googleusercontent.com"; // Replace with your Client ID
  const API_KEY = "AIzaSyA1n_9TP6_5lb_rgSXboGmNcQXjSCDEU3k"; // Replace with your API Key
  const SCOPES = "https://www.googleapis.com/auth/calendar.events";

  const [events, setEvents] = useState([]);
  const [isSignedIn, setIsSignedIn] = useState(false);

  const handleAuthClick = () => {
    gapi.load("client:auth2", async () => {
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
        authInstance.signIn().then(() => {
          setIsSignedIn(true);
          loadEvents();
        });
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
      const events = response.result.items;
      setEvents(events);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const handleSignoutClick = () => {
    const authInstance = gapi.auth2.getAuthInstance();
    authInstance.signOut();
    setIsSignedIn(false);
    setEvents([]);
  };

  return (
    <div>
      <h2>Google Calendar Integration</h2>
      {!isSignedIn ? (
        <button onClick={handleAuthClick}>Authorize Google Calendar</button>
      ) : (
        <button onClick={handleSignoutClick}>Sign Out</button>
      )}
      <ul>
        {events.length > 0 ? (
          events.map((event, index) => (
            <li key={index}>
              <strong>{event.summary}</strong> - {event.start.dateTime || event.start.date}
            </li>
          ))
        ) : (
          <p>No events found.</p>
        )}
      </ul>
    </div>
  );
};

export default GoogleCalendar;
