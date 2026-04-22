const Student = require('../models/Student');
const bcrypt = require('bcrypt');

// @desc    Get logged-in student details
// @route   GET /api/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select('-password');
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Update student course
// @route   PUT /api/update-course
// @access  Private
const updateCourse = async (req, res) => {
  try {
    const { course } = req.body;
    
    if (!course) {
      return res.status(400).json({ message: 'Course is required' });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.user.id,
      { course },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Update student password
// @route   PUT /api/update-password
// @access  Private
const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: 'Both old and new passwords are required' });
    }

    const student = await Student.findById(req.user.id);

    // Verify old password
    if (student && (await bcrypt.compare(oldPassword, student.password))) {
      // Hash new password
      const salt = await bcrypt.genSalt(10);
      student.password = await bcrypt.hash(newPassword, salt);
      
      await student.save();
      
      res.json({ message: 'Password updated successfully' });
    } else {
      res.status(400).json({ message: 'Incorrect old password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

module.exports = {
  getProfile,
  updateCourse,
  updatePassword,
};
