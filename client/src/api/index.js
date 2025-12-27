import axios from "axios";

const API = axios.create({baseURL: 'http://localhost:5000/api'});

export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (userData) => API.post('/auth/login', userData);
export const fileComplaint = (complaintData) => API.post('/complaints/file', complaintData);
export const getAllComplaints = () => API.get('/complaints/all');
export const updateComplaintStatus = (id, status) => API.put(`/complaints/status/${id}`, { status });
