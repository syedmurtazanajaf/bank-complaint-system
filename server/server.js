const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

// 1. Pehle Config load karein
dotenv.config();

// 2. Phir Routes import karein
const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');

// 3. AB 'app' ko initialize karein (Yeh line upar honi chahiye)
const app = express(); 

// 4. Middlewares
app.use(express.json());
app.use(cors());

// 5. Routes ka istemal (Yeh 'app' initialization ke BAAD aayenge)
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

// 6. MongoDB Connection aur Server Listen
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));