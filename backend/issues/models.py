from django.db import models
from django.contrib.auth import get_user_model
from projects.models import Project

User = get_user_model()

class Issue(models.Model):
    ISSUE_TYPES = [
        ("bug", "Bug"),
        ("task", "Task"),
        ("story", "Story")
    ]
    
    STATUS = [
        ("todo", "To Do"),
        ("inprogress", "In Progress"),
        ("done", "Done")
    ]
    
    PRIORITY = [
        ("low", "Low"),
        ("med", "Medium"),
        ("high", "High")
    ]

    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='issues')
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    issue_type = models.CharField(max_length=20, choices=ISSUE_TYPES, default='task')
    status = models.CharField(max_length=20, choices=STATUS, default='todo')
    priority = models.CharField(max_length=10, choices=PRIORITY, default='med')
    reporter = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='reported_issues')
    assignee = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='assigned_issues', blank=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} [{self.project.name}]"

    class Meta:
        ordering = ['order', '-created_at']

class Attachment(models.Model):
    issue = models.ForeignKey(Issue, on_delete=models.CASCADE, related_name='attachments')
    file = models.FileField(upload_to='attachments/')
    uploaded_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Attachment for {self.issue.title}"