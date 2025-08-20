export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  created_by: User;
  members: User[];
  created_at: string;
  updated_at: string;
}

export interface Issue {
  id: number;
  project: number;
  title: string;
  description: string;
  issue_type: 'bug' | 'task' | 'story';
  status: 'todo' | 'inprogress' | 'done';
  priority: 'low' | 'med' | 'high';
  reporter: User;
  assignee: User | null;
  order: number;
  attachments: Attachment[];
  created_at: string;
  updated_at: string;
}

export interface Attachment {
  id: number;
  file: string;
  uploaded_by: User;
  uploaded_at: string;
}

export interface Comment {
  id: number;
  issue: number;
  author: User;
  text: string;
  created_at: string;
  updated_at: string;
}

export interface CreateIssue {
  project: number;
  title: string;
  description?: string;
  issue_type?: 'bug' | 'task' | 'story';
  priority?: 'low' | 'med' | 'high';
  assignee_id?: number | null;
}

export interface UpdateIssue {
  title?: string;
  description?: string;
  issue_type?: 'bug' | 'task' | 'story';
  status?: 'todo' | 'inprogress' | 'done';
  priority?: 'low' | 'med' | 'high';
  assignee_id?: number | null;
  order?: number;
}
