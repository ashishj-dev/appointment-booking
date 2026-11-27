import React from 'react'
import { getTodayDateString } from '../utils/date.js';

const DateTimePicker = ({ selectedDate, selectedSlot, availableSlots, onDateChange, onSlotChange }) => {

    const todayStr = getTodayDateString();

    return (
        <div className="space-y-4">
            <div>
                <label
                    htmlFor="appointment-date"
                    className="block text-sm font-medium text-slate-700"
                >
                    Preferred Date
                </label>
                <input
                    id="appointment-date"
                    type="date"
                    min={todayStr}
                    value={selectedDate}
                    onChange={(e) => onDateChange(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none"
                />
            </div>

            <div>
                <span className="block text-sm font-medium text-slate-700">
                    Available Time Slots
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {availableSlots.map((slot) => {
                        const isSelected = slot === selectedSlot;

                        return (
                            <button
                                key={slot}
                                type="button"
                                onClick={() => onSlotChange(slot)}
                                className={`rounded-lg px-3 py-2 text-sm font-medium transition cursor-pointer ${isSelected
                                        ? "border-2 border-slate-900 bg-slate-900 text-white"
                                        : "border border-slate-300 bg-white text-slate-800 hover:border-slate-400"
                                    }`}
                            >
                                {slot}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default DateTimePicker
