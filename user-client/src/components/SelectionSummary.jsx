import React from 'react'

const SelectionSummary = ({ selectedService, selectedDate, selectedSlot, clientName, clientPhone }) => {
  return (
    <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <h2 className="text-lg font-semibold text-slate-900">Selection Summary</h2>

      <div className="mt-2 space-y-1 text-sm text-slate-700">
        <p>
          <span className="font-medium text-slate-900">Service:</span>{" "}
          {selectedService
            ? `${selectedService.name} (${selectedService.durationMin} mins · ₹${selectedService.price})`
            : "Not selected yet"}
        </p>
        <p>
          <span className="font-medium text-slate-900">Date:</span>{" "}
          {selectedDate || "Not selected yet"}
        </p>
        <p>
          <span className="font-medium text-slate-900">Time Slot:</span>{" "}
          {selectedSlot || "Not selected yet"}
        </p>
        <p>
          <span className="font-medium text-slate-900">Name:</span>{" "}
          {clientName.trim() || "Not entered yet"}
        </p>
        <p>
          <span className="font-medium text-slate-900">Phone:</span>{" "}
          {clientPhone.trim() || "Not entered yet"}
        </p>
      </div>
    </section>
  )
}

export default SelectionSummary
