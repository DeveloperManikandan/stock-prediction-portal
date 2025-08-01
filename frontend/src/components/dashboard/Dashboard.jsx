import { useEffect, useState } from "react";
import axiosInstance from "../../axiosInstance";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const ImageBlock = ({ src, alt }) => (
  <div className="p-3 mb-4 bg-dark rounded shadow-sm text-center">
    <img
      src={src}
      alt={alt}
      style={{ maxWidth: "100%", borderRadius: "10px" }}
      onError={() => console.error("Image failed to load:", src)}
    />
  </div>
);

const Dashboard = () => {
  const [ticker, setTicker] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [plots, setPlots] = useState({});
  const [metrics, setMetrics] = useState({ mse: null, rmse: null, r2: null });

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        await axiosInstance.get("/protected-view/");
      } catch (error) {
        console.error("Error fetching protected data:", error);
      }
    };
    fetchProtectedData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setPlots({});
    setMetrics({ mse: null, rmse: null, r2: null });

    try {
      const response = await axiosInstance.post("/predict/", { ticker });
      const backendRoot =
        import.meta.env.VITE_BACKEND_ROOT || "http://127.0.0.1:8000";

      if (response.data.error) {
        setError(response.data.error);
        setLoading(false);
        return;
      }

      setPlots({
        plot: `${backendRoot}${response.data.plot_img}`,
        ma100: `${backendRoot}${response.data.plot_100_dma}`,
        ma200: `${backendRoot}${response.data.plot_200_dma}`,
        prediction: `${backendRoot}${response.data.plot_prediction}`,
      });

      setMetrics({
        mse: response.data.mse,
        rmse: response.data.rmse,
        r2: response.data.r2,
      });
    } catch (err) {
      setError("Failed to fetch prediction. Please try again.");
      console.error("API error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 text-light">
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5 text-info">
          Stock Prediction Dashboard
        </h1>
        <p className="lead text-secondary">
          Visualize, analyze and predict your favorite stocks 📈
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-6 bg-dark bg-opacity-75 p-4 rounded shadow-lg">
          <form onSubmit={handleSubmit}>
            <label htmlFor="ticker" className="form-label text-light">
              Enter Stock Ticker (e.g., <code>AAPL</code>)
            </label>
            <input
              id="ticker"
              type="text"
              className="form-control form-control-lg mb-2 bg-dark text-light border-secondary"
              placeholder="AAPL"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              required
              disabled={loading}
              autoFocus
            />
            {error && <div className="text-danger mb-2">{error}</div>}
            <button
              type="submit"
              className="btn btn-info btn-lg w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} spin /> Please wait...
                </>
              ) : (
                "Predict"
              )}
            </button>
          </form>
        </div>
      </div>

      {plots.prediction && (
        <div className="row justify-content-center mt-5">
          <div className="col-md-10">
            <div className="row">
              <div className="col-md-6">
                <ImageBlock src={plots.plot} alt="Stock Price Plot" />
              </div>
              <div className="col-md-6">
                <ImageBlock src={plots.ma100} alt="100-day Moving Average" />
              </div>
              <div className="col-md-6">
                <ImageBlock src={plots.ma200} alt="200-day Moving Average" />
              </div>
              <div className="col-md-6">
                <ImageBlock src={plots.prediction} alt="Prediction Plot" />
              </div>
            </div>

            <div className="bg-secondary text-white p-4 rounded mt-4 shadow-sm">
              <h4 className="fw-bold mb-3">📊 Model Evaluation</h4>
              <ul className="list-unstyled">
                <li>
                  <strong>MSE:</strong> {metrics.mse.toFixed(4)}
                </li>
                <li>
                  <strong>RMSE:</strong> {metrics.rmse.toFixed(4)}
                </li>
                <li>
                  <strong>R² Score:</strong> {metrics.r2.toFixed(4)}
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
