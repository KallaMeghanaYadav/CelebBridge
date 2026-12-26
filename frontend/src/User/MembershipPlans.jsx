
import React, { useEffect, useState } from 'react';

const MembershipPlans = () => {
  const [plans, setPlans] = useState([]);
  const [activeMembership, setActiveMembership] = useState(null);
  const [payments, setPayments] = useState([]);
  const [pendingPayment, setPendingPayment] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const formatPrice = (price) =>
    Number(price).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    });

  // =====================================
  // LOAD PLANS AND MEMBERSHIP
  // =====================================

  const loadMembershipData = async () => {
    try {
      setLoading(true);
      setError('');

      const [plansResponse, membershipResponse] =
        await Promise.all([
          fetch('/api/membership-plans', {
            credentials: 'include',
            cache: 'no-store'
          }),

          fetch('/api/memberships', {
            credentials: 'include',
            cache: 'no-store'
          })
        ]);

      const plansData = await plansResponse.json();
      const membershipData = await membershipResponse.json();

      if (!plansResponse.ok || !plansData.success) {
        throw new Error(
          plansData.message || 'Unable to load plans.'
        );
      }

      if (!membershipResponse.ok || !membershipData.success) {
        throw new Error(
          membershipData.message || 'Unable to load membership.'
        );
      }

      setPlans(plansData.plans || []);
      setActiveMembership(
        membershipData.activeMembership || null
      );
      setPayments(membershipData.payments || []);

    } catch (err) {
      console.error('Membership loading error:', err);
      setError(err.message || 'Unable to load membership data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMembershipData();
  }, []);

  // =====================================
  // CREATE PENDING PAYMENT
  // =====================================

  const handleSelectPlan = async (plan) => {
    try {
      setProcessing(true);
      setError('');
      setMessage('');

      const response = await fetch('/api/membership-payments', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          plan_id: plan.id
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to create payment.'
        );
      }

      setSelectedPlan(plan);
      setPendingPayment(data.payment);

    } catch (err) {
      console.error('Payment creation error:', err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  // =====================================
  // CONFIRM DEMO PAYMENT
  // =====================================

  const handleConfirmPayment = async () => {
    if (!pendingPayment?.payment_id) {
      setError('Payment record not found.');
      return;
    }

    try {
      setProcessing(true);
      setError('');

      const response = await fetch(
        '/api/membership-payments/verify',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            payment_id: pendingPayment.payment_id
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Payment confirmation failed.'
        );
      }

      setMessage(
        'Congratulations! Your membership has been activated.'
      );

      setPendingPayment(null);
      setSelectedPlan(null);

      await loadMembershipData();

    } catch (err) {
      console.error('Demo payment error:', err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  // =====================================
  // BACK TO MEMBERSHIP PLANS
  // =====================================

  const handleBackToPlans = () => {
    setPendingPayment(null);
    setSelectedPlan(null);
    setError('');
  };

  // =====================================
  // CANCEL ACTIVE MEMBERSHIP
  // =====================================

  const handleCancelMembership = async () => {
    if (!activeMembership?.id) {
      setError('Active membership not found.');
      return;
    }

    const confirmed = window.confirm(
      'Are you sure you want to cancel your active membership?'
    );

    if (!confirmed) {
      return;
    }

    try {
      setProcessing(true);
      setError('');
      setMessage('');

      const response = await fetch('/api/memberships', {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          membership_id: activeMembership.id
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to cancel membership.'
        );
      }

      setMessage(
        'Your membership has been cancelled successfully.'
      );

      setPendingPayment(null);
      setSelectedPlan(null);

      await loadMembershipData();

    } catch (err) {
      console.error('Membership cancellation error:', err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <div style={styles.container}>
        <p style={styles.subtitle}>
          Loading membership plans...
        </p>
      </div>
    );
  }

  // =====================================
  // MAIN MEMBERSHIP PAGE
  // =====================================

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>
        Membership Plans
      </h1>

      <p style={styles.subtitle}>
        Choose a membership plan and enjoy
        exclusive CelebBridge benefits.
      </p>

      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      {message && (
        <div style={styles.success}>
          {message}
        </div>
      )}

      {/* ACTIVE MEMBERSHIP */}

      {activeMembership && (
        <div style={styles.activeCard}>

          <h2 style={styles.sectionHeading}>
            Your Active Membership
          </h2>

          <h1 style={styles.activePlanName}>
            {activeMembership.membership_plans?.name}
          </h1>

          <p style={styles.detailsText}>
            Amount: {formatPrice(
              activeMembership.membership_plans?.price
            )}
          </p>

          <p style={styles.detailsText}>
            Status: {activeMembership.status}
          </p>

          <p style={styles.detailsText}>
            Expiry Date: {
              activeMembership.end_at
                ? new Date(
                    activeMembership.end_at
                  ).toLocaleDateString('en-IN')
                : 'Not available'
            }
          </p>

          <button
            style={styles.cancelMembershipButton}
            disabled={processing}
            onClick={handleCancelMembership}
          >
            {processing
              ? 'Please wait...'
              : 'Cancel Membership'}
          </button>

        </div>
      )}

      {/* MEMBERSHIP PLAN CARDS */}

      <h2 style={styles.sectionHeading}>
        Available Membership Plans
      </h2>

      {activeMembership && (
        <p style={styles.infoText}>
          You already have an active membership.
          You can view the available plans below.
          Cancel your current membership if you want
          to select another plan.
        </p>
      )}

      {plans.length === 0 ? (
        <p style={styles.infoText}>
          No membership plans are currently available.
        </p>
      ) : (

        <div style={styles.grid}>

          {plans.map((plan) => (

            <div
              key={plan.id}
              style={styles.card}
            >

              <h2 style={styles.planName}>
                {plan.name}
              </h2>

              <h1 style={styles.price}>
                {formatPrice(plan.price)}
              </h1>

              <p style={styles.detailsText}>
                {plan.duration_months} Months
              </p>

              <p style={styles.description}>
                {plan.description}
              </p>

              <button
                style={{
                  ...styles.button,
                  ...(activeMembership
                    ? styles.disabledButton
                    : {})
                }}
                disabled={processing || !!activeMembership}
                onClick={() => handleSelectPlan(plan)}
              >
                {activeMembership
                  ? 'Current Membership Active'
                  : processing
                    ? 'Please wait...'
                    : 'Pay and Activate'}
              </button>

            </div>

          ))}

        </div>
      )}

      {/* PAYMENT CONFIRMATION */}

      {pendingPayment && (

        <div style={styles.confirmCard}>

          <h2 style={styles.sectionHeading}>
            Confirm Your Demo Payment
          </h2>

          <p style={styles.detailsText}>
            Selected Plan:

            <strong style={styles.highlightText}>
              {' '}{selectedPlan?.name}
            </strong>
          </p>

          <h1 style={styles.price}>
            {formatPrice(pendingPayment.amount)}
          </h1>

          <p style={styles.detailsText}>
            Payment Method: Demo Payment
          </p>

          <p style={styles.detailsText}>
            Payment Status: Pending
          </p>

          <p style={styles.notice}>
            This is a simulated transaction.
            No actual money will be deducted.
          </p>

          <button
            style={styles.button}
            disabled={processing}
            onClick={handleConfirmPayment}
          >
            {processing
              ? 'Processing...'
              : 'Confirm Demo Payment'}
          </button>

          <button
            style={styles.backButton}
            disabled={processing}
            onClick={handleBackToPlans}
          >
            ← Back to Membership Plans
          </button>

        </div>

      )}

      {/* PAYMENT HISTORY */}

      <div style={styles.history}>

        <h2 style={styles.sectionHeading}>
          Payment History
        </h2>

        {payments.length === 0 ? (
          <p style={styles.detailsText}>
            No membership payments yet.
          </p>
        ) : (

          payments.map((payment) => (

            <div
              key={payment.id}
              style={styles.historyRow}
            >

              <div>
                <strong style={styles.historyAmount}>
                  {formatPrice(payment.amount)}
                </strong>

                <p style={styles.detailsText}>
                  {new Date(
                    payment.created_at
                  ).toLocaleDateString('en-IN')}
                </p>

                <small style={styles.transactionText}>
                  {payment.transaction_id ||
                    'Transaction pending'}
                </small>
              </div>

              <strong style={styles.statusText}>
                {payment.status}
              </strong>

            </div>

          ))

        )}

      </div>

    </div>
  );
};

// =====================================
// STYLES
// =====================================

const styles = {

  container: {
    padding: '30px',
    color: '#ffffff',
    minHeight: '100vh',
    background: '#090B20'
  },

  heading: {
    fontSize: '30px',
    color: '#ffffff',
    marginBottom: '10px',
    fontWeight: '700'
  },

  subtitle: {
    color: '#d2c5f0',
    marginBottom: '35px',
    fontSize: '15px'
  },

  sectionHeading: {
    color: '#ffffff',
    fontSize: '22px',
    marginBottom: '20px',
    fontWeight: '700'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns:
      'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '25px'
  },

  card: {
    background: '#17142f',
    border: '1px solid #694a9e',
    borderRadius: '15px',
    padding: '25px',
    textAlign: 'center',
    color: '#ffffff',
    boxShadow: '0 5px 20px rgba(0,0,0,0.25)'
  },

  planName: {
    color: '#d6baff',
    fontSize: '24px',
    fontWeight: '700'
  },

  price: {
    fontSize: '32px',
    color: '#c49aff',
    fontWeight: '700'
  },

  description: {
    color: '#d2c5e9',
    minHeight: '45px',
    lineHeight: '1.6'
  },

  detailsText: {
    color: '#e5def2',
    lineHeight: '1.7',
    fontSize: '15px'
  },

  button: {
    width: '100%',
    padding: '14px',
    marginTop: '20px',
    background: 'linear-gradient(135deg, #7040c9, #9b5de5)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px'
  },

  disabledButton: {
    background: '#48405a',
    color: '#e2d8f0',
    cursor: 'not-allowed'
  },

  backButton: {
    width: '100%',
    padding: '13px',
    marginTop: '12px',
    background: '#33234f',
    color: '#e7d5ff',
    border: '1px solid #7653a5',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600'
  },

  cancelMembershipButton: {
    width: '100%',
    padding: '13px',
    marginTop: '15px',
    background: '#54243f',
    color: '#ffd6e5',
    border: '1px solid #b65b83',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '14px'
  },

  confirmCard: {
    maxWidth: '500px',
    margin: '35px auto',
    background: '#17142f',
    color: '#ffffff',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid #8062b6',
    boxShadow: '0 5px 25px rgba(0,0,0,0.3)'
  },

  highlightText: {
    color: '#d6baff'
  },

  notice: {
    color: '#f5d68c',
    background: '#302a3d',
    padding: '12px',
    borderRadius: '8px',
    lineHeight: '1.6'
  },

  activeCard: {
    background: '#172f29',
    color: '#ffffff',
    border: '1px solid #38a889',
    padding: '25px',
    borderRadius: '15px',
    marginBottom: '30px'
  },

  activePlanName: {
    color: '#a9f0d2',
    fontSize: '26px'
  },

  infoText: {
    color: '#d2c5e9',
    marginBottom: '20px',
    lineHeight: '1.6'
  },

  success: {
    background: '#163a2c',
    color: '#a6f0c5',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px'
  },

  error: {
    background: '#471f2b',
    color: '#ffb3bd',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px'
  },

  history: {
    marginTop: '45px',
    background: '#17142f',
    color: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #49376e'
  },

  historyRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '15px',
    padding: '15px 0',
    borderBottom: '1px solid #403751'
  },

  historyAmount: {
    color: '#c49aff',
    fontSize: '17px'
  },

  transactionText: {
    color: '#bdb0d5'
  },

  statusText: {
    color: '#d6baff'
  }

};

export default MembershipPlans;
