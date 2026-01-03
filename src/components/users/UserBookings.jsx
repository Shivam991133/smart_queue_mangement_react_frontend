import React, { useState } from "react";

const UserBookings = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  // Dummy data (API later)
  const bookings = {
    upcoming: [
      {
        id: 1,
        appName: "Dr. Sharma OPD",
        doctor: "Dr. R. Sharma",
        date: "15 Jan 2026",
        time: "09:00 AM – 01:00 PM",
        token: 12,
        status: "Confirmed",
      },
    ],
    cancelled: [
      {
        id: 2,
        appName: "Dental Clinic",
        doctor: "Dr. Amit",
        date: "10 Jan 2026",
        token: 5,
        status: "Cancelled",
      },
    ],
    completed: [
      {
        id: 3,
        appName: "Physiotherapy",
        doctor: "Dr. Neha",
        date: "05 Jan 2026",
        token: 3,
        status: "Completed",
      },
    ],
  };

  const renderUpcoming = () =>
    bookings.upcoming.map((item) => (
      <div
        key={item.id}
        className="card border-0 shadow-sm rounded-4 mb-3"
      >
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h5 className="fw-bold mb-1">{item.appName}</h5>
              <p className="text-muted mb-1">{item.doctor}</p>
              <p className="mb-1">
                📅 {item.date} | ⏰ {item.time}
              </p>
            </div>

            <span className="badge bg-success px-3 py-2">
              {item.status}
            </span>
          </div>

          <div className="mt-3 d-flex justify-content-between align-items-center">
            <div>
              <small className="text-muted">Your Token</small>
              <div className="fs-4 fw-bold text-primary">
                #{item.token}
              </div>
            </div>

            <button className="btn btn-outline-danger">
              Cancel
            </button>
          </div>
        </div>
      </div>
    ));

  const renderSimpleList = (list, statusColor) =>
    list.map((item) => (
      <div
        key={item.id}
        className="card border-0 shadow-sm rounded-4 mb-3"
      >
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h6 className="fw-bold mb-1">{item.appName}</h6>
            <small className="text-muted">
              {item.doctor} • {item.date}
            </small>
          </div>

          <span className={`badge bg-${statusColor}`}>
            {item.status}
          </span>
        </div>
      </div>
    ));

  return (
    <div
      className="container-fluid min-vh-100 p-3"
      style={{ background: "#f5f7fb" }}
    >
      <div className="container" style={{ maxWidth: "480px" }}>

        {/* HEADER */}
        <h4 className="fw-bold mb-3 text-center">
          My Bookings
        </h4>

        {/* TABS */}
        <div className="d-flex bg-white rounded-4 shadow-sm mb-4">
          {["upcoming", "cancelled", "completed"].map((tab) => (
            <button
              key={tab}
              className={`flex-fill btn rounded-4 ${
                activeTab === tab
                  ? "btn-primary"
                  : "btn-light"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {activeTab === "upcoming" && (
          <>
            <p className="text-muted small mb-2">
              Your upcoming appointment
            </p>
            {bookings.upcoming.length > 0 ? (
              renderUpcoming()
            ) : (
              <p className="text-center text-muted">
                No upcoming bookings
              </p>
            )}
          </>
        )}

        {activeTab === "cancelled" &&
          (bookings.cancelled.length > 0
            ? renderSimpleList(
                bookings.cancelled,
                "secondary"
              )
            : (
              <p className="text-center text-muted">
                No cancelled bookings
              </p>
            ))}

        {activeTab === "completed" &&
          (bookings.completed.length > 0
            ? renderSimpleList(
                bookings.completed,
                "success"
              )
            : (
              <p className="text-center text-muted">
                No completed bookings
              </p>
            ))}

      </div>
    </div>
  );
};

export default UserBookings;
