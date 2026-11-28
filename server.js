// Quill AI secure backend. Keep your API key on the server, never in index.html.
const express = require('express');
const OpenAI = require('openai');
const path = require('path');
require('dotenv').config();
const app = express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(path.join(__dirname, 'public')));
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
app.post('/api/chat', async (req,res) => {
  try {
    const { messages, task } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) return res.status(400).json({error:'Please send a message.'});
    const safeMessages = messages.slice(-12).map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || '').slice(0,8000)
    }));
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
      instructions: `You are Quill AI, a helpful assistant created for the Quill AI website. ${String(task || 'Answer helpfully.').slice(0,1000)}`,
      input: safeMessages
    });
    res.json({reply: response.output_text || 'I could not create a reply.'});
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'The AI service could not answer. Check the server API key and billing.'});
  }
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Quill AI running on http://localhost:${port}`));
