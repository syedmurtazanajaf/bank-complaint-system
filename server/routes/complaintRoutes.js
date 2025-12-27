const express = require('express');
const router = express.Router();

// Controller se functions import karein
const { fileComplaint, getUserComplaints, getAllComplaints, updateComplaintStatus } = require('../controllers/complaintController');

// Route 1: Complaint file karna (POST)
router.post('/file', fileComplaint);

// Route 2: User ki list dikhana (GET) - Yeh line 7 ya 8 hogi
router.get('/user/:userId', getUserComplaints); 

router.get('/all', getAllComplaints);

// Yeh sahi format hai:
router.put('/status/:id', updateComplaintStatus);

module.exports = router;