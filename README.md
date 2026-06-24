# Meeting Notes AI

A full-stack web application that transforms meeting transcripts into structured, actionable summaries. Upload or paste a meeting transcript, and the app automatically generates:

- 📝 **Meeting Summary** - Concise overview of key topics
- ✅ **Action Items** - Clear tasks with ownership
- 🎯 **Decisions Made** - Important conclusions reached
- 📧 **Email Recap** - Ready-to-send follow-up email to participants

## Features

- **User Authentication** - Secure registration and login with hashed passwords
- **Meeting Management** - Create, view, and delete meeting notes
- **AI-Powered Summarization** - Automatic extraction of key information
- **Email Export** - Download meeting recaps as text files
- **Responsive Design** - Clean, modern UI that works on all devices
- **Offline Mode** - Works without OpenAI API (uses mock data)

## Tech Stack

- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express
- **Database:** SQLite
- **Authentication:** JWT + bcryptjs
- **AI:** OpenAI API (optional) or mock responses
- **Styling:** Modern CSS with gradients and smooth transitions

## Project Structure

```
meeting-notes-ai/
├── backend/
│   ├── routes/           # API route handlers
│   ├── services/         # Business logic (AI summarization)
│   ├── middleware/       # Auth & error handling
│   ├── db.js            # Database initialization
│   ├── server.js        # Express app setup
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/       # React pages (Login, Dashboard, etc)
│   │   ├── components/  # Reusable components
│   │   ├── api/         # API client
│   │   ├── styles/      # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

## Installation

### Prerequisites

- **Node.js** 16+ and npm
- **Git**

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Configure environment variables in `.env`:
   ```
   PORT=5000
   JWT_SECRET=your_secret_key_here
   OPENAI_API_KEY=your_openai_key_here  # Optional
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

In a new terminal, navigate to the frontend directory:

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## Usage

### First Time Setup

1. Open `http://localhost:5173` in your browser
2. Click **"Register here"** to create a new account
3. Enter your name, email, and password
4. You'll be automatically logged in and taken to the dashboard

### Creating a Meeting

1. Click **"+ New Meeting"** on the dashboard
2. Enter a **meeting title**
3. Paste the meeting transcript or notes
4. Click **"Generate Summary"**
5. Review and edit the generated:
   - Summary
   - Action items
   - Decisions
   - Follow-up email
6. Click **"✓ Save Meeting"** to store it in the database

### Viewing Meetings

1. The **Dashboard** shows all your saved meetings
2. Click **"View"** on any meeting card to see full details
3. On the details page, you can:
   - View the complete summary
   - See action items and decisions
   - Review the original transcript
   - Download the email recap

### Exporting Recap

1. From any meeting (new or saved), click **"⬇ Export Email"**
2. A `.txt` file will download to your computer
3. Copy the content and paste into your email client

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login with email/password

### Meetings
- `GET /api/meetings` - Get all user's meetings
- `GET /api/meetings/:id` - Get single meeting
- `POST /api/meetings` - Create new meeting
- `DELETE /api/meetings/:id` - Delete meeting

### AI Summarization
- `POST /api/ai/summarize` - Generate summary from transcript

## Environment Variables

### Backend (.env)
```
PORT=5000                              # Server port
JWT_SECRET=change_this_in_production   # Secret for JWT tokens
OPENAI_API_KEY=sk-xxxx                # Optional: OpenAI API key
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api # Backend API URL
```

## Using OpenAI API

To enable real AI summarization:

1. Get an API key from [OpenAI](https://platform.openai.com/api-keys)
2. Add it to backend `.env`:
   ```
   OPENAI_API_KEY=sk_your_key_here
   ```
3. Restart the backend server

Without the API key, the app uses realistic mock responses so you can test all features.

## Screenshots

### Login Page
- Clean, gradient-based design
- Email and password fields
- Link to registration

### Dashboard
- View all your meetings
- Quick actions to view or delete
- Large button to create new meeting
- Welcome message with your name

### New Meeting
- **Step 1:** Enter title and transcript
- **Step 2:** Review AI-generated summary, action items, decisions, and email

### Meeting Details
- Full meeting information
- Formatted action items and decisions
- Original transcript view
- Email preview
- Export and delete options

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
# If so, change PORT in .env or kill the process using port 5000

# On macOS:
lsof -i :5000
kill -9 <PID>
```

### "Invalid token" error
- Log out and log back in
- Clear browser localStorage (F12 → Application → Local Storage)
- Restart both servers

### Frontend can't connect to backend
- Verify backend is running on `http://localhost:5000`
- Check `VITE_API_URL` in frontend `.env`
- Ensure both servers are on different ports

### Database issues
- Delete `backend/meetings.db` to reset the database
- Tables will be recreated on next server start

## Future Improvements

- [ ] Real-time collaboration on meeting notes
- [ ] Integration with calendar apps (Google Calendar, Outlook)
- [ ] Voice transcription from audio files
- [ ] Custom summarization templates
- [ ] Meeting search and filtering
- [ ] Team workspaces and shared meetings
- [ ] Slack/Teams integration for notifications
- [ ] Export to multiple formats (PDF, Word, Markdown)
- [ ] Recurring meeting templates
- [ ] Analytics dashboard for meeting statistics

## Security Notes

- Passwords are hashed with bcryptjs (10 salt rounds)
- JWTs expire after 7 days
- All API endpoints except `/api/auth/*` require authentication
- Change `JWT_SECRET` in production
- Use HTTPS in production
- Never commit `.env` files to version control

## License

MIT License - feel free to use this project for learning and personal projects.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error messages in browser console (F12)
3. Check backend logs in terminal
4. File an issue with detailed description

---

Built as a portfolio project demonstrating full-stack web development with React, Node.js, and modern web standards.
