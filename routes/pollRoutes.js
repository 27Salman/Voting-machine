const express = require('express');
const polls = require('../controllers/pollController');
const router = express.Router();

router.post('/', polls.createPoll);
router.get('/', polls.getPolls);
router.delete('/:id', polls.deletePoll);
router.post('/:id/reset',polls.resetPoll);
router.post('/:id/:optionIndex', polls.votePoll);

module.exports = router;