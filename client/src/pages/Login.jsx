import React, { useState } from 'react';
import { loginUser } from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await loginUser(formData);
            localStorage.setItem('token', data.token);
            localStorage.setItem('userId', data.user.id);
            localStorage.setItem('userName', data.user.name);
            localStorage.setItem('userRole', data.user.role);

            alert("Login Successful!");
           
            if (data.user.role === 'sbp_admin') {
            navigate('/admin');
        } else if (data.user.role === 'bank_officer') {
            navigate('/bank-dashboard'); // Yeh hum agay banayenge
        } else {
            navigate('/dashboard');
        }


        } catch (err) {
            alert("Login Failed: " + (err.response?.data?.msg || "Server Error"));
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-lg w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-green-600">Login to Bank</h2>
                <input 
                    type="email" placeholder="Email Address" 
                    className="w-full p-2 mb-4 border rounded focus:outline-none focus:border-green-500"
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    required
                />
                <input 
                    type="password" placeholder="Password" 
                    className="w-full p-2 mb-6 border rounded focus:outline-none focus:border-green-500"
                    onChange={(e) => setFormData({...formData, password: e.target.value})} 
                    required
                />
                <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 transition">
                    Sign In
                </button>
                <p className="mt-4 text-sm text-center">
                    Don't have an account? <span className="text-blue-500 cursor-pointer" onClick={() => navigate('/register')}>Register</span>
                </p>
            </form>
        </div>
    );
};

export default Login;