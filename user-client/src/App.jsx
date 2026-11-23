import { useState } from "react";
import ServiceSelect from "./components/ServiceSelect";
import SelectionSummary from "./components/SelectionSummary";

const SAMPLE_SERVICES = [
  { id: 1, name: "Haircut & Styling", durationMin: 45, price: 600 },
  { id: 2, name: "Skin Consultation", durationMin: 30, price: 800 },
  { id: 3, name: "Facial Glow Therapy", durationMin: 60, price: 1500 },
];

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const selectedService = SAMPLE_SERVICES.find(
    (service) => service.id === selectedServiceId
  );

  return (
    <>
      <nav className=" bg-blue-400 text-4xl text-white text-center p-4">Salon Booking</nav>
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
              Select a service to see duration and pricing.
            </p>
          </header>

          <main className="mt-6 space-y-6">
            <ServiceSelect
              services={SAMPLE_SERVICES}
              selectedServiceId={selectedServiceId}
              onSelectService={setSelectedServiceId}
            />

            <SelectionSummary selectedService={selectedService} />
          </main>
        </div>
      </div>
    </>
  );
}