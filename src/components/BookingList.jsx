import React, { useState } from "react";

const DoctorBookingList = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  // Dummy data (API later)
  const bookings = {
    upcoming: [
      {
        id: 1,
        patient: "Rahul Verma",
        token: 5,
        time: "09:30 AM",
        status: "Waiting",
      },
      {
        id: 2,
        patient: "Amit Singh",
        token: 6,
        time: "09:40 AM",
        status: "In Progress",
      },
    ],
    cancelled: [
      {
        id: 3,
        patient: "Neha Gupta",
        token: 7,
        time: "09:50 AM",
        reason: "User cancelled",
      },
    ],
    completed: [
      {
        id: 4,
        patient: "Suresh Kumar",
        token: 3,
        time: "09:00 AM",
        completedAt: "09:20 AM",
      },
    ],
  };

  const renderTable = (data, type) => (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Patient</th>
            <th>Token</th>
            <th>Time</th>
            {type === "cancelled" && <th>Reason</th>}
            {type === "completed" && <th>Completed At</th>}
            {type === "upcoming" && <th>Status</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td className="fw-semibold">{item.patient}</td>
              <td>
                <span className="badge bg-primary">{item.token}</span>
              </td>
              <td>{item.time}</td>

              {type === "cancelled" && <td>{item.reason}</td>}
              {type === "completed" && <td>{item.completedAt}</td>}
              {type === "upcoming" && (
                <td>
                  <span
                    className={`badge ${
                      item.status === "Waiting"
                        ? "bg-warning text-dark"
                        : "bg-info"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              )}
            </tr>
          ))}

          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted py-4">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="container-fluid min-vh-100 bg-light p-4">
      <div className="container">

        <h3 className="fw-bold mb-4">Doctor Booking List</h3>

        {/* Tabs */}
        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "upcoming" ? "active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "cancelled" ? "active" : ""}`}
              onClick={() => setActiveTab("cancelled")}
            >
              Cancelled
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "completed" ? "active" : ""}`}
              onClick={() => setActiveTab("completed")}
            >
              Completed
            </button>
          </li>
        </ul>

        {/* Content */}
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body">
            {activeTab === "upcoming" &&
              renderTable(bookings.upcoming, "upcoming")}

            {activeTab === "cancelled" &&
              renderTable(bookings.cancelled, "cancelled")}

            {activeTab === "completed" &&
              renderTable(bookings.completed, "completed")}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DoctorBookingList;
