import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
from projects.models import Project
from issues.models import Issue
from comments.models import Comment

User = get_user_model()

# Get or create admin user
admin = User.objects.get(username='admin')

# Create sample project
if not Project.objects.filter(name='Sample Project').exists():
    project = Project.objects.create(
        name='Sample Project',
        description='A sample project to get you started with the Jira Clone',
        created_by=admin
    )
    project.members.add(admin)
    
    # Create sample issues
    issue1 = Issue.objects.create(
        project=project,
        title='Setup authentication system',
        description='Implement JWT-based authentication for the application. This includes login, logout, and token refresh functionality.',
        issue_type='task',
        status='done',
        priority='high',
        reporter=admin,
        assignee=admin,
        order=1
    )
    
    issue2 = Issue.objects.create(
        project=project,
        title='Fix login page styling',
        description='The login page needs better responsive design for mobile devices. Currently the form is not properly centered on smaller screens.',
        issue_type='bug',
        status='inprogress',
        priority='med',
        reporter=admin,
        order=2
    )
    
    issue3 = Issue.objects.create(
        project=project,
        title='Add user profile management',
        description='Users should be able to edit their profiles, change passwords, and upload profile pictures.',
        issue_type='story',
        status='todo',
        priority='low',
        reporter=admin,
        order=3
    )
    
    issue4 = Issue.objects.create(
        project=project,
        title='Implement real-time notifications',
        description='Add real-time notifications when issues are updated or commented on.',
        issue_type='story',
        status='todo',
        priority='med',
        reporter=admin,
        order=4
    )
    
    # Add sample comments
    Comment.objects.create(
        issue=issue1,
        author=admin,
        text='Authentication system has been successfully implemented using JWT tokens. Users can now login and access protected endpoints.'
    )
    
    Comment.objects.create(
        issue=issue2,
        author=admin,
        text='Started working on responsive design fixes. Will focus on mobile-first approach.'
    )
    
    print('Sample project, issues, and comments created successfully!')
else:
    print('Sample data already exists')

print(f'Total projects: {Project.objects.count()}')
print(f'Total issues: {Issue.objects.count()}')
print(f'Total comments: {Comment.objects.count()}')
