import React, { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  

  useEffect(() => {
    fetch("https://mdd-backend-5dg0.onrender.com/api/history", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setHistory(data);
        }
      })
      .catch(() => setError("Unable to fetch history. Server might be down."));
  }, []);


  const downloadCSV = () => {
    if (!history.length) return;

    const headers = [
      "Patient Name",
      "Age",
      "Filename",
      "MODEL 1",
      "MODEL 2",
      "MODEL 3",
      "Timestamp",
    ];

    const rows = history.map((row) => [
      row.patient_name,
      row.age,
      row.filename,
      row.knn.result,
      row.lstm.result,
      row.cnn.result,
      row.timestamp,
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      headers.join(",") +
      "\n" +
      rows.map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "prediction_history.csv");
    document.body.appendChild(link); // Required for Firefox
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="content-box">
      <h3 className="mb-4 text-center">📜 Prediction History</h3>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {history.length === 0 && !error && (
        <div className="alert alert-info">No history available yet.</div>
      )}

      {history.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead className="table-light">
              <tr>
                <th>Patient Name</th>
                <th>Age</th>
                <th>📁 File</th>
                <th>🧠 MODEL 1</th>
                <th>🧠 MODEL 2</th>
                <th>🧠 MODEL 3</th>
                <th>🕒 Date</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry, i) => (
                <tr key={i}>
                  <td>{entry.patient_name}</td>
                  <td>{entry.age}</td>
                  <td>{entry.filename}</td>
                  <td>{entry.knn.result} </td>
                  <td>{entry.lstm.result}</td>
                  <td>{entry.cnn.result}</td>
                  <td>{entry.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-center mb-3">
            <button className="btn btn-success" onClick={downloadCSV}>
              ⬇️ Download History
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default History;
