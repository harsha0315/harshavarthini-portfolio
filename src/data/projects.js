// Source: resume. Replace github/demo with real URLs ('' shows a disabled "add link" button).
export const projects = [
  { title: 'MoM Generator: AI-Powered Meeting Summarizer', year: '2026', image: import.meta.env.BASE_URL + 'mom-generator.png',
    description: 'Converts meeting recordings into structured minutes using local transcription and LLMs.',
    features: ['FastAPI backend: upload, audio extraction (ffmpeg, pydub), Ollama transcription, transcript cleaning','Google Gemini API generates summary, key points, decisions and action items (task, owner, deadline) as validated JSON','Streamlit web app and Tkinter desktop app, with ReportLab PDF export'],
    tech: ['Python','FastAPI','Streamlit','Ollama','Gemini API','ffmpeg','pydub','Pydantic','ReportLab'], github: '', demo: '' },
  { title: 'Job Portal: Full-Stack Web Application', year: '2025', image: import.meta.env.BASE_URL + 'job-portal.png',
    description: 'A job portal where users register, browse job listings and apply to jobs.',
    features: ['React (Vite) and Tailwind CSS frontend with React Router across listings, applications and authentication','Django REST Framework backend with token-based authentication; duplicate applications blocked','PostgreSQL (SQLite in development); every API verified with Postman'],
    tech: ['Python','Django','DRF','React','Tailwind CSS','PostgreSQL','Postman'], github: '', demo: '' },
  { title: 'AI Blog Platform: Django & React App', year: '2026', image: import.meta.env.BASE_URL + 'blog-django.jpg',
    description: 'Full-stack publishing platform with a LangGraph blog-writing agent, semantic archive chat, passkey auth, and ActivityPub federation.',
    features: ['LangGraph Blog-Writing Agent (Orchestrator-Worker) with Tavily web research, parallel section workers and live citations','React + TypeScript archive chat grounded by PostgreSQL pgvector, plus Tamil/Hindi/English translations and podcast RSS','WebAuthn passkey login (django-allauth), installable PWA with offline caching, ActivityPub federation and reading analytics'],
    tech: ['Python','Django','React','TypeScript','LangGraph','PostgreSQL','pgvector','WebAuthn','PWA'], github: 'https://github.com/harsha0315/Blog---django', demo: 'https://blog-django-lime.vercel.app' },
  { title: 'Event Registration System: Console App', year: '2023', image: import.meta.env.BASE_URL + 'event-management.jpg',
    description: 'A Python and MySQL console application for managing events and participant registrations.',
    features: ['Create, view and delete events; register or cancel participants','3-table relational schema (events, participants, registrations)','Seat limits enforced with database transactions; duplicate registrations prevented'],
    tech: ['Python','MySQL','SQL','Transactions'], github: '', demo: '' },
]
