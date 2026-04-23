const express = require('express')
const router  = express.Router()
const {
  createResume, getMyResumes, getResume,
  updateResume, deleteResume, duplicateResume, getPublicResume,
} = require('../controllers/resumeController')
const { protect } = require('../middleware/auth')

// Public route
router.get('/public/:id', getPublicResume)

// Protected routes
router.use(protect)
router.get('/',                 getMyResumes)
router.post('/',                createResume)
router.get('/:id',              getResume)
router.put('/:id',              updateResume)
router.delete('/:id',           deleteResume)
router.post('/:id/duplicate',   duplicateResume)

module.exports = router
