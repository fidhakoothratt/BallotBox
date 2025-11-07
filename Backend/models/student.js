const mongoose = require('mongoose');
const validator = require('validator');


const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    validate: {
      validator: function(v) {
        return /^\d{10}$/.test(v);
      },
      message: 'Phone number must be 10 digits'
    }
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  course: {
    type: String,
    required: [true, 'Course selection is required'],
    enum: ['Computer Science', 'Engineering', 'Business', 'Arts', 'Medicine', 'Law']
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  studentId: {
    type: String,
    unique: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'graduated'],
    default: 'active'
  }
}, {
  timestamps: true
});


// Generate student ID before saving
studentSchema.pre('save', async function(next) {
  if (!this.studentId) {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    this.studentId = `STU${year}${randomNum}`;
  }
  next();
});


module.exports = mongoose.model('Student', studentSchema);