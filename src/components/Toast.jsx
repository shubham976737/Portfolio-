import './Toast.css';

export function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast__dot" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
