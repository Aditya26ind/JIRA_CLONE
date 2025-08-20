from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Issue, Attachment
from projects.serializers import UserSerializer

User = get_user_model()

class AttachmentSerializer(serializers.ModelSerializer):
    uploaded_by = UserSerializer(read_only=True)
    
    class Meta:
        model = Attachment
        fields = ['id', 'file', 'uploaded_by', 'uploaded_at']

class IssueSerializer(serializers.ModelSerializer):
    reporter = UserSerializer(read_only=True)
    assignee = UserSerializer(read_only=True)
    assignee_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    attachments = AttachmentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Issue
        fields = [
            'id', 'project', 'title', 'description', 'issue_type', 'status', 
            'priority', 'reporter', 'assignee', 'assignee_id', 'order', 
            'attachments', 'created_at', 'updated_at'
        ]

    def create(self, validated_data):
        assignee_id = validated_data.pop('assignee_id', None)
        issue = Issue.objects.create(**validated_data)
        
        if assignee_id:
            try:
                assignee = User.objects.get(id=assignee_id)
                issue.assignee = assignee
                issue.save()
            except User.DoesNotExist:
                pass
        
        return issue

    def update(self, instance, validated_data):
        assignee_id = validated_data.pop('assignee_id', None)
        
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        
        if assignee_id is not None:
            if assignee_id:
                try:
                    assignee = User.objects.get(id=assignee_id)
                    instance.assignee = assignee
                except User.DoesNotExist:
                    pass
            else:
                instance.assignee = None
        
        instance.save()
        return instance
