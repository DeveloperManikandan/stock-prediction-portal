import React from "react";
import { Link } from "react-router-dom";

const Button = ({
  text,
  url,
  class: className = "btn-primary",
  onClick = null,
  type = "button",
  isExternal = false,
  icon = null,
}) => {
  if (isExternal) {
    return (
      <a
        href={url}
        className={`btn ${className}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {icon && <span className="me-2">{icon}</span>}
        {text}
      </a>
    );
  }

  return onClick ? (
    <button className={`btn ${className}`} onClick={onClick} type={type}>
      {icon && <span className="me-2">{icon}</span>}
      {text}
    </button>
  ) : (
    <Link className={`btn ${className}`} to={url}>
      {icon && <span className="me-2">{icon}</span>}
      {text}
    </Link>
  );
};

export default Button;
