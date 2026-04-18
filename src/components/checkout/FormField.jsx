import './FormField.css';

export function FormField({ label, name, type = 'text', value, onChange, onBlur, error, touched, placeholder, as: Tag = 'input', children }) {
  const hasError = touched && error;
  return (
    <div className={`form-field${hasError ? ' form-field--error' : ''}`}>
      <label className="form-field__label" htmlFor={name}>{label}</label>
      {Tag === 'select' ? (
        <select id={name} name={name} className="form-field__input" value={value} onChange={onChange} onBlur={onBlur}>
          {children}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className="form-field__input"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={name}
        />
      )}
      {hasError && <span className="form-field__error" role="alert">{error}</span>}
    </div>
  );
}
