import React from "react";
import Button from "./Button";

const Main = () => {
  return (
    <div className="container mt-5 fade-in">
      <div className="section-block text-center">
        <h1 className="display-4 fw-bold mb-3">Welcome to Stock Prediction</h1>

        <p className="lead text-secondary mb-4 px-3">
          Forecast future stock prices with AI-powered accuracy. This platform
          uses LSTM models and advanced technical indicators like 100-day and
          200-day moving averages to assist you in making smarter investment
          decisions.
        </p>

        <Button
          text="Explore Now"
          class="btn-info btn-lg px-5 py-2 btn-glow"
          url="/dashboard"
        />
      </div>
    </div>
  );
};

export default Main;
