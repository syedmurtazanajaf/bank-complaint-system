import React, { useState, useEffect } from 'react';
import { fileComplaint } from '../api';
import axios from 'axios'; // List fetch karne ke liye
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const userName = localStorage.getItem('userName');
    const userId = localStorage.getItem('userId');
    const [complaints, setComplaints] = useState([]);

    const [formData, setFormData] = useState({
        type: '', bankName: '', description: '', priority: 'Medium'
    });

    // 1. Complaints fetch karne ka function
    const fetchComplaints = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/complaints/user/${userId}`);
            setComplaints(data);
        } catch (err) {
            console.error("Error fetching complaints");
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await fileComplaint({ ...formData, userId });
            alert("Complaint filed!");
            setFormData({ type: '', bankName: '', description: '', priority: 'Medium' });
            fetchComplaints(); // List refresh karein
        } catch (err) {
            alert("Error filing complaint");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <nav className="bg-blue-600 text-white p-4 flex justify-between rounded shadow-md mb-6">
                <h1 className="text-xl font-bold">Banking Support</h1>
                <button onClick={handleLogout} className="bg-red-500 px-4 py-1 rounded">Logout</button>
            </nav>

            <div className="max-w-4xl mx-auto">
                {/* Welcome Message */}
                <h2 className="text-2xl mb-4">Hello, <b>{userName}</b>!</h2>

                {/* Form Section */}
                <div className="bg-white p-6 rounded shadow-md mb-8">
                    <h3 className="text-lg font-bold mb-4">File a Complaint</h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
                        <input type="text" placeholder="Bank Name" className="border p-2 rounded" value={formData.bankName} onChange={(e) => setFormData({...formData, bankName: e.target.value})} required />
                        <input type="text" placeholder="Issue Type (e.g. ATM)" className="border p-2 rounded" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} required />
                        <textarea placeholder="Description" className="border p-2 rounded" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required></textarea>
                        <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Submit</button>
                    </form>
                </div>

                {/* List Section */}
                <div className="bg-white p-6 rounded shadow-md">
                    <h3 className="text-lg font-bold mb-4">Your Complaints</h3>
                    {complaints.length === 0 ? <p>No complaints found.</p> : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-2">ID</th>
                                    <th className="p-2">Bank</th>
                                    <th className="p-2">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {complaints.map((c) => (
                                    <tr key={c._id} className="border-b hover:bg-gray-50">
                                        <td className="p-2 text-sm">{c.complaintId}</td>
                                        <td className="p-2">{c.bankName}</td>
                                        <td className="p-2">
                                            <span className={`px-2 py-1 rounded text-xs ${c.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;