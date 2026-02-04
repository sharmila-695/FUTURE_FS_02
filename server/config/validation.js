// Input Validation Rules
const { body, query, validationResult } = require('express-validator');

// Auth validation
exports.validateRegister = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must contain uppercase, lowercase, and number'),
  body('role')
    .optional()
    .isIn(['user', 'admin']).withMessage('Invalid role')
];

exports.validateLogin = [
  body('email')
    .trim()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
];

// Lead validation
exports.validateCreateLead = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .matches(/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/).withMessage('Invalid phone number'),
  body('company')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Company must be less than 100 characters'),
  body('source')
    .optional()
    .isIn(['website', 'email', 'phone', 'referral', 'social_media', 'other']).withMessage('Invalid source'),
  body('budget')
    .optional()
    .isInt({ min: 0 }).withMessage('Budget must be a positive number')
];

exports.validateUpdateLead = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  body('phone')
    .optional()
    .trim()
    .matches(/^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/).withMessage('Invalid phone number'),
  body('company')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Company must be less than 100 characters'),
  body('source')
    .optional()
    .isIn(['website', 'email', 'phone', 'referral', 'social_media', 'other']).withMessage('Invalid source'),
  body('status')
    .optional()
    .isIn(['new', 'contacted', 'qualified', 'proposal_sent', 'converted', 'lost']).withMessage('Invalid status'),
  body('budget')
    .optional()
    .isInt({ min: 0 }).withMessage('Budget must be a positive number'),
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array')
];

exports.validateAddNote = [
  body('content')
    .trim()
    .notEmpty().withMessage('Note content is required')
    .isLength({ min: 1, max: 5000 }).withMessage('Note must be between 1 and 5000 characters')
];

// Pagination validation
exports.validatePagination = [
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be at least 1')
];

// Validation result handler
exports.handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};
