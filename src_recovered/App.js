import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState([]);
  const [status, setStatus] = useState("IDLE");
  const [history, setHistory] = useState([]);

  /* ---------- ADD CONTACT ---------- */
  const addContact = () => {
    if (name.trim() === "" || phone.trim() === "") {
      alert("Please enter both name and phone number");
      return;
    }

    const newContact = {
      id: Date.now(),
      name,
      phone,
    };

    setContacts([...contacts, newContact]);
    setName("");
    setPhone("");
  };

  /* ---------- DELETE CONTACT ---------- */
  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  /* ---------- SEND SOS ---------- */
  const sendSOS = () => {
    setStatus("ALERT SENT");

    const time = new Date().toLocaleString();
    setHistory([
      ...history,
      `${time} – Emergency alert sent`,
    ]);
  };

  return (
    <div className="app">
      <h1>🚨 Personal Safety Alert System</h1>

      {/* ---------- TRUSTED CONTACTS ---------- */}
      <div className="card">
        <h3 className="trusted-title">Trusted Contacts</h3>

        <input
          type="text"
          placeholder="Enter Contact Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button className="btn-primary" onClick={addContact}>
          + Add Contact
        </button>

        {contacts.length > 0 && (
          <ul className="list">
            {contacts.map((c) => (
              <li key={c.id}>
                📱 {c.name} – {c.phone}{" "}
                <button
                  onClick={() => deleteContact(c.id)}
                  style={{
                    marginLeft: "10px",
                    background: "transparent",
                    border: "none",
                    color: "#dc2626",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  ✖
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ---------- EMERGENCY ACTION ---------- */}
      <div className="card emergency">
        <h3 className="emergency-title">Emergency Action</h3>

        <button className="btn-danger" onClick={sendSOS}>
          🚨 SEND SOS ALERT
        </button>

        <div className="status">Alert Status: {status}</div>
      </div>

      {/* ---------- ALERT HISTORY ---------- */}
      <div className="card">
        <h3 className="history-title">Alert History</h3>

        {history.length === 0 ? (
          <p>No alerts sent yet</p>
        ) : (
          <ul className="list">
            {history.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}
      </div>

      {/* ---------- NEARBY HELP ---------- */}
      <div className="card">
        <h3 className="help-title">Nearby Help</h3>

       <div className="nearby-help">
  

  <ul>
    <li>
      🚓 Police –
      <a href="tel:100" className="call-link"> 📞 100</a>
    </li>

    <li>
      🚑 Ambulance –
      <a href="tel:108" className="call-link"> 📞 108</a>
    </li>

    <li>
      🔥 Fire –
      <a href="tel:101" className="call-link"> 📞 101</a>
    </li>
  </ul>
</div>
      </div>
    </div>
  );
}

export default App; 