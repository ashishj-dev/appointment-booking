import React, { useState } from "react";
import AppointmentCard from "../components/AppointmentCard";
import RescheduleModal from "../components/RescheduleModal";
import { getTodayDateString } from "../utils/date.js";
import ActionModal from "../components/ActionModal.jsx";
import ConfirmCancelModal from "../components/ConfirmCancelModal.jsx";

const MyAppointmentsPage = ({
  appointments,
  availableSlots,
  onCancelAppointment,
  onRescheduleAppointment,
}) => {
  const [lookupPhone, setLookupPhone] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const [reschedulingAppointment, setReschedulingAppointment] = useState(null);
  const [pendingCancelAppointment, setPendingCancelAppointment] = useState(null);
  const [feedbackModal, setFeedbackModal] = useState(null);

  const todayStr = getTodayDateString();

  function handleLookupSubmit(event) {
    event.preventDefault();
    const cleaned = lookupPhone.trim();

    if (!cleaned) {
      setSubmittedPhone("");
      setHasSearched(false);
      setFeedbackModal({
        variant: "error",
        title: "Phone Number Required",
        message: "Please enter the phone number used while booking.",
      });
      return;
    }

    setSubmittedPhone(cleaned);
    setHasSearched(true);
  }

  const visibleAppointments = submittedPhone
    ? appointments.filter(
        (apt) =>
          (apt.phone ?? "").toString().trim() === submittedPhone &&
          apt.status !== "Completed" &&
          apt.status !== "Cancelled" &&
          apt.date >= todayStr
      )
    : [];

  function handleConfirmReschedule(appointmentId, nextDate, nextSlot) {
    onRescheduleAppointment(appointmentId, nextDate, nextSlot);
    setReschedulingAppointment(null);
    setFeedbackModal({
      variant: "success",
      title: "Reschedule Confirmed",
      message: `Appointment updated to ${nextDate} at ${nextSlot}.`,
    });
  }

  function handleConfirmCancelYes(appointmentId) {
    onCancelAppointment(appointmentId);
    setPendingCancelAppointment(null);
    setFeedbackModal({
      variant: "success",
      title: "Appointment Cancelled",
      message: "Your appointment has been cancelled.",
    });
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">My Appointments</h1>

          <form onSubmit={handleLookupSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="lookup-phone"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Enter Phone Number
              </label>
              <input
                id="lookup-phone"
                type="tel"
                value={lookupPhone}
                onChange={(e) => setLookupPhone(e.target.value)}
                placeholder="Enter phone number used while booking"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition cursor-pointer"
            >
              Find Appointments
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {!hasSearched ? (
            <p className="text-center text-sm text-slate-600">
              Enter your phone number and click Find Appointments to view upcoming appointments.
            </p>
          ) : visibleAppointments.length === 0 ? (
            <p className="text-center text-sm text-slate-600">
              No upcoming appointments found for {submittedPhone}.
            </p>
          ) : (
            visibleAppointments.map((apt) => (
              <AppointmentCard
                key={apt.id}
                appointment={apt}
                availableSlots={availableSlots}
                onCancel={(selectedApt) => setPendingCancelAppointment(selectedApt)}
                onReschedule={(selectedApt) =>
                  setReschedulingAppointment(selectedApt)
                }
              />
            ))
          )}
        </div>
      </div>

      {reschedulingAppointment && (
        <RescheduleModal
          key={reschedulingAppointment.id}
          appointment={reschedulingAppointment}
          availableSlots={availableSlots}
          onClose={() => setReschedulingAppointment(null)}
          onConfirm={handleConfirmReschedule}
        />
      )}

      <ConfirmCancelModal
        appointment={pendingCancelAppointment}
        onConfirmYes={handleConfirmCancelYes}
        onCancelNo={() => setPendingCancelAppointment(null)}
      />

      <ActionModal
        isOpen={Boolean(feedbackModal)}
        title={feedbackModal?.title ?? ""}
        message={feedbackModal?.message ?? ""}
        variant={feedbackModal?.variant ?? "info"}
        onClose={() => setFeedbackModal(null)}
      />
    </div>
  );
};

export default MyAppointmentsPage;