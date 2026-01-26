const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAllUsers);

// --- Routes จัดการเกณฑ์การประเมิน ---
router.get('/topics', userController.getTopics);
router.post('/topics', userController.createTopic);
router.post('/topics/delete', userController.deleteTopic);
router.post('/indicators', userController.createIndicator);
router.post('/indicators/delete', userController.deleteIndicator);
// --------------------------------

router.get('/stats', userController.getStats);
router.get('/settings', userController.getSettings);
router.post('/settings', userController.updateSettings);

router.post('/create', userController.createUser);
router.post('/submit-assessment', userController.submitAssessment);
router.post('/submit-evaluation', userController.submitEvaluation);
router.put('/profile', userController.updateProfile);
router.post('/delete', userController.deleteUser);
router.post('/reset-password', userController.resetPassword);

module.exports = router;