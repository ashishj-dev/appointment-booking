import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";
import HomePage from "./pages/HomePage";


const SAMPLE_SERVICES = [
  { id: 1, name: "Haircut & Styling", durationMin: 45, price: 600 },
  { id: 2, name: "Skin Consultation", durationMin: 30, price: 800 },
  { id: 3, name: "Facial Glow Therapy", durationMin: 60, price: 1500 },
];

const SAMPLE_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
];

export default function App() {

  const [appointments, setAppointments] = useState([])

  function handleAddAppointment(newAppointment) {
    setAppointments((prev) => [newAppointment, ...prev])
  }

  function handleCancelAppointment(appointmentId) {
    setAppointments((prev) =>
      prev.map((apt) => apt.id === appointmentId ? { ...apt, status: "Cancelled" } : apt)
    )
  }

  function handleRescheduleAppointment(appointmentId, nextDate, nextSlot) {
    setAppointments((prev) =>
      prev.map((apt) => apt.id === appointmentId ? { ...apt, date: nextDate, slot: nextSlot, status: "Rescheduled" } : apt)
    )
  }

  return (
    <>
      <nav className="bg-blue-400  text-center p-4">
        <h1 className="text-4xl text-white">Salon Booking</h1>

        <div className="nav-btns flex gap-2 flex-row">
          <Link
            className="rounded-lg bg-slate-800 px-3.5 py-2 text-sm font-medium text-white hover:bg-slate-700 transition"
            to="/"
          >Home</Link>
          <Link className="book bg-gray-100 text-black rounded-2xl p-2 hover:bg-blue-500  hover:text-white" to="/booking">Book Appointment</Link>
          <Link className="appointments bg-gray-100 text-black rounded-2xl p-2 hover:bg-blue-500  hover:text-white" to="/my-appointments">My Appointments</Link>
        </div>

      </nav>

      <Routes>

        <Route path="/" element={<HomePage services={SAMPLE_SERVICES} />} />

        <Route path="/booking" element={<BookAppointmentPage
          services={SAMPLE_SERVICES}
          availableSlots={SAMPLE_SLOTS}
          onAddAppointment={handleAddAppointment} />} />

        <Route path="/my-appointments" element={<MyAppointmentsPage
          appointments={appointments}
          availableSlots={SAMPLE_SLOTS}
          onCancelAppointment={handleCancelAppointment}
          onRescheduleAppointment={handleRescheduleAppointment} />} />

      </Routes>

    </>
  );
}