import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../Css/ActivityForm.css";

function AddActivity() {
  const [name, setName] = useState("");
  const [activity, setActivity] = useState("");
  const [hours, setHours] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !activity || !hours) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/activities", {
        name,
        activity,
        hours: Number(hours),
      });

      alert("Activity added successfully!");
    } catch (error) {
      console.error("Error adding activity:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="container">
      <div className="form-box">
        <h2 className="title">Add Activity</h2>

        <form onSubmit={handleSubmit}>
          <label>Name :</label>
          <input
            className="input"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Activity :</label>
          <input
            className="input"
            placeholder="Enter Activity"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          />

          <label>Hours :</label>
          <input
            className="input"
            placeholder="Enter Hours"
            type="number"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />

          <button className="button" type="submit">
            Add
          </button>
        </form>

        {/* 👇 LINK TO ACTIVITY LIST */}
        <div className="link" style={{ marginTop: "15px" }}>
          <Link to="/activitylist">View Activity List</Link>
        </div>
      </div>
    </div>
  );
}

export default AddActivity;