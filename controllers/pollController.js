const Poll = require('../models/Poll');

// create
exports.createPoll = async (req, res) => {
  try {
    const { question, options } = req.body;
    if (!question || !options || !Array.isArray(options) || options.length < 2)
      return res.status(400).json({ error: 'Provide question and at least 2 options' });

    const poll = new Poll({ question, options });
    await poll.save();
    res.json(poll);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// list
exports.getPolls = async (req, res) => {
  try {
    const polls = await Poll.find().sort({ createdAt: -1 });
    res.json(polls);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// vote
exports.votePoll = async (req, res) => {
  try {
    const { id, optionIndex } = req.params;
    const poll = await Poll.findById(id);
    if (!poll) return res.status(404).json({ error: 'Poll not found' });

    const idx = parseInt(optionIndex, 10);
    if (isNaN(idx) || idx < 0 || idx >= poll.options.length)
      return res.status(400).json({ error: 'Invalid option' });

    poll.options[idx].votes = (poll.options[idx].votes || 0) + 1;
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// reset
exports.resetPoll = async (req, res) => {
  try {
    const { id } = req.params;
    const poll = await Poll.findById(id);
    if (!poll) return res.status(404).json({ error: 'Poll not found' });

    poll.options.forEach(opt => opt.votes = 0);
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// delete
exports.deletePoll = async (req, res) => {
  try {
    const { id } = req.params;
    await Poll.findByIdAndDelete(id);
    res.json({ message: 'Poll deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
