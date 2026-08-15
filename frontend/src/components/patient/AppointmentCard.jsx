import { useState } from "react";
import "../../styles/patient/AppointmentCard.css";

export default function AppointmentCard() {
  const [appointments, setAppointments] = useState([
    { title: "Doctor Visit", date: "2026-04-15", done: false }
  ]);

  const [newAppt, setNewAppt] = useState("");

  const addAppointment = () => {
    if (!newAppt) return;

    setAppointments([
      ...appointments,
      {
        title: newAppt,
        date: new Date().toISOString().slice(0, 10),
        done: false
      }
    ]);

    setNewAppt("");
  };

  const toggleDone = (index) => {
    const updated = [...appointments];
    updated[index].done = !updated[index].done;
    setAppointments(updated);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="patient-appointment-card">

      <h3>📅 Appointment Reminder</h3>

      {/* ➕ ADD */}
      <div className="patient-appointment-add">
        <input
          value={newAppt}
          onChange={(e) => setNewAppt(e.target.value)}
          placeholder="Add appointment..."
          className="patient-appointment-input"
        />

        <button
          onClick={addAppointment}
          className="patient-appointment-add-button"
        >
          Add
        </button>
      </div>

      {/* 📋 LIST */}
      {appointments.map((appt, i) => (
        <div
          key={i}
          className={`patient-appointment-item ${
            appt.done ? "patient-appointment-item-done" : ""
          } ${
            appt.date === today ? "patient-appointment-item-today" : ""
          }`}
        >
          <span>
            {appt.title} ({appt.date})
          </span>

          <button
            onClick={() => toggleDone(i)}
            className="patient-appointment-done-button"
          >
            {appt.done ? "Undo" : "Done"}
          </button>
        </div>
      ))}

    </div>
  );
}