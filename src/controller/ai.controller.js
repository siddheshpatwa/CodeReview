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
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = { getReview };
