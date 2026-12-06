const generateContent = require('../service/service_ai.js');

const getReview = async (req, res) => {
  try {
    const prompt = req.body.code;
    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    const response = await generateContent(prompt);
// console.log(response) ;
  if (!response) {
      return res.status(500).json({ message: 'Error generating content' });
    }

    res.send({ response });
  } catch (error) {
    console.error('AI controller error:', error);
    res.status(502).json({
      code: 'AI_SERVICE_UNAVAILABLE',
      message: 'AI review is unavailable right now. Please try again later.',
    });
  }
};

module.exports = { getReview };
