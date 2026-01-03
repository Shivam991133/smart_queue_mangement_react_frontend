import React from "react";

const ApplicationList = () => {
  // Dummy data (later this will come from API)
  const applications = [
    {
      id: 1,
      name: "Clinic OPD Morning",
      type: "One Day",
      date: "2026-01-10",
      time: "09:00 AM - 01:00 PM",
      bookedUsers: 32,
      status: "Active",
    },
    {
      id: 2,
      name: "Dental Clinic Evening",
      type: "Repeat",
      date: "Mon, Wed, Fri",
      time: "05:00 PM - 08:00 PM",
      bookedUsers: 18,
      status: "Active",
    },
    {
      id: 3,
      name: "Physiotherapy",
      type: "Repeat",
      date: "Tue, Thu",
      time: "10:00 AM - 02:00 PM",
      bookedUsers: 45,
      status: "Closed",
    },
  ];

  return (
    <div className="container-fluid min-vh-100 bg-light p-4">
      <div className="container">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold">My Applications</h3>
          <button className="btn btn-primary">
            + Create Application
          </button>
        </div>

        {/* Table */}
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Application Name</th>
                    <th>Type</th>
                    <th>Date / Days</th>
                    <th>Time</th>
                    <th>Booked Users</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app, index) => (
                    <tr key={app.id}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{app.name}</td>
                      <td>{app.type}</td>
                      <td>{app.date}</td>
                      <td>{app.time}</td>
                      <td>
                        <span className="badge bg-info">
                          {app.bookedUsers}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            app.status === "Active"
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}

                  {applications.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center py-4 text-muted">
                        No applications found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ApplicationList;
