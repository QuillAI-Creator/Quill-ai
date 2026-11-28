# Quill AI — website + installable app starter

This project gives you:
- A responsive Quill AI website.
- Chat with Quill AI and writing tools (improve, grammar, summarize, shorten, friendly, formal, translate).
- A secure Node.js backend that calls the OpenAI API. The API key stays on the server.
- PWA manifest and service worker so it can be installed from a supported browser after deployment over HTTPS.

## Important
The HTML alone cannot securely provide real AI. To make the AI work for everyone, deploy the whole project to a server and configure an OpenAI API key there. API usage may cost money. A ChatGPT subscription does not include API usage.

## Run locally
1. Install Node.js.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and add your API key.
5. Run `npm start`.
6. Open `http://localhost:3000`.

Never share your API key or put it in `index.html`.

## Deploy and install on Android
Deploy this project to a Node.js hosting provider that supports environment variables and HTTPS. Set `OPENAI_API_KEY` in the host's private environment settings. Then open your HTTPS website in Chrome on Android and choose **Install app** or **Add to Home screen**.

## Public launch checklist
Before sharing publicly, add rate limiting, abuse protection, usage limits, privacy policy, terms, and monitoring. Do not promise unlimited free AI: API calls have a cost. This starter is a prototype, not a fully moderated production service.
