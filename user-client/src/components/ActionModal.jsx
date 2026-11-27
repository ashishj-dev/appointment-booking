const ActionModal = ({
  isOpen,
  title,
  message,
  variant = "info", // "info" | "success" | "error"
  onClose,
}) => {
  if (!isOpen) return null;

  const badgeStyle =
    variant === "error"
      ? "bg-red-100 text-red-700"
      : variant === "success"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-slate-100 text-slate-700";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-lg space-y-4">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${badgeStyle}`}
        >
          {variant === "error" ? "Error" : "Confirmed"}
        </span>

        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600">{message}</p>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 cursor-pointer"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionModal;