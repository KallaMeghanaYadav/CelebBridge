
import React, { useState } from 'react';
import './EarningsPayments.css';

function EarningsPayments({
  bookings = [],
  onBack,
  onNavigateBookings,
  onNavigateProfile,
  onNavigateSettings
}) {
  const [activeTab, setActiveTab] = useState('earnings');

  const getAmount = (booking) =>
    Number(
      booking.amount ??
      booking.totalAmount ??
      booking.price ??
      booking.budget ??
      0
    );

  const confirmedBookings = bookings.filter(
    booking => booking.status === 'Confirmed'
  );

  const paidBookings = bookings.filter(
    booking => booking.paymentStatus === 'Paid'
  );

  const pendingBookings = bookings.filter(
    booking =>
      booking.paymentStatus !== 'Paid' &&
      booking.status === 'Confirmed'
  );

  const totalEarnings = confirmedBookings.reduce(
    (total, booking) => total + getAmount(booking),
    0
  );

  const totalPaid = paidBookings.reduce(
    (total, booking) => total + getAmount(booking),
    0
  );

  const pendingAmount = pendingBookings.reduce(
    (total, booking) => total + getAmount(booking),
    0
  );

  const averageEarnings = confirmedBookings.length
    ? totalEarnings / confirmedBookings.length
    : 0;

  const formatAmount = amount =>
    `₹${amount.toLocaleString('en-IN')}`;

  const paymentRecords = bookings.filter(
    booking =>
      booking.paymentStatus ||
      booking.transactionId
  );

  return (
    <div className="ep-layout">

      {/* =================================
          CELEBRITY DASHBOARD SIDEBAR
      ================================= */}

      <aside className="earnings-sidebar">

        <div className="earnings-logo">
          Celeb<span>Bridge</span>
        </div>

        <div className="earnings-sidebar-title">
          Celebrity Menu
        </div>

        <nav className="earnings-sidebar-nav">

          <button
            type="button"
            onClick={onBack}
          >
            <span className="earnings-nav-icon">⌂</span>
            Dashboard
          </button>

          <button
            type="button"
            onClick={onNavigateBookings}
          >
            <span className="earnings-nav-icon">▣</span>
            My Bookings
          </button>

          <button
            type="button"
            className="active"
          >
            <span className="earnings-nav-icon">₹</span>
            Earnings & Payments
          </button>

          <button
            type="button"
            onClick={onNavigateProfile}
          >
            <span className="earnings-nav-icon">♙</span>
            My Profile
          </button>

          <button
            type="button"
            onClick={onNavigateSettings}
          >
            <span className="earnings-nav-icon">⚙</span>
            Settings
          </button>

        </nav>

        <div className="earnings-sidebar-bottom">

          <div className="earnings-profile-menu">

            <div className="earnings-profile-avatar">
              C
            </div>

            <div className="earnings-profile-info">
              <strong>Celebrity Account</strong>
              <span>Celebrity Portal</span>
            </div>

          </div>

        </div>

      </aside>


      {/* =================================
          MAIN EARNINGS CONTENT
      ================================= */}

      <main className="earnings-main ep-page">

        {/* HEADER */}

        <div className="ep-header">

          <div>
            <h1>Earnings & Payments</h1>
            <p>
              Manage your earnings and payment transactions.
            </p>
          </div>

          <button
            className="ep-back"
            onClick={onBack}
          >
            ← Back to Dashboard
          </button>

        </div>


        {/* TABS */}

        <div className="ep-tabs">

          <button
            className={activeTab === 'earnings' ? 'active' : ''}
            onClick={() => setActiveTab('earnings')}
          >
            💰 Earnings
          </button>

          <button
            className={activeTab === 'payments' ? 'active' : ''}
            onClick={() => setActiveTab('payments')}
          >
            💳 Payments
          </button>

        </div>


        {/* =================================
            EARNINGS SECTION
        ================================= */}

        {activeTab === 'earnings' && (

          <div className="ep-content">

            <h2>My Earnings</h2>

            <p className="ep-subtitle">
              Overview of your booking income.
            </p>

            <div className="ep-cards">

              <div className="ep-card green">
                <span>💰</span>
                <h3>Total Earnings</h3>
                <h2>{formatAmount(totalEarnings)}</h2>
                <p>Confirmed bookings</p>
              </div>

              <div className="ep-card orange">
                <span>⏳</span>
                <h3>Pending Payments</h3>
                <h2>{formatAmount(pendingAmount)}</h2>
                <p>Awaiting payment</p>
              </div>

              <div className="ep-card blue">
                <span>🎤</span>
                <h3>Confirmed Bookings</h3>
                <h2>{confirmedBookings.length}</h2>
                <p>Approved bookings</p>
              </div>

              <div className="ep-card purple">
                <span>📊</span>
                <h3>Average Earnings</h3>
                <h2>
                  {formatAmount(Math.round(averageEarnings))}
                </h2>
                <p>Per confirmed booking</p>
              </div>

            </div>


            {/* BOOKING EARNINGS TABLE */}

            <div className="ep-table-box">

              <h2>Booking Earnings</h2>

              <div className="ep-table-scroll">

                <table>

                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Event</th>
                      <th>Event Date</th>
                      <th>Amount</th>
                      <th>Booking Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {bookings.length > 0 ? (

                      bookings.map((booking, index) => (

                        <tr key={booking.id || index}>

                          <td>
                            {booking.id || `CB-${index + 1}`}
                          </td>

                          <td>
                            {booking.eventType ||
                              booking.event ||
                              'Celebrity Event'}
                          </td>

                          <td>
                            {booking.eventDate ||
                              booking.date ||
                              'Not specified'}
                          </td>

                          <td className="ep-amount">
                            {formatAmount(getAmount(booking))}
                          </td>

                          <td>
                            <span
                              className={`ep-status ${
                                booking.status === 'Confirmed'
                                  ? 'success'
                                  : ['Cancelled', 'Rejected'].includes(
                                      booking.status
                                    )
                                  ? 'failed'
                                  : 'waiting'
                              }`}
                            >
                              {booking.status || 'Pending'}
                            </span>
                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="5" className="ep-empty">
                          No earnings records available.
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        )}


        {/* =================================
            PAYMENTS SECTION
        ================================= */}

        {activeTab === 'payments' && (

          <div className="ep-content">

            <h2>My Payments</h2>

            <p className="ep-subtitle">
              View your payment transactions and payment history.
            </p>


            {/* PAYMENT SUMMARY */}

            <div className="ep-cards payment-cards">

              <div className="ep-card green">
                <span>✅</span>
                <h3>Total Received</h3>
                <h2>{formatAmount(totalPaid)}</h2>
                <p>Successfully paid</p>
              </div>

              <div className="ep-card orange">
                <span>⏳</span>
                <h3>Pending Payments</h3>
                <h2>{pendingBookings.length}</h2>
                <p>Awaiting payment</p>
              </div>

              <div className="ep-card blue">
                <span>💳</span>
                <h3>Completed Payments</h3>
                <h2>{paidBookings.length}</h2>
                <p>Successful transactions</p>
              </div>

            </div>


            {/* PAYMENT HISTORY */}

            <div className="ep-table-box">

              <h2>Payment History</h2>

              <div className="ep-table-scroll">

                <table>

                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Booking ID</th>
                      <th>Event</th>
                      <th>Amount</th>
                      <th>Payment Method</th>
                      <th>Payment Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {paymentRecords.length > 0 ? (

                      paymentRecords.map((booking, index) => (

                        <tr key={booking.id || index}>

                          <td>
                            {booking.transactionId || 'Not generated'}
                          </td>

                          <td>
                            {booking.id || `CB-${index + 1}`}
                          </td>

                          <td>
                            {booking.eventType ||
                              booking.event ||
                              'Celebrity Event'}
                          </td>

                          <td className="ep-amount">
                            {formatAmount(getAmount(booking))}
                          </td>

                          <td>
                            {booking.paymentMethod || 'Not specified'}
                          </td>

                          <td>
                            {booking.paymentDate || 'Not available'}
                          </td>

                          <td>
                            <span
                              className={`ep-status ${
                                booking.paymentStatus === 'Paid'
                                  ? 'success'
                                  : 'waiting'
                              }`}
                            >
                              {booking.paymentStatus || 'Pending'}
                            </span>
                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="7" className="ep-empty">
                          No payment transactions available.
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </div>


            {/* PAYMENT INFORMATION */}

            <div className="ep-info">

              <h3>💡 Payment Information</h3>

              <p>
                Payment records are displayed based on your booking
                information. Successful transactions will appear
                when payment status is updated to Paid.
                Contact the administrator for payment-related queries.
              </p>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default EarningsPayments;
