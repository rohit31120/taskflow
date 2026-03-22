import { useState } from "react";
import { FiPlus, FiTrash2, FiEdit2, FiCheck } from "react-icons/fi";
import toast from "react-hot-toast";

function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React", status: "done", priority: "high" },
    { id: 2, title: "Build TaskFlow", status: "inprogress", priority: "high" },
    { id: 3, title: "Deploy to Vercel", status: "todo", priority: "medium" },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", priority: "medium" });
  const [filter, setFilter] = useState("all");

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      toast.error("Please enter a task title");
      return;
    }
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.title,
        status: "todo",
        priority: newTask.priority,
      },
    ]);
    setNewTask({ title: "", priority: "medium" });
    setShowForm(false);
    toast.success("Task added!");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    toast.success("Task deleted");
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "done" ? "todo" : "done" }
          : task,
      ),
    );
  };

  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const priorityColor = (priority) => {
    if (priority === "high") return "bg-red-100 text-red-600";
    if (priority === "medium") return "bg-yellow-100 text-yellow-600";
    return "bg-green-100 text-green-600";
  };

  const statusColor = (status) => {
    if (status === "done") return "bg-green-100 text-green-600";
    if (status === "inprogress") return "bg-blue-100 text-blue-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Tasks</h1>
            <p className="text-gray-500">Welcome back, Rohit!</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
          >
            <FiPlus /> Add Task
          </button>
        </div>

        {/* Add Task Form */}
        {showForm && (
          <form
            onSubmit={addTask}
            className="bg-white p-6 rounded-2xl shadow-sm mb-6"
          >
            <h2 className="font-semibold text-gray-700 mb-4">New Task</h2>
            <div className="flex gap-3">
              <input
                type="text"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
                placeholder="Task title..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
              />
              <select
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask({ ...newTask, priority: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
            </div>
          </form>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-gray-800">
              {tasks.length}
            </div>
            <div className="text-gray-500 text-sm">Total Tasks</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600">
              {tasks.filter((t) => t.status === "inprogress").length}
            </div>
            <div className="text-gray-500 text-sm">In Progress</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600">
              {tasks.filter((t) => t.status === "done").length}
            </div>
            <div className="text-gray-500 text-sm">Completed</div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-4">
          {["all", "todo", "inprogress", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f === "all"
                ? "All"
                : f === "inprogress"
                  ? "In Progress"
                  : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="flex flex-col gap-3">
          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl p-8 text-center text-gray-400">
              No tasks found
            </div>
          )}
          {filtered.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4"
            >
              {/* Complete toggle */}
              <button
                onClick={() => toggleStatus(task.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition ${
                  task.status === "done"
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-gray-300 hover:border-green-500"
                }`}
              >
                {task.status === "done" && <FiCheck size={12} />}
              </button>

              {/* Title */}
              <span
                className={`flex-1 font-medium ${
                  task.status === "done"
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {task.title}
              </span>

              {/* Priority badge */}
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColor(task.priority)}`}
              >
                {task.priority}
              </span>

              {/* Status badge */}
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor(task.status)}`}
              >
                {task.status === "inprogress" ? "In Progress" : task.status}
              </span>

              {/* Delete */}
              <button
                onClick={() => deleteTask(task.id)}
                className="text-gray-400 hover:text-red-500 transition"
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
