import React, { useState } from "react";

const ApplyBookingPage = () => {
  // Example: repeat-day application
  const application = {
    name: "Dr. Sharma OPD",
    availableDays: ["Monday", "Wednesday", "Friday"],
    startTime: "09:00 AM",
    endTime: "01:00 PM",
  };

  const [selectedDate, setSelectedDate] = useState("");

  // Helper to check if date is allowed
  const isDateAvailable = (date) => {
    const dayName = new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
    });
    return application.availableDays.includes(dayName);
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    if (isDateAvailable(date)) {
      setSelectedDate(date);
    } else {
      alert("Doctor not available on this day");
    }
  };

  return (
    <div
      className="container-fluid min-vh-100 p-0"
      style={{ background: "#f5f7fb" }}
    >
      <div className="container p-3" style={{ maxWidth: "480px" }}>

        {/* HEADER */}
        <div className="bg-white rounded-4 shadow-sm p-4 mb-3">
          <h5 className="fw-bold mb-1">{application.name}</h5>
          <p className="text-muted mb-0">
            Available: {application.startTime} – {application.endTime}
          </p>
        </div>

        {/* SELECT DATE */}
        <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
          <h6 className="fw-bold mb-3">Please select a date</h6>

          <input
            type="date"
            className="form-control form-control-lg"
            onChange={handleDateChange}
          />

          <div className="mt-3">
            <small className="text-muted">
              Doctor is available on:
            </small>
            <div className="d-flex gap-2 mt-2 flex-wrap">
              {application.availableDays.map((day) => (
                <span
                  key={day}
                  className="badge bg-light text-dark px-3 py-2"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* SELECTED DATE PREVIEW */}
        {selectedDate && (
          <div className="bg-success text-white rounded-4 p-3 mb-4">
            <strong>Selected Date:</strong>{" "}
            {new Date(selectedDate).toDateString()}
          </div>
        )}

        {/* CONTINUE BUTTON */}
        <div className="fixed-bottom bg-white p-3 shadow-lg">
          <button
            className="btn btn-lg w-100 fw-bold text-white rounded-4"
            style={{
              background: selectedDate
                ? "linear-gradient(135deg, #4f46e5, #9333ea)"
                : "#ccc",
            }}
            disabled={!selectedDate}
          >
            Continue Booking
          </button>
          <p className="text-center text-muted small mt-2 mb-0">
            You can change date later if needed
          </p>
        </div>

      </div>
    </div>
  );
};

export default ApplyBookingPage;
