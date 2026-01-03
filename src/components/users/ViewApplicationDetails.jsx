import React from "react";
import { FaClock, FaUserMd, FaHospital, FaCalendar, FaUsers, FaTicketAlt, FaStethoscope } from "react-icons/fa";

const UserViewBookingDetails = () => {
  const application = {
    applicationName: "Dr. Sharma OPD",
    doctorName: "Dr. R. Sharma (MD)",
    specialization: "Cardiologist",
    experience: "15+ years experience",
    clinic: "City Hospital",
    applicationType: "Repeat Day",
    days: ["Mon", "Wed", "Fri"],
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    avgTime: 10,
    currentToken: 6,
    booked: 32,
    maxPatients: 50,
    status: "Open",
    rating: 4.7,
    reviews: 128
  };

  return (
    <div
      className="container-fluid min-vh-100 p-0"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
      }}
    >
      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100">
        <div className="position-absolute top-0 start-0 w-50 h-50"
          style={{
            background: "radial-gradient(circle at 30% 30%, rgba(147, 51, 234, 0.1) 0%, transparent 70%)"
          }}></div>
        <div className="position-absolute bottom-0 end-0 w-50 h-50"
          style={{
            background: "radial-gradient(circle at 70% 70%, rgba(79, 70, 229, 0.1) 0%, transparent 70%)"
          }}></div>
      </div>

      <div className="container p-3 position-relative" style={{ maxWidth: "480px" }}>
        {/* Floating Doctor Profile Card */}
        <div className="card border-0 shadow-lg rounded-4 mb-4 overflow-hidden">
          <div
            className="position-relative"
            style={{
              background: "linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)",
              height: "100px"
            }}
          >
            <div className="position-absolute bottom-0 start-0 end-0 d-flex justify-content-center">
              <div
                className="rounded-circle border-4 border-white shadow-lg"
                style={{
                  width: "80px",
                  height: "80px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: "translateY(40px)",
                  color: "white",
                  fontSize: "2rem"
                }}
              >
                <FaUserMd />
              </div>
            </div>
          </div>

          <div className="card-body pt-5 pb-3">
            <div className="text-center">
              <h4 className="fw-bold mb-1" style={{ color: "#1e293b" }}>
                {application.applicationName}
              </h4>
              <p className="text-primary fw-semibold mb-1">
                <FaStethoscope className="me-2" />
                {application.doctorName}
              </p>
              <small className="text-muted d-block mb-2">{application.specialization}</small>
              <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
                <span className="badge bg-warning bg-opacity-10 text-warning px-3 py-1 rounded-pill">
                  ⭐ {application.rating} ({application.reviews} reviews)
                </span>
                <span className="badge bg-info bg-opacity-10 text-info px-3 py-1 rounded-pill">
                  {application.experience}
                </span>
              </div>
            </div>

            {/* Clinic & Status */}
            <div className="d-flex justify-content-between align-items-center bg-light rounded-3 p-3 mb-3">
              <div className="d-flex align-items-center">
                <FaHospital className="text-primary me-2" />
                <span className="fw-medium">{application.clinic}</span>
              </div>
              <span
                className="badge px-3 py-2 rounded-pill fw-semibold"
                style={{
                  background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
                  color: "white",
                  animation: "pulse 2s infinite"
                }}
              >
                {application.status}
              </span>
            </div>
          </div>
        </div>

        {/* Time & Duration Cards */}
        <div className="row g-3 mb-4">
          <div className="col-6">
            <div
              className="card border-0 rounded-4 shadow-sm h-100"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                borderLeft: "4px solid #4f46e5"
              }}
            >
              <div className="card-body p-3">
                <div className="d-flex align-items-center mb-2">
                  <FaClock className="text-primary me-2" />
                  <small className="text-muted fw-medium">Time</small>
                </div>
                <h5 className="fw-bold mb-0" style={{ color: "#1e293b" }}>
                  {application.startTime} – {application.endTime}
                </h5>
              </div>
            </div>
          </div>

          <div className="col-6">
            <div
              className="card border-0 rounded-4 shadow-sm h-100"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                borderLeft: "4px solid #9333ea"
              }}
            >
              <div className="card-body p-3">
                <div className="d-flex align-items-center mb-2">
                  <FaClock className="text-purple me-2" />
                  <small className="text-muted fw-medium">Avg / Patient</small>
                </div>
                <h5 className="fw-bold mb-0" style={{ color: "#1e293b" }}>
                  {application.avgTime} min
                </h5>
              </div>
            </div>
          </div>
        </div>

        {/* Available Days */}
        <div
          className="card border-0 rounded-4 shadow-sm mb-4"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
          }}
        >
          <div className="card-body p-3">
            <div className="d-flex align-items-center mb-3">
              <FaCalendar className="text-primary me-2" />
              <h6 className="fw-bold mb-0" style={{ color: "#1e293b" }}>
                Available Days
              </h6>
            </div>
            <div className="d-flex gap-2 flex-wrap">
              {application.days.map((day) => (
                <span
                  key={day}
                  className="badge px-3 py-2 rounded-pill fw-semibold"
                  style={{
                    background: "linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)",
                    color: "#4f46e5",
                    fontSize: "0.9rem"
                  }}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Live Queue Status */}
        <div
          className="card border-0 rounded-4 shadow-lg mb-4 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
            color: "white"
          }}
        >
          <div className="card-body p-4">
            <h6 className="fw-bold mb-3 text-center">
              <FaUsers className="me-2" />
              Live Queue Status
            </h6>

            {/* Current Token */}
            <div className="d-flex justify-content-between align-items-center mb-3 p-3 rounded-3"
              style={{ background: "rgba(255, 255, 255, 0.1)" }}>
              <div className="d-flex align-items-center">
                <FaTicketAlt className="text-warning me-2" />
                <span>Current Token</span>
              </div>
              <span className="display-6 fw-bold text-warning">
                #{application.currentToken}
              </span>
            </div>

            {/* Progress Section */}
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span>Booked Today</span>
                <span className="fw-semibold">
                  {application.booked} / {application.maxPatients}
                </span>
              </div>
              <div className="progress rounded-pill" style={{ height: "12px" }}>
                <div
                  className="progress-bar rounded-pill"
                  style={{
                    width: `${(application.booked / application.maxPatients) * 100}%`,
                    background: "linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)",
                    animation: "progressAnimation 1.5s ease-in-out"
                  }}
                />
              </div>
              <small className="text-muted mt-2 d-block">
                {application.maxPatients - application.booked} slots available
              </small>
            </div>
          </div>
        </div>

        {/* Estimated Wait Time */}
        <div className="text-center mb-4 p-3 rounded-4"
          style={{
            background: "linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)",
            border: "1px dashed #4f46e5"
          }}>
          <div className="text-muted small mb-1">Estimated Wait Time</div>
          <div className="fw-bold fs-4" style={{ color: "#4f46e5" }}>
            {(application.currentToken - 1) * application.avgTime} minutes
          </div>
          <small className="text-muted">Based on current queue</small>
        </div>

        {/* Book Now Button */}
        <div className="sticky-bottom pb-3 pt-2 bg-transparent">
          <button
            className="btn btn-lg w-100 text-white fw-bold rounded-4 shadow-lg border-0"
            style={{
              background: "linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)",
              padding: "1rem",
              fontSize: "1.1rem",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(79, 70, 229, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(79, 70, 229, 0.2)";
            }}
          >
            <span className="position-relative z-2">Book Appointment Now</span>
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background: "linear-gradient(135deg, #9333ea 0%, #4f46e5 100%)",
                opacity: 0,
                transition: "opacity 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.opacity = 1;
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = 0;
              }}
            ></div>
          </button>
          <p className="text-center text-muted small mt-3">
            ⚡ You'll receive instant confirmation & token number
          </p>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        @keyframes progressAnimation {
          from { width: 0%; }
          to { width: ${(application.booked / application.maxPatients) * 100}%; }
        }
        .card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
        }
      `}</style>
    </div>
  );
};

export default UserViewBookingDetails;