// import "./App.css";
import { Routes, Route } from "react-router-dom";
import JobStatusDashboard from "./pages/JobsSiteDashboard";
import JobsCategoryItem from "./pages/JobsCategoryItem";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#F4F5F6",
        minHeight: "100vh",
      }}
    >
      <Routes>
        <Route path="/" element={<JobStatusDashboard />} />
        <Route path="/jobs/" element={<JobsCategoryItem />} />
        <Route path="/jobs/:id" element={<JobsCategoryItem />} />
      </Routes>
    </div>
  );
}

export default App;
