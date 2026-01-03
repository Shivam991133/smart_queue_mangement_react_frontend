import React, { useState } from "react";

const UserOtpLogin = () => {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = (e) => {
    e.preventDefault();
    setLoading(true);

    // API call later
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      console.log("OTP sent to", mobile);
    }, 1000);
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    setLoading(true);

    // API call later
    setTimeout(() => {
      setLoading(false);
      console.log("OTP verified:", otp);
      alert("Login successful (User auto-registered)");
    }, 1000);
  };

return (
  <div
    className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
    style={{
      background: "linear-gradient(135deg, #4f46e5, #9333ea)",
    }}
  >
    <div className="col-lg-4 col-md-6 col-sm-10">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

        {/* TOP HEADER */}
        <div
          className="text-white text-center py-4"
          style={{ background: "rgba(0,0,0,0.2)" }}
        >
          <h4 className="fw-bold mb-1">
            {step === 1 ? "Login with OTP" : "Verify OTP"}
          </h4>
          <small>
            {step === 1
              ? "Secure & quick login"
              : `OTP sent to +91 ${mobile}`}
          </small>
        </div>

        <div className="card-body p-5">

          {/* STEP 1 */}
          {step === 1 && (
            <form onSubmit={sendOtp}>
              <label className="form-label fw-semibold">
                Mobile Number
              </label>

              <div className="input-group mb-4">
                <span className="input-group-text fw-semibold">+91</span>
                <input
                  type="tel"
                  className="form-control form-control-lg"
                  placeholder="Enter mobile number"
                  maxLength="10"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100"
                disabled={loading || mobile.length !== 10}
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form onSubmit={verifyOtp}>
              <label className="form-label fw-semibold text-center w-100">
                Enter 6-digit OTP
              </label>

              <input
                type="text"
                className="form-control form-control-lg text-center mb-4"
                style={{
                  letterSpacing: "10px",
                  fontWeight: "600",
                }}
                placeholder="______"
                maxLength="6"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />

              <button
                type="submit"
                className="btn btn-success btn-lg w-100"
                disabled={loading || otp.length !== 6}
              >
                {loading ? "Verifying..." : "Verify & Login"}
              </button>

              <div className="text-center mt-3">
                <button
                  type="button"
                  className="btn btn-link text-decoration-none"
                  onClick={() => setStep(1)}
                >
                  Change mobile number
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  </div>
);

};

export default UserOtpLogin;
