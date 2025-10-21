// src/features/tasks/types/index.ts - UPDATED
import { z } from 'zod';
import { Database } from '@/types/database';

// Sử dụng types từ database schema
export type User = Database['public']['Tables']['users']['Row'];
export type Task = Database['public']['Tables']['tasks']['Row'];
export type Project = Database['public']['Tables']['projects']['Row'];

// Base types từ database
export type TaskType = 'feature' | 'bug' | 'doc' | 'infra';
export type TaskStatus = 'todo' | 'doing' | 'review' | 'done';
export type UserRole = 'admin' | 'dev' | 'qa' | 'pm';

// Team Member - chỉ sử dụng fields có trong DB
export interface TeamMember {
  id: string;
  email: string;
  display_name: string | null;
  role: UserRole;
  created_at: string;
}

// Backlog Item - cho AI input
export interface BacklogItem {
  title: string;
  description?: string;
  priority: 'P0' | 'P1' | 'P2';
  type: TaskType;
  estimated_points?: number;
  dependencies?: string[];
}

// Sprint Parameters
export interface SprintParams {
  duration_weeks: number;
  start_date: string;
}

// Generated Task - mapping từ AI response về DB format
export interface GeneratedTask {
  id: string;
  title: string;
  type: TaskType;
  estimate_pt: number | null;
  assignee: string | null;
  due_date: string | null;
  project_id: string;
  status: TaskStatus;
  created_at: string | null;
}

// AI Response - chứa thông tin bổ sung không lưu DB
export interface AITaskResponse {
  tasks: GeneratedTask[];
  warnings: string[];
  sprint_plan: SprintPlan;
  // Thông tin bổ sung không lưu DB
  task_details: {
    [taskId: string]: {
      description?: string;
      priority?: 'P0' | 'P1' | 'P2';
      dependencies?: string[];
      reasoning?: string;
      sprint_number?: number;
    };
  };
}

// Sprint Plan - tính toán từ AI
export interface SprintPlan {
  sprint_number: number;
  duration_weeks: number;
  start_date: string;
  end_date: string;
  total_capacity: number;
  total_committed: number;
  utilization_percentage: number;
  tasks: GeneratedTask[];
}

// API Request/Response
export interface GenerateTasksRequest {
  project_id: string;
  team_members: TeamMember[];
  backlog: BacklogItem[];
  sprint_params: SprintParams;
}

export interface GenerateTasksResponse {
  success: boolean;
  tasks: Task[]; // Database tasks
  warnings: string[];
  sprint_plan: SprintPlan;
  task_details: { [taskId: string]: any }; // Additional info
  error?: string;
}

// Validation schemas - chỉ validate fields có trong DB
export const TeamMemberSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  display_name: z.string().nullable(),
  role: z.enum(['admin', 'dev', 'qa', 'pm']),
  created_at: z.string()
});

export const BacklogItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  priority: z.enum(['P0', 'P1', 'P2']),
  type: z.enum(['feature', 'bug', 'doc', 'infra']),
  estimated_points: z.number().min(1).max(100).optional(),
  dependencies: z.array(z.string()).optional()
});

export const SprintParamsSchema = z.object({
  duration_weeks: z.number().min(1).max(4),
  start_date: z.string().date()
});

export const GenerateTasksRequestSchema = z.object({
  project_id: z.string().uuid(),
  team_members: z.array(TeamMemberSchema),
  backlog: z.array(BacklogItemSchema),
  sprint_params: SprintParamsSchema
});

export interface AutoGenerateTasksRequest {
  project_id: string;
  sprint_params?: SprintParams; // Optional, có default
}

// Project info để AI hiểu context
export interface ProjectInfo {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  created_at: string;
}
