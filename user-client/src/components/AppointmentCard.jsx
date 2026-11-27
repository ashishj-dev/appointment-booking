import React from "react";

const AppointmentCard = ({ appointment, onCancel, onReschedule }) => {
  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl border border-slate-200 bg-white p-4 sm:p-5 text-slate-900 shadow-sm flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 text-xs sm:text-sm text-slate-500">
        <span>Appointment ID: {appointment.id}</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
          {appointment.status}
        </span>
      </div>

      <div className="text-base sm:text-lg font-semibold text-slate-900">
        {appointment.serviceName}
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-4 text-sm text-slate-600">
        <p>Date: {appointment.date}</p>
        <p>Slot: {appointment.slot}</p>
      </div>

      {appointment.status !== "Cancelled" && (
        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <button
            type="button"
            onClick={() => onReschedule(appointment)}
            className="w-full sm:w-auto rounded-lg bg-amber-200 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-amber-300 transition cursor-pointer"
          >
            Reschedule
          </button>

          <button
            type="button"
            onClick={() => onCancel(appointment)}
            className="w-full sm:w-auto rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition cursor-pointer"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default AppointmentCard;