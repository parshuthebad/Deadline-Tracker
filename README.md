# Deadline Tracker

An AI vision chatbot. Upload a photo of a notice, timetable, poster or assignment sheet. The AI reads the image, extracts every task and due date, and you can chat with it about what's coming up.

## Features
- Image upload (drag and drop or file picker) with AI extraction of deadlines
- Deadline list sorted by date, colour-coded by urgency
- Chat assistant that answers questions about your saved deadlines
- Deadlines saved in your browser (localStorage)

## Tech stack
Node.js, Express, vanilla HTML/CSS/JS, Google Gemini API (vision)

## Setup
1. Install Node.js 18 or newer.
2. Get a free API key from https://aistudio.google.com/apikey
3. Clone the repo and install:
   ```
   git clone https://github.com/<your-username>/deadline-tracker.git
   cd deadline-tracker
   npm install
   ```
4. Copy `.env.example` to `.env` and paste your key as `GEMINI_API_KEY`.
5. Run `npm start` and open http://localhost:3000

## Deploy (Render)
1. Push this repo to GitHub (public).
2. On https://render.com create a **Web Service** from the repo.
3. Build command: `npm install`. Start command: `npm start`.
4. Add the environment variable `GEMINI_API_KEY`.
5. Use the generated URL as your live link.
