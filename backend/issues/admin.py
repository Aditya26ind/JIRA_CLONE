from django.contrib import admin
from .models import Issue, Attachment

@admin.register(Issue)
class IssueAdmin(admin.ModelAdmin):
    list_display = ['title', 'project', 'issue_type', 'status', 'priority', 'assignee', 'created_at']
    list_filter = ['issue_type', 'status', 'priority', 'project', 'created_at']
    search_fields = ['title', 'description']
    ordering = ['order', '-created_at']

@admin.register(Attachment)
class AttachmentAdmin(admin.ModelAdmin):
    list_display = ['issue', 'file', 'uploaded_by', 'uploaded_at']
    list_filter = ['uploaded_at']