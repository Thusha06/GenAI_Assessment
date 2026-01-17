import { useState } from "react";
import Login from "./Login";
import StudentDashboard from "./StudentDashboard";
import AdminDashboard from "./AdminDashboard";

function App() {
  const [role, setRole] = useState("");

  if (!role) return <Login setRole={setRole} />;
  if (role === "student") return <StudentDashboard />;
  return <AdminDashboard />;
}
export default App;
