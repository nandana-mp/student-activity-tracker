import { Routes, Route } from "react-router-dom";

import AddActivity from "./Components/ActivityForm";
import ActivityList from "./Components/ActivityList";
import Summary from "./Components/Summary"; 

function App() {
  return (
    <Routes>

      <Route path="/" element={<AddActivity />} />

      <Route path="/activitylist" element={<ActivityList />} />

      <Route path="/summary" element={<Summary />} />

    </Routes>
  );
}

export default App;