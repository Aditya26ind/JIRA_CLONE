#!/bin/bash

echo "🚀 Setting up Jira Clone MVP..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Build and start all services
echo "📦 Building and starting services with Docker Compose..."
docker-compose up --build -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run migrations
echo "🔄 Running database migrations..."
docker-compose exec backend python manage.py migrate

# Create superuser (non-interactive)
echo "👤 Creating superuser..."
docker-compose exec backend python manage.py shell -c "
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
    print('Superuser created: admin/admin123')
else:
    print('Superuser already exists')
"

# Create sample data
echo "📊 Creating sample data..."
docker-compose exec backend python create_sample_data.py

echo "✅ Setup complete!"
echo ""
echo "🌐 Your application is running at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8000"
echo "   Admin Panel: http://localhost:8000/admin"
echo ""
echo "🔑 Login credentials:"
echo "   Username: admin"
echo "   Password: admin123"
echo ""
echo "✨ New Features Available:"
echo "   🔐 User Registration - Sign up new accounts"
echo "   🌙 Dark/Light Theme - Toggle in navbar"
echo "   👥 Developer Collaboration - Invite team members"
echo "   🎨 Beautiful UI - Modern design with smooth animations"
echo ""
echo "🎯 Try These Actions:"
echo "   1. Login at http://localhost:3000"
echo "   2. View the pre-loaded Sample Project"
echo "   3. Drag & drop issues between columns"
echo "   4. Click 'Invite Developer' to add team members"
echo "   5. Toggle dark mode with the theme button"
echo "   6. Create new issues and projects"
echo ""
echo "🐳 To stop the application:"
echo "   docker-compose down"
echo ""
echo "📝 To view logs:"
echo "   docker-compose logs -f"
