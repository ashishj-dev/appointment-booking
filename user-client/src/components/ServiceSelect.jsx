import React from 'react'

const ServiceSelect = ({ services, selectedServiceId, onSelectService }) => {


    function handleChange(event) {
        const rawValue = event.target.value;
        onSelectService(rawValue ? Number(rawValue) : null);
    }


    return (
        <div>
            <label
                htmlFor="service-select"
                className="block text-sm font-medium text-slate-700"
            >
                Service
            </label>

            <select id="service-select"
                value={selectedServiceId ?? ""}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm focus:border-slate-900 focus:outline-none"
            >

                <option value="">-- Choose a Service --</option>

                {services.map((service) => (
                    <option key={service.id} value={service.id}>
                        {service.name} ({service.durationMin} mins . ${service.price})
                    </option>
                ))}
            </select>
        </div>
    )
}

export default ServiceSelect
