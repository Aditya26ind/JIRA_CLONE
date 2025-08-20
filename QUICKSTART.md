# 🚀 Jira Clone - Quick Start Guide

A modern project management tool with Kanban boards, built with Django + Next.js.

## ✨ Features
- 🔐 **User Authentication** (Login/Signup)
- 📋 **Project Management** 
- 🎯 **Kanban Board** with Drag & Drop
- 🎫 **Issue Tracking** (Bug/Task/Story)
- 👥 **Team Collaboration** (Invite developers)
- 💬 **Comments & Attachments**
- 🌙 **Dark/Light Theme**
- 📱 **Responsive Design**

## 🏃‍♂️ Quick Start (2 minutes)

### Option 1: Docker (Recommended) ⚡

```bash
# 1. Clone or navigate to the project
cd JiraClone

# 2. Run everything with one command
docker-compose up --build

# 3. Wait ~2 minutes for services to start
# ✅ Frontend: http://localhost:3000
# ✅ Backend: http://localhost:8000
# ✅ Database: PostgreSQL (auto-configured)
```

**Demo Login:**
- Username: `admin`
- Password: `admin123`

### Option 2: Manual Setup 🛠️

**Backend:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python create_sample_data.py
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🎯 What You Can Do

1. **Login** at http://localhost:3000
2. **View Sample Project** - Pre-loaded with 4 sample issues
3. **Drag & Drop** issues between columns (To Do → In Progress → Done)
4. **Create New Issues** - Click "Create Issue"
5. **Invite Developers** - Click "Invite Developer" to collaborate
6. **Toggle Theme** - Dark/Light mode button in navbar
7. **Sign Up** - Create new accounts

## 🔧 Tech Stack

- **Backend:** Django 4.2 + REST Framework + JWT Auth
- **Frontend:** Next.js 14 + TypeScript + Tailwind CSS
- **Database:** PostgreSQL (Docker) / SQLite (Local)
- **UI:** Headless UI + Heroicons
- **Drag & Drop:** @dnd-kit

## 📁 Project Structure

```
JiraClone/
├── backend/          # Django API
│   ├── config/       # Settings
│   ├── projects/     # Project models
│   ├── issues/       # Issue models
│   ├── comments/     # Comment models
│   └── users/        # User auth
├── frontend/         # Next.js App
│   ├── pages/        # Routes
│   ├── components/   # UI Components
│   ├── lib/          # API & Auth
│   └── contexts/     # Theme context
└── docker-compose.yml
```

## 🚀 Production Deployment

1. Set environment variables:
   - `DEBUG=False`
   - `SECRET_KEY=your-secret-key`
   - Database credentials
2. Configure CORS settings
3. Use production web server (nginx + gunicorn)
4. Set up SSL certificates

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 🐛 Troubleshooting

**Port conflicts:**
```bash
# If ports 3000 or 8000 are busy
docker-compose down
sudo lsof -ti:3000 | xargs kill -9
sudo lsof -ti:8000 | xargs kill -9
```

**Docker issues:**
```bash
# Reset everything
docker-compose down -v
docker-compose up --build
```

**Frontend not loading:**
- Check if backend is running on port 8000
- Verify CORS settings allow localhost:3000

---

**Happy coding! 🎉**

Built with ❤️ using Django + Next.js
