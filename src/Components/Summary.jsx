import { useEffect, useState } from "react";
import axios from "axios";
import "../Css/Summary.css";

function Summary() {
  const [summary, setSummary] = useState({});

  const fetchSummary = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/summary");
      setSummary(res.data);
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="container">
      <div className="content">
        <h2 className="title">Summary Dashboard</h2>

      <div className="card">
        Total Entries: <span className="highlight">{summary.total_entities}</span>
      </div>

      <div className="card">
        Total Hours: <span className="highlight">{summary.total_hours}</span>
      </div>

      <div className="card">
        Most Active User:{" "}
        <span className="highlight">{summary.most_active_user}</span>
      </div>
      </div>
    </div>
  );
}

export default Summary;