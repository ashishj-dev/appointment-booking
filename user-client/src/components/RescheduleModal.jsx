import React from 'react'
import { useState } from 'react'
import { getTodayDateString } from '../utils/date.js'

const RescheduleModal = ({ appointment, availableSlots, onClose, onConfirm }) => {

    const [nextDate, setNextDate] = useState(appointment.date)
    const [nextSlot, setNextSlot] = useState(appointment.slot)

    const todayStr = getTodayDateString();

    function handleConfirm(event) {
        event.preventDefault();

        if (!nextDate || !nextSlot || nextDate < todayStr) return;
        onConfirm(appointment.id, nextDate, nextSlot);
    }


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg space-y-4">
                <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            ID: {appointment.id}
                        </p>
                        <h2 className="text-xl font-bold text-slate-900">
                            Reschedule {appointment.serviceName}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleConfirm} className="space-y-4">
                    <div>
                        <label
                            htmlFor="reschedule-date"
                            className="block text-sm font-medium text-slate-700 mb-1"
                        >
                            Select Date
                        </label>
                        <input
                            id="reschedule-date"
                            type="date"
                            min={todayStr}
                            value={nextDate}
                            onChange={(e) => setNextDate(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                        />
                    </div>

                    {nextDate && (
                        <div>
                            <p className="text-sm font-medium text-slate-700 mb-2">
                                Available Time Slots ({nextDate})
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                {availableSlots.map((slot) => {
                                    const isSelected = nextSlot === slot;
                                    return (
                                        <button
                                            key={slot}
                                            type="button"
                                            onClick={() => setNextSlot(slot)}
                                            className={`rounded-lg border px-3 py-2 text-sm font-medium transition cursor-pointer ${isSelected
                                                    ? "border-slate-900 bg-slate-900 text-white"
                                                    : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                                                }`}
                                        >
                                            {slot}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={!nextDate || !nextSlot}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                        >
                            Confirm Reschedule
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RescheduleModal
