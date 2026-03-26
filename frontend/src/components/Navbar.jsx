import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");   // 🧹 remove JWT
    alert("Logged out successfully");
    navigate("/login");                 // 🔁 redirect to login
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;