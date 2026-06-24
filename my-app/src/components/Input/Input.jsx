import './Input.css';

/**
 * Reusable controlled input component.
 * Handles label association, error display, and ARIA accessibility attributes.
 */
function Input({ label, id, type = 'text', value, onChange, error, placeholder, autoComplete }) {
  return (
    <div className="input-group">
      <label htmlFor={id} className="input-label">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`input-field${error ? ' input-field--error' : ''}`}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? 'true' : 'false'}
      />
      {error && (
        <span id={`${id}-error`} className="input-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default Input;
