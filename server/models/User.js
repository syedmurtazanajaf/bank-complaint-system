const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true // Email hamesha small letters mein save hogi
  },
  password: { 
    type: String, 
    required: true 
  },
  role: { 
    type: String, 
    enum: ['customer', 'bank_officer', 'sbp_admin'], 
    default: 'customer' 
  },
  // Agar role 'bank_officer' hai, toh bankName lazmi hoga
  bankName: { 
    type: String,
    default: null 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('User', UserSchema);