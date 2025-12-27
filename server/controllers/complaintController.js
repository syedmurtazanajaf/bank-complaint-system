const Complaint = require('../models/Complaint');

// 1. Complaint file karne ka function
const fileComplaint = async (req, res) => {
    try {
        const { userId, type, description, bankName, priority } = req.body;
        const complaintId = "COMP-" + Math.floor(1000 + Math.random() * 9000);

        const newComplaint = new Complaint({
            complaintId,
            user: userId,
            type,
            description,
            bankName,
            priority
        });

        await newComplaint.save();
        res.status(201).json({ msg: "Complaint filed successfully!", complaintId });
    } catch (err) {
        console.error("SERVER ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// 2. User ki complaints dikhane ka function
const getUserComplaints = async (req, res) => {
    try {
        const { userId } = req.params;
        const complaints = await Complaint.find({ user: userId });
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Saari complaints dekhne ke liye (For Admin)
const getAllComplaints = async (req, res) => {
    try {
        
        const complaints = await Complaint.find().populate('user', 'name email');
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Status update karne ke liye (For Admin and Bank Officer)
const updateComplaintStatus = async (req, res) => {
    try {
        const { id } = req.params; // Yeh MongoDB ki _id hai
        const { status } = req.body;

        console.log("Updating ID:", id, "New Status:", status); // Terminal mein check karne ke liye

        const updated = await Complaint.findByIdAndUpdate(
            id, 
            { status: status }, 
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ msg: "Complaint not found" });
        }

        res.status(200).json(updated);
    } catch (err) {
        console.error("Error updating status:", err.message);
        res.status(500).json({ error: err.message });
    }
};

// Module exports mein isay lazmi add karein
module.exports = {
    fileComplaint,
    getUserComplaints,
    getAllComplaints,
    updateComplaintStatus // <--- Yeh add karein
};
