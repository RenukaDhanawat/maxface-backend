const express = require('express');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;
    const msg = message.toLowerCase();

    let reply = "";

    if (msg.includes("implant")) {
      reply = "Dental implants at MaxFace start from ₹25,000. Exact cost depends on case. Would you like to book a consultation?";
    } 
    else if (msg.includes("appointment") || msg.includes("book")) {
      reply = "You can book an appointment directly from our website or call +91 99804 77725.";
    } 
    else if (msg.includes("tooth pain") || msg.includes("pain")) {
      reply = "Tooth pain can be due to cavity or infection. We recommend visiting the clinic for proper diagnosis.";
    } 
    else if (msg.includes("timing") || msg.includes("open")) {
      reply = "We are open from 10 AM to 8 PM, Monday to Saturday.";
    } 
    else {
      reply = "I'm here to help with dental treatments, appointments, and pricing. How can I assist you?";
    }

    res.json({ reply });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "Something went wrong. Please call +91 99804 77725."
    });
  }
});

module.exports = router;