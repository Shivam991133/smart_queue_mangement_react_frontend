import React, { useState } from "react";

const CreateApplication = () => {
  const [form, setForm] = useState({
    applicationName: "",
    applicationType: "one_day",
    date: "",
    days: [],
    startTime: "",
    endTime: "",
    avgTime: "",
    limitPatients: false,
    maxPatients: "",
  });

  const daysList = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "days") {
      setForm((prev) => ({
        ...prev,
        days: checked
          ? [...prev.days, value]
          : prev.days.filter((d) => d !== value),
      }));
    } else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application Data:", form);
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">

                <h3 className="fw-bold mb-4 text-center">
                  Create Application
                </h3>

                <form onSubmit={handleSubmit}>

                  {/* Application Name */}
                  <div className="mb-3">
                    <label className="form-label">Application Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      name="applicationName"
                      placeholder="e.g. OPD Queue / Clinic Booking"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Application Type */}
                  <div className="mb-3">
                    <label className="form-label">Application Type</label>
                    <select
                      className="form-select form-select-lg"
                      name="applicationType"
                      onChange={handleChange}
                    >
                      <option value="one_day">One Day Application</option>
                      <option value="repeat_day">Repeat Day Application</option>
                    </select>
                  </div>

                  {/* Date (only for one day) */}
                  {form.applicationType === "one_day" && (
                    <div className="mb-3">
                      <label className="form-label">Date</label>
                      <input
                        type="date"
                        className="form-control form-control-lg"
                        name="date"
                        onChange={handleChange}
                        required
                      />
                    </div>
                  )}

                  {/* Repeat Days */}
                  {form.applicationType === "repeat_day" && (
                    <div className="mb-3">
                      <label className="form-label">Select Days</label>
                      <div className="d-flex flex-wrap gap-3">
                        {daysList.map((day) => (
                          <div key={day} className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="days"
                              value={day}
                              onChange={handleChange}
                            />
                            <label className="form-check-label">{day}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Time */}
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Start Time</label>
                      <input
                        type="time"
                        className="form-control form-control-lg"
                        name="startTime"
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">End Time</label>
                      <input
                        type="time"
                        className="form-control form-control-lg"
                        name="endTime"
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Avg Time */}
                  <div className="mb-3">
                    <label className="form-label">
                      Average Time Per Patient (minutes)
                    </label>
                    <input
                      type="number"
                      className="form-control form-control-lg"
                      name="avgTime"
                      placeholder="e.g. 10"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Limit Patients */}
                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="limitPatients"
                      onChange={handleChange}
                    />
                    <label className="form-check-label">
                      Limit patients per day
                    </label>
                  </div>

                  {/* Max Patients */}
                  {form.limitPatients && (
                    <div className="mb-4">
                      <label className="form-label">Max Patients Per Day</label>
                      <input
                        type="number"
                        className="form-control form-control-lg"
                        name="maxPatients"
                        placeholder="e.g. 50"
                        onChange={handleChange}
                        required
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100"
                  >
                    Create Application
                  </button>

                </form>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateApplication;
