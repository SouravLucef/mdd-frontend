import React, { useState } from "react";
import Plot from "react-plotly.js";


function UploadPredict() {
  const [file, setFile] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [selectedChannel, setSelectedChannel] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!file || !patientName || !age) {
      setError("Please fill in all fields and upload a .edf file.");
      return;
    }

    setLoading(true);
    setResults(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("name", patientName);
    formData.append("age", age);

    try {
      const response = await fetch("https://mdd-backend-5dg0.onrender.com/api/predict/", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await response.json();
      if (response.ok) {
        setResults(data);
        const firstChannel = Object.keys(data.eeg_plot_data)[0];
        setSelectedChannel(firstChannel);

        const avg_prediction =
        (Number(data.knn.result === "MDD") +
        Number(data.lstm.result === "MDD") +
        Number(data.cnn.result === "MDD")) / 3;

        const final_result = avg_prediction >= 0.5 ? "MDD" : "Healthy";
        data.final_prediction = final_result;
      } else {
        setError(data.error || "Prediction failed.");
      }
    } catch (err) {
      setError("Server error. Check connection or backend status.");
    }

    setLoading(false);
  };

  const handleReset = () => {
    setFile(null);
    setPatientName("");
    setAge("");
    setResults(null);
    setError("");
    setLoading(false);
    setSelectedChannel(null);
    document.getElementById("fileInput").value = "";
  };

  return (
    <div className="content-box">
      <h3 className="mb-4 text-center">EEG File Upload & Prediction</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Patient Name</label>
          <input
            type="text"
            className="form-control"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            className="form-control"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Upload EEG (.edf)</label>
          <input
            type="file"
            accept=".edf"
            className="form-control"
            id="fileInput"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </div>

        <div className="text-center mb-3">
          <button type="submit" className="btn btn-primary me-3" disabled={loading}>
            Predict
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {loading && <div className="mt-4 text-center text-muted fs-5">⏳ Predicting... Please wait.</div>}

      {error && (
        <div className="alert alert-danger mt-4 fs-5" role="alert">
          {error}
        </div>
      )}

      {results && (
        <>
          <div className="mt-4 text-center">
            <h4 className="mb-3">🧠 Prediction Results</h4>
            <div className="mt-4 text-center">
              <h2 className={`fw-bold ${results.final_prediction === "MDD" ? "text-danger" : "text-success"}`}>
                {results.final_prediction === "MDD"
                  ? "⚠️ Person with Major Depressive Disorder"
                  : "✅ Healthy Person"}
              </h2>
            </div>

          </div>

          <div className="mt-5 ">
            <h5 className="mb-3 text-center">📈 EEG Channel Visualization (First 5 Seconds)</h5>

            <div className="mb-3">
              <label className="form-label"><strong>Select Channel:</strong></label>
              <select
                className="form-select"
                value={selectedChannel}
                onChange={(e) => setSelectedChannel(e.target.value)}
              >
                {Object.keys(results.eeg_plot_data).map((ch) => (
                  <option key={ch} value={ch}>{ch}</option>
                ))}
              </select>
            </div>

            <div className="d-flex justify-content-center">
              <div style={{ width: "100%", maxWidth: "900px" }}>
                <Plot
                  data={[
                    {
                      x: results.times,
                      y: results.eeg_plot_data[selectedChannel],
                      type: 'scatter',
                      mode: 'lines',
                      name: selectedChannel,
                      line: { color: '#007bff' },
                    }
                  ]}
                  layout={{
                    title: `${selectedChannel} - EEG Signal`,
                    xaxis: { title: 'Time (s)' },
                    yaxis: { title: 'Amplitude (µV)' },
                    height: 500,
                    margin: { l: 60, r: 30, t: 50, b: 50 }
                  }}
                  config={{ responsive: true }}
                />
              </div>
            </div>
          </div>
        </>
      )
    }

    </div>

  );
}

export default UploadPredict;
