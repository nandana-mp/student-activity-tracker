
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../Css/ActivityList.css";

function ActivityList() {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/activities");
      setActivities(res.data);
    } catch (error) {
      console.error("Error fetching activities:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container">
      <div className="content">
        <h2 className="title">Activity List</h2>

        <table className="activity-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Activity</th>
              <th>Hours</th>
            </tr>
          </thead>

          <tbody>
            {activities.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.activity}</td>
                <td>{a.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="button"
          onClick={() => navigate("/summary")}
        >
          View Summary
        </button>
      </div>
    </div>
  );
}

export default ActivityList;