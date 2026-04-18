import { useState } from 'react';

export function useFormValidation(schema) {
  const initial = Object.keys(schema).reduce((acc, k) => ({ ...acc, [k]: '' }), {});
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  function validate(name, val) {
    const rule = schema[name];
    if (!rule) return '';
    if (rule.required && !val.trim()) return `${rule.label} is required`;
    if (rule.minLength && val.trim().length < rule.minLength)
      return `${rule.label} must be at least ${rule.minLength} characters`;
    if (rule.pattern && !rule.pattern.test(val)) return rule.patternMsg ?? `${rule.label} is invalid`;
    return '';
  }

  function handleChange(e) {
    const { name, value } = e.target;
    let formatted = value;

    // auto-format card number
    if (name === 'cardNumber') {
      formatted = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    }
    // auto-format expiry
    if (name === 'expiry') {
      formatted = value.replace(/\D/g, '').slice(0, 4).replace(/^(.{2})(.+)/, '$1/$2');
    }

    setValues((v) => ({ ...v, [name]: formatted }));
    if (touched[name]) {
      setErrors((er) => ({ ...er, [name]: validate(name, formatted) }));
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((er) => ({ ...er, [name]: validate(name, value) }));
  }

  function handleSubmit(onValid) {
    const allTouched = Object.keys(schema).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    const allErrors = Object.keys(schema).reduce((acc, k) => ({ ...acc, [k]: validate(k, values[k]) }), {});
    setTouched(allTouched);
    setErrors(allErrors);
    const hasErrors = Object.values(allErrors).some(Boolean);
    if (!hasErrors) onValid(values);
  }

  const isValid = Object.keys(schema).every((k) => !validate(k, values[k]));

  return { values, errors, touched, handleChange, handleBlur, handleSubmit, isValid };
}
