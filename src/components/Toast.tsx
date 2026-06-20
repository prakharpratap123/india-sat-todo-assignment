import { useEffect } from 'react';

export const Toast = ({
  message,
  type = 'success',
  onClose,
  duration = 3000,
}: any) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className={`toast toast-${type}`} role="alert" data-testid="toast">
      <span className="toast-icon">
        {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
      </span>
      <span className="toast-message">{message}</span>
      <button className="toast-close-btn" onClick={onClose} aria-label="Close toast">
        ✕
      </button>
    </div>
  );
};
