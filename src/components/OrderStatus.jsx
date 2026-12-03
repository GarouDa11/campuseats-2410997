const STEPS = ["Received", "Preparing", "Ready", "Collected"];

function OrderStatus({ status, onChange }) {
  const index = STEPS.indexOf(status);
  return (
    <ol className="status-steps" aria-label={`Status: ${status}`}>
      {STEPS.map((step, i) => (
        <li key={step}>
          <button
            type="button"
            className={`step${i <= index ? " done" : ""}`}
            disabled={!onChange || i <= index}
            onClick={() => onChange(step)}
          >
            {step}
          </button>
        </li>
      ))}
    </ol>
  );
}
export default OrderStatus;
