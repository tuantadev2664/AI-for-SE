import { describe, it, expect, vi, beforeEach } from 'vitest';
import { callAIAutoTaskGenerator } from '../tasks.services';
import type { ProjectInfo, TeamMember, SprintParams } from '../../types';

vi.mock('@/lib/supabase/client', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      single: vi.fn(),
      insert: vi.fn(() => ({
        select: vi.fn()
      }))
    }))
  }
}));

// Mock fetch
global.fetch = vi.fn();

// Test suite cho AI Auto Task Generator - Function gọi AI để tự động tạo tasks
describe('AI Auto Task Generator', () => {
  const mockProjectInfo: ProjectInfo = {
    id: '1',
    name: 'Test Project',
    description: 'A test project',
    owner_id: 'user1',
    created_at: '2024-01-01'
  };

  const mockTeamMembers: TeamMember[] = [
    {
      id: 'user1',
      email: 'dev@test.com',
      display_name: 'Developer',
      role: 'dev',
      created_at: '2024-01-01'
    }
  ];

  const mockSprintParams: SprintParams = {
    duration_weeks: 2,
    start_date: '2024-01-01'
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Test: Tạo tasks thành công khi AI API hoạt động bình thường
  it('should generate tasks using AI when API is available', async () => {
    const mockResponse = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  tasks: [
                    {
                      id: 'task_1',
                      title: 'Setup project',
                      type: 'infra',
                      estimate_pt: 5,
                      assignee: 'user1',
                      due_date: '2024-01-08',
                      project_id: '1',
                      status: 'todo',
                      created_at: '2024-01-01'
                    }
                  ],
                  task_details: {},
                  warnings: [],
                  sprint_plan: {}
                })
              }
            ]
          }
        }
      ]
    };

    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse)
    } as Response);

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(1);
    expect(result.tasks[0].title).toBe('Setup project');
  });

  // Test: Sử dụng fallback tasks khi AI API thất bại
  it('should fallback to basic tasks when AI fails', async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error('API Error'));

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Basic fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });

  // Test: Xử lý khi AI API trả về status lỗi (500, 429, etc.)
  it('should handle API response with non-ok status', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: () => Promise.resolve('Internal Server Error')
    } as Response);

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });

  // Test: Xử lý khi AI API trả về response rỗng
  it('should handle empty AI response', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [{}]
              }
            }
          ]
        })
    } as Response);

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });

  // Test: Xử lý khi AI API trả về JSON không hợp lệ
  it('should handle invalid JSON response from AI', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: 'Invalid JSON'
                  }
                ]
              }
            }
          ]
        })
    } as Response);

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });

  // Test: Xử lý khi AI API trả về tasks không phải array
  it('should handle AI response with invalid tasks array', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      tasks: 'not an array',
                      task_details: {},
                      warnings: [],
                      sprint_plan: {}
                    })
                  }
                ]
              }
            }
          ]
        })
    } as Response);

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });

  // Test: Xử lý khi team members array rỗng
  it('should handle empty team members array', async () => {
    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      [],
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.sprint_plan.total_capacity).toBe(0);
  });

  // Test: Xử lý khi team members là null
  it('should handle null team members', async () => {
    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      null as any,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.sprint_plan.total_capacity).toBe(0);
  });

  // Test: Xử lý khi project không có description
  it('should handle project with no description', async () => {
    const projectWithoutDescription = {
      ...mockProjectInfo,
      description: null
    };

    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      tasks: [
                        {
                          id: 'task_1',
                          title: 'Setup project',
                          type: 'infra',
                          estimate_pt: 5,
                          assignee: 'user1',
                          due_date: '2024-01-08',
                          project_id: '1',
                          status: 'todo',
                          created_at: '2024-01-01'
                        }
                      ],
                      task_details: {},
                      warnings: [],
                      sprint_plan: {}
                    })
                  }
                ]
              }
            }
          ]
        })
    } as Response);

    const result = await callAIAutoTaskGenerator(
      projectWithoutDescription,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(1);
    expect(result.tasks[0].title).toBe('Setup project');
  });

  // Test: Xử lý lỗi network timeout
  it('should handle network timeout error', async () => {
    vi.mocked(fetch).mockRejectedValueOnce(new Error('Network timeout'));

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });

  // Test: Xử lý lỗi API rate limit (429)
  it('should handle API rate limit error', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false,
      status: 429,
      text: () => Promise.resolve('Rate limit exceeded')
    } as Response);

    const result = await callAIAutoTaskGenerator(
      mockProjectInfo,
      mockTeamMembers,
      mockSprintParams
    );

    expect(result.tasks).toHaveLength(4); // Fallback tasks
    expect(result.warnings).toContain(
      'Using fallback auto task generation - AI service unavailable'
    );
  });
});
