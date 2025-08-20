# Jira Clone MVP

A minimal Jira-like project management tool built with Django (backend) and Next.js (frontend).

## Features

- **User Authentication** - JWT-based authentication
- **Project Management** - Create and manage projects
- **Issue Tracking** - Create, edit, and manage issues (bugs, tasks, stories)
- **Kanban Board** - Drag-and-drop board with To Do, In Progress, and Done columns
- **Comments** - Add comments to issues
- **File Attachments** - Upload files to issues
- **Responsive Design** - Works on desktop and mobile

## Technology Stack

### Backend
- Django 4.2
- Django REST Framework
- JWT Authentication (SimpleJWT)
- PostgreSQL
- CORS headers for API access

### Frontend
- Next.js 14
- TypeScript
- Tailwind CSS
- @dnd-kit for drag-and-drop
- Axios for API calls
- Headless UI components

## Quick Start with Docker

The easiest way to run the application is using Docker Compose:

```bash
# Clone the repository
git clone <repository-url>
cd JiraClone

# Start all services
docker-compose up --build

# The application will be available at:
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# PostgreSQL: localhost:5432
```

## Manual Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate a virtual environment:
```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables (create `.env` file):
```bash
DEBUG=True
SECRET_KEY=your-secret-key-here
DB_NAME=jira_mvp
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
```

5. Run database migrations:
```bash
python manage.py migrate
```

6. Create a superuser:
```bash
python manage.py createsuperuser
```

7. Start the development server:
```bash
python manage.py runserver
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (create `.env.local` file):
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

4. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/token/` - Get access and refresh tokens
- `POST /api/token/refresh/` - Refresh access token

### Projects
- `GET /api/projects/` - List projects
- `POST /api/projects/` - Create project
- `GET /api/projects/{id}/` - Get project details
- `PUT /api/projects/{id}/` - Update project
- `DELETE /api/projects/{id}/` - Delete project

### Issues
- `GET /api/issues/` - List issues (supports `?project=<id>` filter)
- `POST /api/issues/` - Create issue
- `GET /api/issues/{id}/` - Get issue details
- `PUT /api/issues/{id}/` - Update issue
- `DELETE /api/issues/{id}/` - Delete issue
- `PATCH /api/issues/{id}/update_status/` - Update issue status

### Comments
- `GET /api/comments/` - List comments (supports `?issue=<id>` filter)
- `POST /api/comments/` - Create comment
- `PUT /api/comments/{id}/` - Update comment
- `DELETE /api/comments/{id}/` - Delete comment

### Attachments
- `GET /api/attachments/` - List attachments (supports `?issue=<id>` filter)
- `POST /api/attachments/` - Upload attachment
- `DELETE /api/attachments/{id}/` - Delete attachment

## Database Models

### Project
- name, description
- created_by (User)
- members (ManyToMany User)
- timestamps

### Issue
- project (ForeignKey)
- title, description
- issue_type (bug/task/story)
- status (todo/inprogress/done)
- priority (low/med/high)
- reporter, assignee (User)
- order (for sorting)
- timestamps

### Comment
- issue (ForeignKey)
- author (User)
- text
- timestamps

### Attachment
- issue (ForeignKey)
- file (FileField)
- uploaded_by (User)
- timestamp

## Development

### Running Tests
```bash
# Backend tests
cd backend
python manage.py test

# Frontend tests
cd frontend
npm test
```

### Code Formatting
```bash
# Backend
black .
isort .

# Frontend
npm run lint
npm run format
```

## Production Deployment

For production deployment, you'll need to:

1. Set `DEBUG=False` in Django settings
2. Configure a production database
3. Set up static file serving
4. Use a production web server (gunicorn, uvicorn)
5. Set up reverse proxy (nginx)
6. Configure proper CORS settings
7. Use environment variables for secrets
8. Set up SSL certificates

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
