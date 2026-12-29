
import React, { useState } from 'react';
import './DemoPayment.css';

function DemoPayment({ booking, payment, onSimulate, onBack }) {
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const amount = Number(
    payment?.amount ?? booking?.agreedAmount ?? booking?.agreed_amount ?? 0
  );

  const celebrityName =
    booking?.celebrity?.name ||
    booking?.celebrityName ||
    'Selected Celebrity';

  const formatAmount = value =>
    Number(value || 0).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    });

  const handleChoice = async outcome => {
    if (processing || result) return;

    try {
      setProcessing(true);
      setError('');

      const updatedPayment = await onSimulate(outcome);

      if (updatedPayment) {
        setResult(updatedPayment);
      } else {
        setError('Unable to process the simulated payment. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <main className="demo-payment-page">
      <section className="demo-payment-card">

        <div className="demo-payment-brand">
          CELEBBRIDGE ✦
        </div>

        <div className="demo-payment-tag">
          DEMO PAYMENT
        </div>

        <h1>Complete Your Booking Payment</h1>

        <p className="demo-payment-subtitle">
          This is a simulated transaction for your college project.
        </p>

        <div className="demo-payment-amount">
          <span>Amount to pay</span>
          <strong>{formatAmount(amount)}</strong>
        </div>

        <div className="demo-payment-details">

          <div>
            <span>Celebrity</span>
            <strong>{celebrityName}</strong>
          </div>

          <div>
            <span>Event</span>
            <strong>
              {booking?.eventType ||
                booking?.event_type ||
                'Booking event'}
            </strong>
          </div>

          <div>
            <span>Payment ID</span>
            <strong>{payment?.id}</strong>
          </div>

          <div>
            <span>Payment Status</span>
            <strong>
              {result?.status || payment?.status || 'Pending'}
            </strong>
          </div>

        </div>

        {!result ? (
          <>
            <div className="demo-payment-notice">
              No real payment gateway is connected.
              No actual money will be deducted.
              Choose one of the options below to test the payment flow.
            </div>

            {error && (
              <p className="demo-payment-error">
                {error}
              </p>
            )}

            <button
              type="button"
              className="demo-payment-success"
              disabled={processing}
              onClick={() => handleChoice('success')}
            >
              {processing
                ? 'Processing...'
                : 'Simulate Successful Payment'}
            </button>

            <button
              type="button"
              className="demo-payment-failure"
              disabled={processing}
              onClick={() => handleChoice('failed')}
            >
              {processing
                ? 'Processing...'
                : 'Simulate Failed Payment'}
            </button>
          </>
        ) : (
          <div
            className={
              result.status === 'Paid'
                ? 'demo-payment-result success'
                : 'demo-payment-result failure'
            }
          >
            <h2>
              {result.status === 'Paid'
                ? 'Payment Successful!'
                : 'Payment Failed'}
            </h2>

            <p>
              {result.status === 'Paid'
                ? 'Your booking payment has been marked as Paid in the demo.'
                : 'Your payment is marked as Failed. You can retry it from My Bookings.'}
            </p>

            <p className="demo-payment-no-charge">
              No real money was deducted.
            </p>

            <button
              type="button"
              className="demo-payment-back"
              onClick={onBack}
            >
              Back to My Bookings
            </button>
          </div>
        )}

        {!result && (
          <button
            type="button"
            className="demo-payment-cancel"
            disabled={processing}
            onClick={onBack}
          >
            Cancel and return to My Bookings
          </button>
        )}

      </section>
    </main>
  );
}

export default DemoPayment;
