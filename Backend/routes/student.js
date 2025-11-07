const express = require('express');
const router = express.Router();
const Student = require('../models/student');

// Register new student
router.post('/register', validateStudent, async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      dateOfBirth,
      address,
      course
    } = req.body;

    // Check if student already exists with email
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: 'Student with this email already exists'
      });
    }

    // Create new student
    const student = new Student({
      fullName,
      email,
      phone,
      dateOfBirth,
      address,
      course
    });

    await student.save();

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: {
        studentId: student.studentId,
        name: `${student.firstName} ${student.lastName}`,
        email: student.email,
        course: student.course,
        enrollmentDate: student.enrollmentDate
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});



// // Get all students
// router.get('/', async (req, res) => {
//   try {
//     const students = await Student.find().select('-__v').sort({ createdAt: -1 });
    
//     res.json({
//       success: true,
//       count: students.length,
//       data: students
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching students',
//       error: error.message
//     });
//   }
// });

// // Get student by ID
// router.get('/:id', async (req, res) => {
//   try {
//     const student = await Student.findById(req.params.id).select('-__v');
    
//     if (!student) {
//       return res.status(404).json({
//         success: false,
//         message: 'Student not found'
//       });
//     }

//     res.json({
//       success: true,
//       data: student
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching student',
//       error: error.message
//     });
//   }
// });

// // Update student
// router.put('/:id', validateStudent, async (req, res) => {
//   try {
//     const student = await Student.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     ).select('-__v');

//     if (!student) {
//       return res.status(404).json({
//         success: false,
//         message: 'Student not found'
//       });
//     }

//     res.json({
//       success: true,
//       message: 'Student updated successfully',
//       data: student
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error updating student',
//       error: error.message
//     });
//   }
// });


// // Delete student
// router.delete('/:id', async (req, res) => {
//   try {
//     const student = await Student.findByIdAndDelete(req.params.id);

//     if (!student) {
//       return res.status(404).json({
//         success: false,
//         message: 'Student not found'
//       });
//     }

//     res.json({
//       success: true,
//       message: 'Student deleted successfully'
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error deleting student',
//       error: error.message
//     });
//   }
// });

// module.exports = router;