
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({
        error: "Please enter a message"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: message
    });

    return res.status(200).json({
      reply: response.output_text
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Quill AI had a problem. Please try again."
    });
  }
};
