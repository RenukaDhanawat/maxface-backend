const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: message
    });

    res.json({
      reply: completion.output[0].content[0].text
    });

  } catch (error) {
    console.error("❌ FULL ERROR:", error);
    res.status(500).json({
      reply: "AI error - check server logs"
    });
  }
});

module.exports = router;