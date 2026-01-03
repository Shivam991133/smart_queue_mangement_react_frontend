import React from "react";

const DoctorQueuePanel = () => {
  // Mock data (API later)
  const currentPatient = {
    name: "Amit Singh",
    token: 6,
    startTime: "09:40 AM",
  };

  const nextPatient = {
    name: "Neha Gupta",
    token: 7,
  };

  return (
    <div className="container-fluid bg-light min-vh-100 p-4">
      <div className="container">

        <h3 className="fw-bold mb-4">Doctor Dashboard</h3>

        {/* NOW SERVING */}
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body">
            <h5 className="text-muted mb-3">Now Serving</h5>

            {currentPatient ? (
              <>
                <h4 className="fw-bold">{currentPatient.name}</h4>
                <p className="mb-1">
                  Token No: <strong>{currentPatient.token}</strong>
                </p>
                <p className="text-muted">
                  Started at: {currentPatient.startTime}
                </p>

                <div className="d-flex gap-3">
                  <button className="btn btn-success">
                    Complete
                  </button>
                  <button className="btn btn-outline-danger">
                    Skip
                  </button>
                </div>
              </>
            ) : (
              <p className="text-muted">No patient in progress</p>
            )}
          </div>
        </div>

        {/* NEXT PATIENT */}
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body">
            <h5 className="text-muted mb-3">Next Patient</h5>

            {nextPatient ? (
              <>
                <h4 className="fw-bold">{nextPatient.name}</h4>
                <p>
                  Token No: <strong>{nextPatient.token}</strong>
                </p>

                <button className="btn btn-primary btn-lg w-100">
                  Call Next Patient
                </button>
              </>
            ) : (
              <p className="text-muted">No patients waiting</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DoctorQueuePanel;
