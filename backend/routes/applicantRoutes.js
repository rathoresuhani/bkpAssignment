const express = require('express');
const router = express.Router();
const { registerApplicant, getApplicants } = require('../controllers/applicantController');

router.post('/',registerApplicant);
router.get('/',getApplicants);
module.exports = router;