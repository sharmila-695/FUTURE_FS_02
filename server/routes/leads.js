const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const { authenticate } = require('../middleware/auth');
const { validateCreateLead, validateUpdateLead, validateAddNote, validatePagination, handleValidationErrors } = require('../config/validation');

// All lead routes require authentication
router.use(authenticate);

// Lead routes
router.get('/', validatePagination, handleValidationErrors, leadController.getLeads);
router.get('/stats', leadController.getStatistics);
router.get('/:id', leadController.getLead);
router.post('/', validateCreateLead, handleValidationErrors, leadController.createLead);
router.put('/:id', validateUpdateLead, handleValidationErrors, leadController.updateLead);
router.post('/:id/notes', validateAddNote, handleValidationErrors, leadController.addNote);
router.delete('/:id', leadController.deleteLead);

module.exports = router;
