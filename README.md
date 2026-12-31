# Deadline Tracker

A web app that turns photos of assignment sheets, notices, timetables, and posters into an organized deadline list. Ask the assistant questions about upcoming work.

## Features
- Upload or drag-and-drop a notice image.
- Extract dated tasks with Google Gemini vision.
- Validate and normalize AI-generated deadline records.
- Sort deadlines by date and highlight overdue and urgent items.
- Save deadlines in browser local storage.
- Ask questions using the current deadline list as context.
- Responsive, keyboard-accessible interface.
- Health endpoint and automated API validation tests.

## Stack
- Node.js 18+ and Express 4
- Vanilla HTML, CSS, and JavaScript
- Google Gemini API (`gemini-2.5-flash` by default)

## Quick start
1. Install Node.js 18 or newer.
2. Clone the repository and install dependencies:
```bash
git clone https://github.com/parshuthebad/Deadline-Tracker.git
cd Deadline-Tracker
npm install
```
3. Copy `.env.example` to `.env` and add your own Google AI Studio key:
```env
GEMINI_API_KEY=your_google_ai_studio_key
GEMINI_MODEL=gemini-2.5-flash
PORT=3000
```
Get a key from [Google AI Studio](https://aistudio.google.com/apikey). Never commit `.env`.
4. Start the app:
```bash
npm start
```
5. Open http://localhost:3000.

## Tests
The tests use Node's built-in test runner and do not require a Gemini key:
```bash
npm test
```
They cover the health endpoint, required image validation, supported image types, and chat input validation. They do not make a paid Gemini request.

## API
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health and model configuration status |
| POST | `/api/extract` | Extract deadlines from a base64 image |
| POST | `/api/chat` | Answer a question using supplied deadline context |

### Extract request
```json
{
  "image": "BASE64_IMAGE_WITHOUT_DATA_URL_PREFIX",
  "mime": "image/jpeg"
}
```

### Chat request
```json
{
  "question": "What is due this week?",
  "deadlines": [],
  "history": []
}
```

## Deployment
Deploy as a Node web service on Render, Railway, or another Node host:
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `GEMINI_API_KEY`, optional `GEMINI_MODEL`, and optional `PORT`.

Express serves `index.html` directly from the repository root; a separate `public` directory is not needed.

## Security and limitations
- The Gemini key is read only on the server.
- Requests have size limits; accepted image types are JPEG, PNG, WebP, and GIF.
- The browser stores deadlines in local storage on that device; clearing site data removes them.
- AI may misread unclear dates. Confirm important deadlines against the original notice.
- This is a planning aid, not an official calendar or notification service.

## License
See the repository license file if one is present.