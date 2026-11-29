const ConfirmCancelModal = ({ appointment, onConfirmYes, onCancelNo }) => {
  if (!appointment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-lg space-y-4">
        <h3 className="text-lg font-bold text-slate-900">
          Cancel Appointment?
        </h3>
        <p className="text-sm text-slate-600">
          Cancel <span className="font-medium text-slate-900">{appointment.serviceName}</span> on{" "}
          <span className="font-medium text-slate-900">{appointment.date}</span> at{" "}
          <span className="font-medium text-slate-900">{appointment.slot}</span>?
        </p>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onCancelNo}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            No
          </button>
          <button
            type="button"
            onClick={() => onConfirmYes(appointment.id)}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 cursor-pointer"
          >
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmCancelModal;  