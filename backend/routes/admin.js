const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers, toggleUserStatus, deleteUser, getAllResumes } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getAllUsers);
router.put('/users/:id/toggle-status', toggleUserStatus);
router.delete('/users/:id', deleteUser);
router.get('/resumes', getAllResumes);

module.exports = router;
