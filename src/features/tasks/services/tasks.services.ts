// src/features/tasks/services/tasks.services.ts
import { supabase } from '@/lib/supabase/client';
import {
  GenerateTasksRequest,
  GenerateTasksResponse,
  AITaskResponse,
  GeneratedTask,
  TeamMember,
  BacklogItem,
  SprintParams,
  Task,
  ProjectInfo,
  AutoGenerateTasksRequest,
  Project
} from '../types';
import { v4 as uuidv4 } from 'uuid';

export async function getProjects(): Promise<Project[]> {
  // const supabase = await createClient();
  const { data: projects, error } = await supabase.from('projects').select('*');
  if (error) {
    throw new Error(`Failed to fetch projects: ${error.message}`);
  }
  return projects || [];
}

/**
 * Lấy thông tin project để AI hiểu context
 */
export async function getProjectInfo(projectId: string): Promise<ProjectInfo> {
  // const supabase = await createClient();

  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single();

  if (error) {
    throw new Error(`Failed to fetch project: ${error.message}`);
  }

  return {
    id: project.id,
    name: project.name,
    description: project.description,
    owner_id: project.owner_id,
    created_at: project.created_at
  };
}

/**
 * AI tự động generate tasks từ project description
 */
export async function callAIAutoTaskGenerator(
  projectInfo: ProjectInfo,
  teamMembers: TeamMember[],
  sprintParams: SprintParams
): Promise<AITaskResponse> {
  const teamCapacity = (teamMembers?.length || 0) * 8; // Default 8 points per person

  const prompt = `
  Bạn là một AI Agile Project Planner chuyên nghiệp. 
  Hãy phân tích project và tự động tạo kế hoạch sprint dựa trên thông tin sau:
  
  PROJECT INFORMATION:
  - ID: ${projectInfo.id}
  - Name: ${projectInfo.name}
  - Description: ${projectInfo.description || 'No description provided'}
  - Owner: ${projectInfo.owner_id}
  - Created: ${projectInfo.created_at}
  
  TEAM MEMBERS:
  ${
    teamMembers?.length > 0
      ? teamMembers
          .map(
            (m) =>
              `- ID: ${m.id} | Name: ${m.display_name || m.email} | Role: ${m.role}`
          )
          .join('\n')
      : 'No team members found'
  }
  
  SPRINT PARAMETERS:
  - Duration: ${sprintParams.duration_weeks} weeks
  - Start Date: ${sprintParams.start_date}
  - Team Total Capacity: ${teamCapacity} story points
  
  YÊU CẦU:
  1) Phân tích project description và tự động tạo backlog items phù hợp
  2) Chia mỗi backlog item thành các task cụ thể, có thể thực hiện được
  3) Gán task cho team member phù hợp dựa trên:
     - Role và kỹ năng chuyên môn
     - Workload balance trong team
     - Dependencies giữa các task
  4) Ước lượng story points chính xác (1, 2, 3, 5, 8, 13, 21)
  5) Sắp xếp thứ tự ưu tiên theo logic phát triển phần mềm
  6) Phân bổ task vào sprint phù hợp
  7) Phát hiện các vấn đề tiềm ẩn
  
  QUY TẮC TẠO TASK:
  - Tự động tạo backlog từ project description
  - Ưu tiên: Setup → Core Features → Integration → Testing → Documentation
  - Feature tasks: Chủ yếu gán cho dev role
  - Bug tasks: Có thể gán cho dev hoặc qa
  - Doc tasks: Có thể gán cho bất kỳ ai
  - Infra tasks: Gán cho dev có kinh nghiệm
  
  Trả về JSON format chính xác:
  {
    "tasks": [
        {
        "id": "task_1",
        "title": "Setup project structure",
        "type": "infra",
        "estimate_pt": 5,
        "assignee": "${teamMembers?.length > 0 ? teamMembers[0]?.id : null}",
        "due_date": "2024-01-08",
        "project_id": "${projectInfo.id}",
        "status": "todo",
        "created_at": "${new Date().toISOString()}"
        }
    ],
    "task_details": {
        "task_1": {
        "description": "Initialize project with proper folder structure and dependencies",
        "priority": "P0",
        "dependencies": [],
        "reasoning": "Assigned to ${teamMembers?.length > 0 ? teamMembers[0]?.display_name || teamMembers[0]?.email : 'No assignee'} (${teamMembers?.length > 0 ? teamMembers[0]?.role : 'No role'}) based on infrastructure expertise",
        "sprint_number": 1
        }
    },
    "warnings": [
        "Task X may be too complex for 1 sprint",
        "Member Y is overloaded with 15+ points"
    ],
    "sprint_plan": {
        "sprint_number": 1,
        "duration_weeks": 2,
        "start_date": "2024-01-01",
        "end_date": "2024-01-14",
        "total_capacity": 40,
        "total_committed": 35,
        "utilization_percentage": 87.5,
        "tasks": [...]
    }
  }
  `;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `System: You are an expert Agile Project Planner AI. Always respond with valid JSON only.
  
  User: ${prompt}`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 4000,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!content) {
      throw new Error('Empty Gemini response');
    }

    const parsed: AITaskResponse = JSON.parse(content);

    if (!Array.isArray(parsed.tasks)) {
      throw new Error('Invalid AI response: tasks must be an array');
    }

    // Sanity check: ép các trường về đúng kiểu DB
    parsed.tasks = parsed.tasks.map((t) => ({
      id: uuidv4(),
      title: String(t.title),
      type: t.type as GeneratedTask['type'],
      estimate_pt:
        t.estimate_pt === null || typeof t.estimate_pt === 'number'
          ? t.estimate_pt
          : null,
      assignee: t.assignee ? String(t.assignee) : null,
      due_date: t.due_date ? String(t.due_date) : null,
      project_id: String(t.project_id),
      status: t.status as GeneratedTask['status'],
      created_at: t.created_at ? String(t.created_at) : new Date().toISOString()
    }));

    parsed.task_details = parsed.task_details || {};

    return parsed;
  } catch (error) {
    console.error('AI Auto Task Generator Error:', error);
    return generateAutoFallbackTasks(projectInfo, teamMembers, sprintParams);
  }
}

/**
 * Fallback cho auto generation
 */
function generateAutoFallbackTasks(
  projectInfo: ProjectInfo,
  teamMembers: TeamMember[],
  sprintParams: SprintParams
): AITaskResponse {
  const tasks: GeneratedTask[] = [];
  const task_details: AITaskResponse['task_details'] = {};
  const warnings: string[] = [
    'Using fallback auto task generation - AI service unavailable'
  ];

  // Tạo tasks cơ bản từ project name
  const basicTasks = [
    {
      title: `Setup ${projectInfo.name} project structure`,
      type: 'infra' as const,
      points: 5
    },
    {
      title: `Implement core features for ${projectInfo.name}`,
      type: 'feature' as const,
      points: 8
    },
    {
      title: `Add unit tests for ${projectInfo.name}`,
      type: 'doc' as const,
      points: 3
    },
    {
      title: `Create documentation for ${projectInfo.name}`,
      type: 'doc' as const,
      points: 2
    }
  ];

  basicTasks.forEach((task, index) => {
    const id = `task_${index + 1}`;
    const assignee = teamMembers?.[index % (teamMembers.length || 1)];

    tasks.push({
      id: uuidv4(),
      title: task.title,
      type: task.type,
      estimate_pt: task.points,
      assignee: assignee?.id ?? null,
      due_date: sprintParams.start_date,
      project_id: projectInfo.id,
      status: 'todo',
      created_at: new Date().toISOString()
    });

    task_details[id] = {
      description: `Auto-generated task for ${projectInfo.name}`,
      priority: 'P1',
      dependencies: [],
      reasoning: assignee
        ? `Auto-assigned to ${assignee.display_name || assignee.email}`
        : 'No assignee',
      sprint_number: 1
    };
  });

  const total_capacity = (teamMembers?.length || 0) * 8;
  const total_committed = tasks.reduce(
    (sum, t) => sum + (t.estimate_pt || 0),
    0
  );

  return {
    tasks,
    warnings,
    sprint_plan: {
      sprint_number: 1,
      duration_weeks: sprintParams.duration_weeks,
      start_date: sprintParams.start_date,
      end_date: new Date(
        new Date(sprintParams.start_date).getTime() +
          sprintParams.duration_weeks * 7 * 24 * 60 * 60 * 1000
      )
        .toISOString()
        .slice(0, 10),
      total_capacity,
      total_committed,
      utilization_percentage: total_capacity
        ? Math.round((total_committed / total_capacity) * 1000) / 10
        : 0,
      tasks
    },
    task_details
  };
}

/**
 * Main function: Auto generate tasks từ project
 */
export async function autoGenerateTasksFromProject(
  request: AutoGenerateTasksRequest
): Promise<GenerateTasksResponse> {
  try {
    // 1. Lấy thông tin project
    const projectInfo = await getProjectInfo(request.project_id);

    // 2. Lấy team members
    const teamMembers = await getTeamMembersByProject(request.project_id);

    // 3. Default sprint params nếu không có
    const sprintParams = request.sprint_params || {
      duration_weeks: 2,
      start_date: new Date().toISOString().split('T')[0]
    };

    // 4. AI generate tasks
    const aiResponse = await callAIAutoTaskGenerator(
      projectInfo,
      teamMembers,
      sprintParams
    );

    // 5. Lưu vào database
    const savedTasks = await saveTasksToDatabase(aiResponse.tasks);

    return {
      success: true,
      tasks: savedTasks,
      warnings: aiResponse.warnings,
      sprint_plan: aiResponse.sprint_plan,
      task_details: aiResponse.task_details
    };
  } catch (error) {
    console.error('Error auto generating tasks:', error);
    return {
      success: false,
      tasks: [],
      warnings: [],
      sprint_plan: {
        sprint_number: 1,
        duration_weeks: request.sprint_params?.duration_weeks || 2,
        start_date:
          request.sprint_params?.start_date ||
          new Date().toISOString().split('T')[0],
        end_date: '',
        total_capacity: 0,
        total_committed: 0,
        utilization_percentage: 0,
        tasks: []
      },
      task_details: {},
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Save generated tasks to Supabase database
 */
export async function saveTasksToDatabase(
  tasks: GeneratedTask[]
): Promise<Task[]> {
  // const supabase = await createClient();

  const { data, error } = await supabase
    .from('tasks')
    .insert(tasks)
    .select('*');

  if (error) {
    throw new Error(`Failed to save tasks: ${error.message}`);
  }

  return data || [];
}

/**
 * Get tasks by project ID
 */
export async function getTasksByProject(projectId: string): Promise<Task[]> {
  // const supabase = await createClient();

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch tasks: ${error.message}`);
  }

  return data || [];
}

/**
 * Get team members by project ID
 */
export async function getTeamMembersByProject(
  projectId: string
): Promise<TeamMember[]> {
  // const supabase = await createClient();

  // Lấy toàn bộ users (placeholder cho tới khi có project_members)
  const { data: users, error: usersError } = await supabase
    .from('users')
    .select('*');

  if (usersError) {
    throw new Error(`Failed to fetch users: ${usersError.message}`);
  }

  return (users || []).map((user) => ({
    id: user.id,
    email: user.email,
    display_name: user.display_name,
    role: user.role as TeamMember['role'],
    created_at: user.created_at
  }));
}
