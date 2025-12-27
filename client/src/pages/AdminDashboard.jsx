import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [allComplaints, setAllComplaints] = useState([]);

  // Complaints fetch karne ka function
  const fetchAll = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/complaints/all");
      setAllComplaints(data);
    } catch (err) {
      console.error("Fetch Error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Status update karne ka function
  const handleStatusChange = async (id, newStatus) => {
    // confirmation console
    console.log("Updating ID:", id, "to status:", newStatus);

    try {
      const response = await axios.put(`http://localhost:5000/api/complaints/status/${id}`, {
        status: newStatus,
      });

      if (response.status === 200) {
        alert(`Status updated to ${newStatus}`);
        fetchAll(); // List refresh
      }
    } catch (err) {
      // Is console se aapko asli masla pata chalega (e.g. 404 ya 500)
      console.error("Update failed detailed error:", err.response || err);
      alert(`Error: ${err.response?.data?.error || "Failed to update status"}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-red-700">
          SBP Admin Panel - All Complaints
        </h1>
        <button 
          onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
          className="bg-gray-800 text-white px-4 py-2 rounded shadow hover:bg-black transition"
        >
          Logout
        </button>
      </div>

      <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-4 border">ID</th>
              <th className="p-4 border">User</th>
              <th className="p-4 border">Bank Name</th>
              <th className="p-4 border">Type</th>
              <th className="p-4 border">Action (Status)</th>
            </tr>
          </thead>
          <tbody>
            {allComplaints.map((c) => (
              <tr key={c._id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 font-mono text-xs border bg-gray-50">{c.complaintId}</td>
                <td className="p-4 border">{c.user?.name || "N/A"}</td>
                <td className="p-4 border font-semibold">{c.bankName}</td>
                <td className="p-4 border">{c.type}</td>
                <td className="p-4 border">
                  <select
                    value={c.status}
                    onChange={(e) => handleStatusChange(c._id, e.target.value)}
                    className={`p-2 rounded border font-bold text-sm focus:ring-2 focus:ring-red-400 outline-none cursor-pointer ${
                      c.status === "Resolved" ? "bg-green-100 text-green-700 border-green-300" : 
                      c.status === "Pending" ? "bg-yellow-100 text-yellow-700 border-yellow-300" : 
                      c.status === "Rejected" ? "bg-red-100 text-red-700 border-red-300" :
                      "bg-blue-100 text-blue-700 border-blue-300"
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {allComplaints.length === 0 && (
            <div className="p-10 text-center text-gray-500 italic">No complaints filed yet.</div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;