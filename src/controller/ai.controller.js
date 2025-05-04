// const service_ai = require('./../service/service_ai.js');

// const getResponse = async (req, res) => {
//   try {
//     const prompt = req.query.prompt;
//     if (!prompt) {
//       return res.status(400).json({ message: 'Prompt is required' });
//     }

//     const response = await service_ai.generateContent(prompt);

//     if (!response) {
//       return res.status(500).json({ message: 'Error generating content' });
//     }

//     res.send({ response });
//   } catch (error) {
//     console.error('AI controller error:', error);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// module.exports ={getResponse};
const generateContent = require('../service/service_ai.js');

const getResponse = async (req, res) => {
  try {
    const prompt = req.query.prompt;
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

module.exports = { getResponse };
