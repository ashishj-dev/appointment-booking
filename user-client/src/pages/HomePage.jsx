import React from "react";
import { Link } from "react-router-dom";

const HomePage = ({ services }) => {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Hero / About Section */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Welcome to Our Salon
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Modern Hair, Skin &amp; Glow Care
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Personalized hair styling, clinical skin consultations, and relaxing
            facial treatments delivered by certified specialists. Choose your
            preferred service and book an appointment online in seconds.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/booking"
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
            >
              Book an Appointment
            </Link>
            <Link
              to="/my-appointments"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
            >
              Manage Existing Booking
            </Link>
          </div>
        </section>

        {/* Services Overview */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Our Services</h2>
            <p className="text-sm text-slate-600">
              Transparent pricing and session durations for every treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-slate-900">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-500">
                    Duration: {service.durationMin} mins
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-base font-bold text-slate-900">
                    ₹{service.price}
                  </span>
                  <Link
                    to="/booking"
                    className="text-xs font-semibold text-slate-700 hover:text-slate-900 underline"
                  >
                    Book now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Salon Info / Hours */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="font-semibold text-slate-900">Opening Hours</p>
            <p className="mt-1 text-slate-600">Mon – Sun: 10:00 AM – 06:00 PM</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Easy Rescheduling</p>
            <p className="mt-1 text-slate-600">
              Update or cancel anytime using your phone number.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Walk-in &amp; Pre-booked</p>
            <p className="mt-1 text-slate-600">
              Reserve your slot ahead to skip waiting times.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;