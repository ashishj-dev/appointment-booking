import React from 'react'

const ClientDetailsForm = ({ clientName, clientPhone, onClientChange }) => {
    return (
        <div>
            <div className="space-y-4">
                <div>
                    <label
                        htmlFor="client-name"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Full Name
                    </label>
                    <input
                        id="client-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={clientName}
                        onChange={(e) => onClientChange("name", e.target.value)}
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="client-phone"
                        className="block text-sm font-medium text-slate-700"
                    >
                        Phone Number
                    </label>
                    <input
                        id="client-phone"
                        type="tel"
                        placeholder="e.g., 9876543210"
                        value={clientPhone}
                        onChange={(e) => onClientChange("phone", e.target.value)}
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none"
                    />
                </div>
            </div>
        </div>
    )
}

export default ClientDetailsForm
