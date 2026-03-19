const OpenAI = require('openai');

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

exports.chat = async (req, res) => {
  try {
    const { message } = req.body
    const msg = message.toLowerCase()

    let reply = ''

    if (msg.includes('appointment') || msg.includes('book')) {
      reply = 'You can book an appointment online at our website or call us at +91 99804 77725. We are available Mon-Sat 9AM-8PM at Kasturi Nagar, Bangalore.'
    } else if (msg.includes('implant')) {
      reply = 'We offer advanced dental implants — Basic to Full Mouth Rehabilitation. Dr. B Srinivas Rao is a certified implantologist trained at Branemark Osseointegration Center, Sweden. Call +91 99804 77725 for a consultation.'
    } else if (msg.includes('pain') || msg.includes('toothache') || msg.includes('tooth pain')) {
      reply = 'Tooth pain can be caused by decay, infection, or gum disease. Please visit us immediately at Kasturi Nagar, Bangalore for an examination. Call +91 99804 77725 for emergency care.'
    } else if (msg.includes('cost') || msg.includes('price') || msg.includes('fee')) {
      reply = 'Treatment costs vary based on your specific needs. We offer transparent pricing and EMI options. Please visit us or call +91 99804 77725 for a free consultation and personalized quote.'
    } else if (msg.includes('root canal') || msg.includes('rct')) {
      reply = 'We perform pain-free root canal treatments using advanced rotary endodontics — usually completed in 1-2 sittings. Call +91 99804 77725 to book your appointment.'
    } else if (msg.includes('timing') || msg.includes('hours') || msg.includes('open')) {
      reply = 'Maxface Dental Clinic is open Monday to Saturday, 9AM to 8PM. Sunday is for emergencies only. We are located at Kasturi Nagar, East Bangalore - 560043.'
    } else if (msg.includes('address') || msg.includes('location') || msg.includes('where')) {
      reply = 'We are located at Reg No 14/268A, 1st Floor, RS Arcade, 2nd Main Road, Kasturi Nagar, East of NGEF Layout, Bangalore - 560043. Call +91 99804 77725 for directions.'
    } else if (msg.includes('doctor') || msg.includes('specialist')) {
      reply = 'Our team is led by Dr. B Srinivas Rao — Maxillofacial Prosthodontist & Implantologist, trained at Branemark Center, Sweden. We also have specialists in Periodontics, Oral Surgery, and Orthodontics.'
    } else if (msg.includes('whitening') || msg.includes('whiten')) {
      reply = 'We offer professional teeth whitening that can brighten your smile by several shades in a single session. Safe, effective and supervised by our specialists. Call +91 99804 77725 to book.'
    } else if (msg.includes('braces') || msg.includes('aligner')) {
      reply = 'We offer metal braces, ceramic braces and invisible aligners for teeth straightening. Treatment duration varies from 6-18 months. Book a consultation at +91 99804 77725.'
    } else if (msg.includes('hi') || msg.includes('hello') || msg.includes('hey')) {
      reply = 'Hello! Welcome to Maxface Dental Clinic 😊 I am here to help you with any dental questions, treatment information, or appointment booking. How can I assist you today?'
    } else {
      reply = 'Thank you for your question! For the most accurate advice, I recommend consulting directly with Dr. B Srinivas Rao at Maxface Dental Clinic. Call us at +91 99804 77725 or visit us at Kasturi Nagar, Bangalore. We are happy to help!'
    }

    res.json({ success:true, reply })
  } catch (error) {
    res.status(500).json({ success:false, reply:'Sorry, please call us at +91 99804 77725.' })
  }
}
 