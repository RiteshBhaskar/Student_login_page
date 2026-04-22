const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    default: "", // Default to empty string or can be a specific value
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
