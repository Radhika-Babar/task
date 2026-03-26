import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  //  Auth check
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, []);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");

      console.log("API RESPONSE:", res.data); // 🔥 debug

      setTasks(res.data.data); // change if needed
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  // Add task
  const addTask = async () => {
    try {
      await API.post("/tasks", { title });
      setTitle("");
      fetchTasks();
    } catch (error) {
      console.log("Add error:", error);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        placeholder="New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          tasks.map((task) => (
            <li key={task._id}>
              {task.title}
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Dashboard;
