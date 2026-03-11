import { useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import { motion } from "framer-motion";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function App() {

  const [vehicleCount, setVehicleCount] = useState("");
  const [speed, setSpeed] = useState("");
  const [weather, setWeather] = useState(0);
  const [time, setTime] = useState("");

  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState("");
  const [history, setHistory] = useState([]);

  const predictTraffic = async () => {

    const response = await axios.get(
      `http://127.0.0.1:8000/predict?vehicle_count=${vehicleCount}&speed=${speed}&weather=${weather}&time=${time}`
    );

    const prediction = response.data.traffic_prediction;
    const conf = response.data.confidence;

    setResult(prediction);
    setConfidence(conf);

    setHistory(prev => [
      ...prev,
      { vehicleCount, speed, result: prediction }
    ]);
  };

  const getTrafficColor = () => {
    if (result === "Low") return "#4CAF50";
    if (result === "Medium") return "#FFC107";
    if (result === "High") return "#F44336";
    return "white";
  };

  const chartData = {
    labels: ["Low", "Medium", "High"],
    datasets: [
      {
        label: "Traffic Prediction",
        data: [
          result === "Low" ? 1 : 0,
          result === "Medium" ? 1 : 0,
          result === "High" ? 1 : 0
        ],
        backgroundColor: ["#4CAF50", "#FFC107", "#F44336"]
      }
    ]
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#141e30,#243b55)",
        color: "white",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
        Traffic Flow Analyzer Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px"
        }}
      >

        {/* FORM CARD */}

        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "25px",
            borderRadius: "12px",
            backdropFilter: "blur(10px)"
          }}
        >

          <h2>Traffic Input</h2>

          <label>Vehicle Count</label>
          <input
            type="number"
            value={vehicleCount}
            onChange={(e) => setVehicleCount(e.target.value)}
            style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
          />

          <label>Speed</label>
          <input
            type="number"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
          />

          <label>Weather</label>
          <select
            value={weather}
            onChange={(e) => setWeather(e.target.value)}
            style={{ width: "100%", marginBottom: "15px", padding: "8px" }}
          >
            <option value={0}>Clear</option>
            <option value={1}>Rain</option>
          </select>

          <label>Time</label>
          <input
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{ width: "100%", marginBottom: "20px", padding: "8px" }}
          />

          <button
            onClick={predictTraffic}
            style={{
              width: "100%",
              padding: "12px",
              background: "#4CAF50",
              border: "none",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              borderRadius: "8px"
            }}
          >
            Predict Traffic
          </button>

        </div>

        {/* RESULT CARD */}

        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: "25px",
            borderRadius: "12px",
            backdropFilter: "blur(10px)"
          }}
        >

          <h2>Prediction Result</h2>

          {result && (
            <>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                style={{
                  padding: "15px",
                  borderRadius: "10px",
                  background: getTrafficColor(),
                  color: "#000",
                  fontWeight: "bold",
                  textAlign: "center",
                  marginBottom: "10px",
                  boxShadow: `0 0 20px ${getTrafficColor()}`
                }}
              >
                Traffic Level: {result}
              </motion.div>

              <div style={{ marginTop: "15px" }}>

                <p>Confidence: {confidence}%</p>

                <div
                  style={{
                    width: "100%",
                    height: "10px",
                    background: "#333",
                    borderRadius: "6px",
                    overflow: "hidden"
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 0.8 }}
                    style={{
                      height: "100%",
                      background: getTrafficColor()
                    }}
                  />
                </div>

              </div>

              <div style={{ marginTop: "20px" }}>
                <Bar data={chartData} />
              </div>

            </>
          )}

        </div>

      </div>

      {/* HISTORY */}

      {history.length > 0 && (
        <div
          style={{
            marginTop: "40px",
            background: "rgba(255,255,255,0.05)",
            padding: "20px",
            borderRadius: "12px"
          }}
        >

          <h2>Prediction History</h2>

          <ul>
            {history.map((item, index) => (
              <li key={index}>
                Vehicles: {item.vehicleCount} | Speed: {item.speed} | Result: {item.result}
              </li>
            ))}
          </ul>

        </div>
      )}

    </div>
  );
}

export default App;