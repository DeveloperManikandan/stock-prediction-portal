import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegistration = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/register/",
        { username, email, password }
      );
      console.log("response.data==>", response.data);
      setErrors({});
      setSuccess(true);
      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      setSuccess(false);
      setErrors(error.response?.data || { detail: "Something went wrong" });
      console.error("Registration error: ", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 fade-in">
      <div className="row justify-content-center">
        <div className="col-md-6 bg-light-dark p-5 rounded shadow-lg">
          <h3 className="text-center text-light mb-4">📝 Create an Account</h3>

          <form onSubmit={handleRegistration}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control form-control-lg bg-dark text-light border-secondary"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              {errors.username && (
                <div className="text-danger mt-1 small">{errors.username}</div>
              )}
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control form-control-lg bg-dark text-light border-secondary"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <div className="text-danger mt-1 small">{errors.email}</div>
              )}
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control form-control-lg bg-dark text-light border-secondary"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <div className="text-danger mt-1 small">{errors.password}</div>
              )}
            </div>

            {success && (
              <div className="alert alert-success text-center">
                ✅ Registration successful! You can now log in.
              </div>
            )}
            {errors.detail && (
              <div className="alert alert-danger text-center">
                {errors.detail}
              </div>
            )}

            <div className="d-grid mt-4">
              <button
                type="submit"
                className="btn btn-info btn-lg btn-glow"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FontAwesomeIcon icon={faSpinner} spin /> Please wait...
                  </>
                ) : (
                  "Register"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
