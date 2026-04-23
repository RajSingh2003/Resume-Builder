const Resume = require('../models/Resume')

/* ── Helpers ───────────────────────────────────────────────────────────── */
const ALLOWED_UPDATE_FIELDS = [
  'title', 'template', 'theme', 'personalInfo',
  'education', 'experience', 'skills', 'projects',
  'certifications', 'languages', 'sectionOrder', 'isPublic',
]

/* ── Controllers ───────────────────────────────────────────────────────── */

exports.createResume = async (req, res) => {
  try {
    const resume = await Resume.create({
      user:        req.user.id,
      title:       req.body.title || 'Untitled Resume',
      template:    req.body.template || 'modern',
      personalInfo: {
        fullName: req.user.name,
        email:    req.user.email,
      },
    })
    res.status(201).json({ success: true, resume })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

exports.getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user.id })
      .select('title template lastModified createdAt personalInfo.fullName personalInfo.jobTitle')
      .sort('-lastModified')
    res.json({ success: true, count: resumes.length, resumes })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found.' })
    res.json({ success: true, resume })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

exports.updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found.' })

    ALLOWED_UPDATE_FIELDS.forEach(field => {
      if (req.body[field] !== undefined) resume[field] = req.body[field]
    })

    await resume.save()
    res.json({ success: true, resume })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

exports.deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found.' })
    res.json({ success: true, message: 'Resume deleted.' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

exports.duplicateResume = async (req, res) => {
  try {
    const original = await Resume.findOne({ _id: req.params.id, user: req.user.id })
    if (!original) return res.status(404).json({ success: false, message: 'Resume not found.' })

    const data = original.toObject()
    delete data._id
    delete data.__v
    data.title        = `${original.title} (Copy)`
    data.createdAt    = new Date()
    data.lastModified = new Date()

    const newResume = await Resume.create(data)
    res.status(201).json({ success: true, resume: newResume })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}

exports.getPublicResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, isPublic: true })
    if (!resume) return res.status(404).json({ success: false, message: 'Resume not found.' })
    resume.views += 1
    await resume.save()
    res.json({ success: true, resume })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
}
