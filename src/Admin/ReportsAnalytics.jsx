
import React, { useMemo, useState } from "react";
import "./ReportsAnalytics.css";

function ReportsAnalytics({ bookings = [], onBack }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const getStatus = (booking) => booking.status || "Pending Review";

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        booking.id,
        booking.fullName,
        booking.name,
        booking.celebrityName,
        booking.eventType,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchText)
      );

      const matchesFilter =
        filter === "All" || getStatus(booking) === filter;

      return matchesSearch && matchesFilter;
    });
  }, [bookings, search, filter]);

  const total = filteredBookings.length;

  const confirmed = filteredBookings.filter(
    (b) => getStatus(b) === "Confirmed"
  ).length;

  const pending = filteredBookings.filter(
    (b) => getStatus(b) === "Pending Review"
  ).length;

  const rejected = filteredBookings.filter(
    (b) => getStatus(b) === "Rejected"
  ).length;

  const cancelled = filteredBookings.filter(
    (b) => getStatus(b) === "Cancelled"
  ).length;

  const percent = (value) =>
    total === 0 ? 0 : Math.round((value / total) * 100);

  // MONTHLY BOOKING DATA

  const monthlyData = useMemo(() => {
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      months.push({
        name: date.toLocaleString("en-US", { month: "short" }),
        month: date.getMonth(),
        year: date.getFullYear(),
        count: 0,
      });
    }

    filteredBookings.forEach((booking) => {
      const value =
        booking.createdAt ||
        booking.bookingDate ||
        booking.eventDate;

      if (!value) return;

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) return;

      const month = months.find(
        (item) =>
          item.month === date.getMonth() &&
          item.year === date.getFullYear()
      );

      if (month) month.count++;
    });

    return months;
  }, [filteredBookings]);

  const maxCount = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  // DOWNLOAD CSV REPORT

  const downloadCSV = () => {
    const headers = [
      "Booking ID",
      "User",
      "Celebrity",
      "Event Type",
      "Event Date",
      "Status",
    ];

    const rows = filteredBookings.map((booking) => [
      booking.id || "N/A",
      booking.fullName || booking.name || "N/A",
      booking.celebrityName || "N/A",
      booking.eventType || "N/A",
      booking.eventDate || "N/A",
      getStatus(booking),
    ]);

    const escapeCSV = (value) =>
      `"${String(value).replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "CelebBridge_Reports.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="ra-page">

      {/* HEADER */}

      <header className="ra-header">

        <div className="ra-heading">
          <span className="ra-eyebrow">
            ADMIN PANEL / REPORTS & ANALYTICS
          </span>

          <h1>Reports & Analytics</h1>

          <p>
            Monitor bookings, review platform activity and understand
            your performance.
          </p>
        </div>

        {/* BACK TO DASHBOARD - TOP RIGHT */}

        <button
          className="ra-back"
          onClick={onBack}
          type="button"
        >
          ← Back to Dashboard
        </button>

      </header>

      {/* STATISTICS */}

      <section className="ra-stats">

        <div className="ra-stat-card">
          <span className="ra-icon">▣</span>
          <p>Total Bookings</p>
          <h2>{total}</h2>
          <span>All filtered requests</span>
        </div>

        <div className="ra-stat-card confirmed">
          <span className="ra-icon">✓</span>
          <p>Confirmed Bookings</p>
          <h2>{confirmed}</h2>
          <span>{percent(confirmed)}% of total</span>
        </div>

        <div className="ra-stat-card pending">
          <span className="ra-icon">◷</span>
          <p>Pending Requests</p>
          <h2>{pending}</h2>
          <span>{percent(pending)}% of total</span>
        </div>

        <div className="ra-stat-card rejected">
          <span className="ra-icon">×</span>
          <p>Rejected Bookings</p>
          <h2>{rejected}</h2>
          <span>{percent(rejected)}% of total</span>
        </div>

      </section>

      {/* CHARTS */}

      <section className="ra-charts">

        {/* MONTHLY BOOKING TRENDS */}

        <div className="ra-panel">

          <div className="ra-panel-heading">
            <div>
              <h2>Monthly Booking Trends</h2>
              <p>Booking activity over the last six months</p>
            </div>

            <span className="ra-panel-icon">▥</span>
          </div>

          <div className="ra-chart">

            {monthlyData.map((item) => (
              <div
                className="ra-bar-column"
                key={`${item.name}-${item.year}`}
              >
                <strong>{item.count}</strong>

                <div className="ra-bar-track">
                  <div
                    className="ra-bar"
                    style={{
                      height: `${(item.count / maxCount) * 100}%`,
                    }}
                  />
                </div>

                <span>{item.name}</span>
              </div>
            ))}

          </div>
        </div>

        {/* BOOKING STATUS */}

        <div className="ra-panel">

          <div className="ra-panel-heading">
            <div>
              <h2>Booking Status</h2>
              <p>Booking request distribution</p>
            </div>

            <span className="ra-panel-icon">◉</span>
          </div>

          <div className="ra-status-list">

            <div className="ra-status-row">
              <span className="ra-status-dot green" />
              <span>Confirmed</span>
              <strong>{confirmed}</strong>
              <small>{percent(confirmed)}%</small>
            </div>

            <div className="ra-status-row">
              <span className="ra-status-dot yellow" />
              <span>Pending Review</span>
              <strong>{pending}</strong>
              <small>{percent(pending)}%</small>
            </div>

            <div className="ra-status-row">
              <span className="ra-status-dot red" />
              <span>Rejected</span>
              <strong>{rejected}</strong>
              <small>{percent(rejected)}%</small>
            </div>

            <div className="ra-status-row">
              <span className="ra-status-dot purple" />
              <span>Cancelled</span>
              <strong>{cancelled}</strong>
              <small>{percent(cancelled)}%</small>
            </div>

          </div>
        </div>

      </section>

      {/* BOOKING REPORT */}

      <section className="ra-panel ra-report-panel">

        <div className="ra-panel-heading">

          <div>
            <h2>Booking Reports</h2>
            <p>View and filter all booking records</p>
          </div>

          <span className="ra-record-count">
            {filteredBookings.length} Records
          </span>

        </div>

        {/* SEARCH AND FILTER */}

        <div className="ra-filters">

          <input
            type="text"
            placeholder="Search by user, celebrity or event..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Rejected">Rejected</option>
            <option value="Cancelled">Cancelled</option>
          </select>

        </div>

        {/* BOOKING TABLE */}

        <div className="ra-table-wrapper">

          <table className="ra-table">

            <thead>
              <tr>
                <th>BOOKING ID</th>
                <th>USER</th>
                <th>CELEBRITY</th>
                <th>EVENT TYPE</th>
                <th>EVENT DATE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>

              {filteredBookings.length > 0 ? (

                filteredBookings.map((booking, index) => {
                  const status = getStatus(booking);

                  return (
                    <tr key={booking.id || index}>

                      <td>#{booking.id || "N/A"}</td>

                      <td>
                        {booking.fullName || booking.name || "N/A"}
                      </td>

                      <td>
                        {booking.celebrityName || "N/A"}
                      </td>

                      <td>
                        {booking.eventType || "N/A"}
                      </td>

                      <td>
                        {booking.eventDate
                          ? new Date(
                              booking.eventDate
                            ).toLocaleDateString()
                          : "N/A"}
                      </td>

                      <td>
                        <span
                          className={`ra-badge ${status
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                        >
                          {status}
                        </span>
                      </td>

                    </tr>
                  );
                })

              ) : (

                <tr>
                  <td colSpan="6" className="ra-empty">
                    No booking records found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <div className="ra-table-footer">
          Showing {filteredBookings.length} of {bookings.length} bookings
        </div>

      </section>

      {/* FOOTER */}

      <footer className="ra-footer">
        CelebBridge · Reports & Analytics
      </footer>

      {/* DOWNLOAD REPORT - BOTTOM */}

      <div className="ra-download-section">

        <button
          className="ra-download"
          onClick={downloadCSV}
          type="button"
        >
          ↓ Download Report
        </button>

      </div>

    </div>
  );
}

export default ReportsAnalytics;
