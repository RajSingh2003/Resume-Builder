const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Resume title is required'],
    default: 'My Resume'
  },
  template: {
    type: String,
    enum: ['modern', 'classic', 'minimal', 'creative', 'executive'],
    default: 'modern'
  },
  theme: {
    primaryColor: { type: String, default: '#2563eb' },
    fontFamily: { type: String, default: 'Inter' },
    fontSize: { type: String, default: 'medium' }
  },
  personalInfo: {
    fullName: { type: String, default: '' },
    jobTitle: { type: String, default: '' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    website: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    summary: { type: String, default: '' },
    avatar: {
      public_id: String,
      url: String
    }
  },
  education: [{
    institution: String,
    degree: String,
    field: String,
    startDate: String,
    endDate: String,
    gpa: String,
    description: String,
    current: { type: Boolean, default: false }
  }],
  experience: [{
    company: String,
    position: String,
    location: String,
    startDate: String,
    endDate: String,
    current: { type: Boolean, default: false },
    description: String,
    achievements: [String]
  }],
  skills: [{
    category: String,
    items: [String]
  }],
  projects: [{
    name: String,
    description: String,
    technologies: [String],
    link: String,
    github: String,
    startDate: String,
    endDate: String
  }],
  certifications: [{
    name: String,
    issuer: String,
    date: String,
    expiryDate: String,
    credentialId: String,
    link: String
  }],
  languages: [{
    language: String,
    proficiency: {
      type: String,
      enum: ['Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced', 'Native']
    }
  }],
  sectionOrder: {
    type: [String],
    default: ['personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages']
  },
  isPublic: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  lastModified: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

resumeSchema.pre('save', function(next) {
  this.lastModified = new Date();
  next();
});

module.exports = mongoose.model('Resume', resumeSchema);
