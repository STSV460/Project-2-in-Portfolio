import { useState } from 'react';
import { useFormValidation } from '../../hooks/useFormValidation';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import { FormField } from './FormField';
import './CheckoutForm.css';

const SCHEMA = {
  email:      { required: true, label: 'Email', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Enter a valid email' },
  firstName:  { required: true, label: 'First Name', minLength: 2 },
  lastName:   { required: true, label: 'Last Name', minLength: 2 },
  address:    { required: true, label: 'Address', minLength: 5 },
  city:       { required: true, label: 'City', minLength: 2 },
  zip:        { required: true, label: 'Postal Code', minLength: 3 },
  country:    { required: true, label: 'Country' },
  cardNumber: { required: true, label: 'Card Number', pattern: /^\d{4}\s\d{4}\s\d{4}\s\d{4}$/, patternMsg: 'Enter a valid 16-digit card number' },
  expiry:     { required: true, label: 'Expiry', pattern: /^(0[1-9]|1[0-2])\/\d{2}$/, patternMsg: 'Enter MM/YY format' },
  cvv:        { required: true, label: 'CVV', pattern: /^\d{3,4}$/, patternMsg: 'Enter 3 or 4 digit CVV' },
  nameOnCard: { required: true, label: 'Name on Card', minLength: 2 },
};

export function CheckoutForm({ onConfirm }) {
  const { subtotal } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useFormValidation(SCHEMA);

  function onSubmit(formValues) {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onConfirm(formValues);
    }, 1500);
  }

  return (
    <form className="checkout-form" onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }} noValidate>
      {/* Contact */}
      <section className="checkout-form__section">
        <h3 className="checkout-form__section-title">Contact</h3>
        <FormField label="Email" name="email" type="email" placeholder="you@example.com"
          value={values.email} onChange={handleChange} onBlur={handleBlur}
          error={errors.email} touched={touched.email} />
      </section>

      {/* Shipping */}
      <section className="checkout-form__section">
        <h3 className="checkout-form__section-title">Shipping</h3>
        <div className="checkout-form__row">
          <FormField label="First Name" name="firstName" placeholder="Alex"
            value={values.firstName} onChange={handleChange} onBlur={handleBlur}
            error={errors.firstName} touched={touched.firstName} />
          <FormField label="Last Name" name="lastName" placeholder="Rivera"
            value={values.lastName} onChange={handleChange} onBlur={handleBlur}
            error={errors.lastName} touched={touched.lastName} />
        </div>
        <FormField label="Address" name="address" placeholder="123 Main St"
          value={values.address} onChange={handleChange} onBlur={handleBlur}
          error={errors.address} touched={touched.address} />
        <div className="checkout-form__row checkout-form__row--3">
          <FormField label="City" name="city" placeholder="New York"
            value={values.city} onChange={handleChange} onBlur={handleBlur}
            error={errors.city} touched={touched.city} />
          <FormField label="Postal Code" name="zip" placeholder="10001"
            value={values.zip} onChange={handleChange} onBlur={handleBlur}
            error={errors.zip} touched={touched.zip} />
          <FormField label="Country" name="country" as="select"
            value={values.country} onChange={handleChange} onBlur={handleBlur}
            error={errors.country} touched={touched.country}>
            <option value="">Select country</option>
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
            <option>Australia</option>
            <option>India</option>
            <option>Germany</option>
            <option>France</option>
            <option>Other</option>
          </FormField>
        </div>
      </section>

      {/* Payment */}
      <section className="checkout-form__section">
        <h3 className="checkout-form__section-title">Payment</h3>
        <FormField label="Card Number" name="cardNumber" placeholder="4242 4242 4242 4242"
          value={values.cardNumber} onChange={handleChange} onBlur={handleBlur}
          error={errors.cardNumber} touched={touched.cardNumber} />
        <div className="checkout-form__row">
          <FormField label="Expiry (MM/YY)" name="expiry" placeholder="12/26"
            value={values.expiry} onChange={handleChange} onBlur={handleBlur}
            error={errors.expiry} touched={touched.expiry} />
          <FormField label="CVV" name="cvv" placeholder="123"
            value={values.cvv} onChange={handleChange} onBlur={handleBlur}
            error={errors.cvv} touched={touched.cvv} />
        </div>
        <FormField label="Name on Card" name="nameOnCard" placeholder="Alex Rivera"
          value={values.nameOnCard} onChange={handleChange} onBlur={handleBlur}
          error={errors.nameOnCard} touched={touched.nameOnCard} />
      </section>

      <button
        type="submit"
        className={`checkout-form__submit${submitting ? ' checkout-form__submit--loading' : ''}`}
        disabled={submitting}
      >
        {submitting ? (
          <>
            <svg className="checkout-form__spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/>
            </svg>
            Processing…
          </>
        ) : (
          <>Place Order — {formatCurrency(subtotal)}</>
        )}
      </button>
    </form>
  );
}
