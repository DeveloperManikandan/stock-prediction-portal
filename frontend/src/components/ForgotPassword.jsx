import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      // Replace with your backend endpoint for forgot password
      await axios.post("http://127.0.0.1:8000/api/v1/password-reset/", {
        email,
      });
      setSuccessMsg(
        "If this email is registered, a password reset link has been sent."
      );
      setEmail("");
    } catch (error) {
      console.error("Password reset error:", error);
      setErrorMsg("Failed to send reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 bg-light-dark p-5 rounded shadow fade-in">
          <h3 className="text-light text-center mb-4">🔑 Forgot Password</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control form-control-lg bg-dark text-light border-secondary"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            {successMsg && (
              <div className="alert alert-success py-2 text-center">
                {successMsg}
              </div>
            )}
            {errorMsg && (
              <div className="alert alert-danger py-2 text-center">
                {errorMsg}
              </div>
            )}

            <div className="d-grid gap-2 mt-4">
              <button
                type="submit"
                className="btn btn-info btn-lg btn-glow"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FontAwesomeIcon icon={faSpinner} spin /> Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
