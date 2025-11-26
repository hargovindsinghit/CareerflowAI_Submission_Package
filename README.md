Careerflow.ai — Auto-Apply Prototype
===================================

Overview
--------
This prototype demonstrates a minimal Auto-Apply flow:
- Frontend: React + TypeScript (skeleton)
- Backend: Express + Firebase (skeleton)
- AI: simulated scoring function (replaceable by OpenAI/Claude)

Setup (local)
-------------
1. Backend
   - cd backend
   - npm install
   - Set GOOGLE_APPLICATION_CREDENTIALS to your service account JSON path (or use Firebase emulator)
   - npm start

2. Frontend (development)
   - cd frontend
   - npm install
   - npm start (or serve static files)
   - Note: frontend package.json has a placeholder start script for this prototype.

Firestore seed
--------------
A seed file is included at `firestore_seed.json` describing a sample user preferences document. Use Firebase emulator or write these documents manually in Firestore UI under `users/user-demo/meta/preferences`.

Demo
----
1. Start backend
2. Trigger POST /api/auto-apply with body { userId: 'user-demo' }
3. Backend will process mock-jobs and write application documents under Firestore -> users/user-demo/applications

Responsible Use of AI
---------------------
AI is used in the prototype as a simulated scoring function. Replace `backend/src/aiClient.js` with OpenAI/Anthropic client calls for production and ensure prompt/response validation and cost controls.
