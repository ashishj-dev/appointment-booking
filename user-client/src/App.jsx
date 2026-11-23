import { useState } from "react";
import ServiceSelect from "./components/ServiceSelect";
import DateTimePicker from "./components/DateTimePicker";
import ClientDetailsForm from "./components/ClientDetailsForm";
import SelectionSummary from "./components/SelectionSummary";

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
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [clientDetails, setClientDetails] = useState({
    name: "",
    phone: "",
  });
  const [confirmationMessage, setConfirmationMessage] = useState("");

  const selectedService = SAMPLE_SERVICES.find(
    (service) => service.id === selectedServiceId
  );

  function handleClientChange(field, value) {
    setClientDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !selectedService ||
      !selectedDate ||
      !selectedSlot ||
      !clientDetails.name.trim() ||
      !clientDetails.phone.trim()
    ) {
      setConfirmationMessage(
        "Please select a service, date, time slot, and enter your name and phone number."
      );
      return;
    }

    setConfirmationMessage(
      `Booking preview ready for ${clientDetails.name.trim()} (${clientDetails.phone.trim()}) — ${selectedService.name} on ${selectedDate} at ${selectedSlot}.`
    );
  }

  return (
    <>
      <nav className="bg-blue-400 text-4xl text-white text-center p-4">
        Salon Booking
      </nav>
      <div className="min-h-screen bg-slate-100 py-10 px-4 font-sans">
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <header className="border-b border-slate-200 pb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Salon Appointment Booking
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              Book an Appointment
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Select a service, date, and time slot, then enter your details.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            <ServiceSelect
              services={SAMPLE_SERVICES}
              selectedServiceId={selectedServiceId}
              onSelectService={setSelectedServiceId}
            />

            <DateTimePicker
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              availableSlots={SAMPLE_SLOTS}
              onDateChange={setSelectedDate}
              onSlotChange={setSelectedSlot}
            />

            <ClientDetailsForm
              clientName={clientDetails.name}
              clientPhone={clientDetails.phone}
              onClientChange={handleClientChange}
            />

            <SelectionSummary
              selectedService={selectedService}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              clientName={clientDetails.name}
              clientPhone={clientDetails.phone}
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 cursor-pointer"
            >
              Confirm Appointment
            </button>

            {confirmationMessage && (
              <p className="rounded-lg border border-slate-200 bg-slate-100 p-3 text-sm text-slate-800">
                {confirmationMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}