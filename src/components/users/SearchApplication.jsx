import React, { useState } from "react";

const SearchApplication = () => {
  const [search, setSearch] = useState("");

  const applications = [
    {
      id: 1,
      name: "Dr. Sharma OPD",
      location: "City Hospital",
      slot: "Morning (9 AM - 1 PM)",
      tokenRunning: 6,
    },
    {
      id: 2,
      name: "Dental Clinic",
      location: "Smile Care Center",
      slot: "Evening (5 PM - 8 PM)",
      tokenRunning: 3,
    },
  ];

  const filteredApps = applications.filter(
    (app) =>
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid bg-light min-vh-100 p-3">
      <div className="container">

        {/* HEADER */}
        <div className="text-center mb-4">
          <h4 className="fw-bold">Find Your Appointment</h4>
          <p className="text-muted mb-0">
            Search clinic or scan QR code
          </p>
        </div>

        {/* SEARCH INPUT */}
        <div className="card border-0 shadow-sm rounded-4 mb-3">
          <div className="card-body">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Search clinic or doctor name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* QR SCAN (HIGHLIGHTED) */}
        <div className="card border-0 shadow-sm rounded-4 mb-4 bg-primary text-white">
          <div className="card-body text-center">
            <div style={{ fontSize: "40px" }}>📷</div>
            <h5 className="fw-bold mt-2">Scan QR Code</h5>
            <p className="mb-3 opacity-75">
              Fastest way to open application
            </p>
            <button className="btn btn-light btn-lg w-100 fw-semibold">
              Open Scanner
            </button>
          </div>
        </div>

        {/* RESULTS */}
        <h6 className="fw-bold mb-2">Available Applications</h6>

        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="card border-0 shadow-sm rounded-4 mb-3"
          >
            <div className="card-body">
              <h5 className="fw-bold mb-1">{app.name}</h5>
              <p className="text-muted mb-1">{app.location}</p>
              <p className="mb-1">
                <strong>Slot:</strong> {app.slot}
              </p>

              <div className="d-flex justify-content-between align-items-center mt-3">
                <span className="badge bg-info text-dark">
                  Running Token: {app.tokenRunning}
                </span>
                <button className="btn btn-outline-primary fw-semibold">
                  View
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredApps.length === 0 && (
          <p className="text-center text-muted mt-4">
            No application found
          </p>
        )}

      </div>
    </div>
  );
};

export default SearchApplication;
