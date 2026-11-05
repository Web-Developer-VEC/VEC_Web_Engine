const express = require('express');
const general_controller = require('../../controllers/general_controllers');
const allowedtypes = require('../../models/landing/career_models');
const createRateLimiter = require('../../middlewares/ratelimiter');
const nosql = require('../../middlewares/sanitizers/nosql_injection');
const hitTracker = require('../../middlewares/hit_tracker');
const xss = require('../../middlewares/xss');

const limiter = createRateLimiter({ max: 500, windowMs: 10 * 60 * 1000 });

const router = express.Router();

router.post('/career', limiter, xss, nosql, hitTracker, general_controller(allowedtypes, 'career'));

module.exports = router;
