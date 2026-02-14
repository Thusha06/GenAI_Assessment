const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    attendance: {
      type: Number,
      required: [true, 'Attendance is required'],
      min: 0,
      max: 100,
    },
    cgpa: {
      type: Number,
      required: [true, 'CGPA is required'],
      min: 0,
      max: 10,
    },
    stress: {
      type: Number,
      required: [true, 'Stress level is required'],
      min: 1,
      max: 10,
    },
    sleep: {
      type: Number,
      required: [true, 'Sleep hours is required'],
      min: 0,
      max: 12,
    },
    assignment: {
      type: Boolean,
      default: false,
    },
    risk: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      required: true,
    },
    aiAnalysis: {
      type: String,
      required: true,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
StudentSchema.index({ userName: 1, submittedAt: -1 });
StudentSchema.index({ risk: 1 });

module.exports = mongoose.model('Student', StudentSchema);
