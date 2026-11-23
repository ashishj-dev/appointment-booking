import React from 'react'

const SelectionSummary = ({ selectedService }) => {
  return (
    <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <h2 className="text-lg font-semibold text-slate-900">Selection Summary</h2>
      { selectedService? (
        <p className="mt-1 text-slate-700">
          Selected: <span className="font-semibold">{selectedService.name}</span> (
          {selectedService.durationMin} mins, ₹{selectedService.price})
        </p>
      ) : (
        <p className="mt-1 text-slate-500">No service selected yet.</p>
      )}
    </section>
  )
}

export default SelectionSummary
