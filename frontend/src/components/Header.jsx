import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthProvider";
import Button from "./Button";

const Header = () => {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top shadow-sm custom-navbar">
      <div className="container-fluid">
        <Link className="navbar-brand text-info fw-bold fs-4" to="/">
          📊 Stock Predictor
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${!isCollapsed ? "show" : ""}`}
        >
          <div className="ms-auto d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">
            {isLoggedIn ? (
              <>
                <Button
                  text="Dashboard"
                  class="btn-outline-info"
                  url="/dashboard"
                />
                <button className="btn btn-danger" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Button text="Login" class="btn-outline-light" url="/login" />
                <Button text="Register" class="btn-info" url="/register" />
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
