import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  getProjects,
  getProjectInfo,
  getTasksByProject,
  getTeamMembersByProject,
  saveTasksToDatabase,
  autoGenerateTasksFromProject
} from '../tasks.services';
import { supabase } from '@/lib/supabase/client';
import { GeneratedTask, AutoGenerateTasksRequest } from '../../types';

// Mock Supabase client
vi.mock('@/lib/supabase/client', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() =>
            Promise.resolve({
              data: { id: '1', name: 'Test Project', description: 'Test' },
              error: null
            })
          ),
          order: vi.fn(() =>
            Promise.resolve({
              data: [],
              error: null
            })
          )
        })),
        order: vi.fn(() =>
          Promise.resolve({
            data: [],
            error: null
          })
        )
      })),
      insert: vi.fn(() => ({
        select: vi.fn(() =>
          Promise.resolve({
            data: [],
            error: null
          })
        )
      }))
    }))
  }
}));

describe('Tasks Services', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getProjects', () => {
    // Test: Lấy danh sách tất cả projects từ database
    it('should return projects array', async () => {
      const projects = await getProjects();
      expect(Array.isArray(projects)).toBe(true);
    });
  });

  describe('getProjectInfo', () => {
    // Test: Lấy thông tin chi tiết của một project theo ID
    it('should return project info for valid project ID', async () => {
      const projectInfo = await getProjectInfo('1');
      expect(projectInfo).toHaveProperty('id');
      expect(projectInfo).toHaveProperty('name');
      expect(projectInfo).toHaveProperty('description');
    });
  });

  describe('getTasksByProject', () => {
    // Test: Lấy danh sách tasks của một project cụ thể
    it('should return tasks for a project', async () => {
      const tasks = await getTasksByProject('1');
      expect(Array.isArray(tasks)).toBe(true);
    });
  });

  describe('getTeamMembersByProject', () => {
    // Test: Lấy danh sách team members của một project
    it('should return team members for a project', async () => {
      const members = await getTeamMembersByProject('1');
      expect(Array.isArray(members)).toBe(true);
    });
  });

  describe('saveTasksToDatabase', () => {
    // Test: Lưu danh sách tasks vào database thành công
    it('should save tasks to database successfully', async () => {
      const mockTasks = [
        {
          id: 'task-1',
          title: 'Test Task 1',
          type: 'feature' as const,
          estimate_pt: 5,
          assignee: 'user-1',
          due_date: '2024-01-15',
          project_id: 'project-1',
          status: 'todo' as const,
          created_at: '2024-01-01T00:00:00Z'
        }
      ];

      const mockSavedTasks = [{ ...mockTasks[0], id: 'saved-task-1' }];

      // Mock successful insert
      vi.mocked(supabase.from).mockReturnValue({
        insert: vi.fn().mockReturnValue({
          select: vi.fn().mockResolvedValue({
            data: mockSavedTasks,
            error: null
          })
        })
      } as any);

      const result = await saveTasksToDatabase(mockTasks);

      expect(result).toEqual(mockSavedTasks);
      expect(supabase.from).toHaveBeenCalledWith('tasks');
    });

    // Test: Xử lý lỗi khi database insert thất bại
    it('should throw error when database insert fails', async () => {
      const mockTasks = [
        {
          id: 'task-1',
          title: 'Test Task 1',
          type: 'feature' as const,
          estimate_pt: 5,
          assignee: 'user-1',
          due_date: '2024-01-15',
          project_id: 'project-1',
          status: 'todo' as const,
          created_at: '2024-01-01T00:00:00Z'
        }
      ];

      // Mock failed insert
      vi.mocked(supabase.from).mockReturnValue({
        insert: vi.fn().mockReturnValue({
          select: vi.fn().mockResolvedValue({
            data: null,
            error: { message: 'Database error' }
          })
        })
      } as any);

      await expect(saveTasksToDatabase(mockTasks)).rejects.toThrow(
        'Failed to save tasks: Database error'
      );
    });

    // Test: Trả về mảng rỗng khi database không trả về data
    it('should return empty array when no data returned', async () => {
      const mockTasks: GeneratedTask[] = [];

      // Mock empty response
      vi.mocked(supabase.from).mockReturnValue({
        insert: vi.fn().mockReturnValue({
          select: vi.fn().mockResolvedValue({
            data: null,
            error: null
          })
        })
      } as any);

      const result = await saveTasksToDatabase(mockTasks);
      expect(result).toEqual([]);
    });
  });

  // Error scenarios for getProjects
  describe('getProjects error scenarios', () => {
    // Test: Xử lý lỗi khi database query thất bại
    it('should throw error when database query fails', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Database connection failed' }
        })
      } as any);

      await expect(getProjects()).rejects.toThrow(
        'Failed to fetch projects: Database connection failed'
      );
    });

    // Test: Trả về mảng rỗng khi không có projects nào
    it('should return empty array when no projects exist', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({
          data: null,
          error: null
        })
      } as any);

      const result = await getProjects();
      expect(result).toEqual([]);
    });
  });

  // Error scenarios for getProjectInfo
  describe('getProjectInfo error scenarios', () => {
    // Test: Xử lý lỗi khi project không tồn tại
    it('should throw error when project not found', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: null,
              error: { message: 'Project not found' }
            })
          })
        })
      } as any);

      await expect(getProjectInfo('invalid-id')).rejects.toThrow(
        'Failed to fetch project: Project not found'
      );
    });

    it('should throw error when database query fails', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: null,
              error: { message: 'Database error' }
            })
          })
        })
      } as any);

      await expect(getProjectInfo('1')).rejects.toThrow(
        'Failed to fetch project: Database error'
      );
    });
  });

  // Error scenarios for getTasksByProject
  describe('getTasksByProject error scenarios', () => {
    it('should throw error when database query fails', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            order: vi.fn().mockResolvedValue({
              data: null,
              error: { message: 'Database error' }
            })
          })
        })
      } as any);

      await expect(getTasksByProject('1')).rejects.toThrow(
        'Failed to fetch tasks: Database error'
      );
    });

    it('should return empty array when no tasks exist', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            order: vi.fn().mockResolvedValue({
              data: null,
              error: null
            })
          })
        })
      } as any);

      const result = await getTasksByProject('1');
      expect(result).toEqual([]);
    });
  });

  // Error scenarios for getTeamMembersByProject
  describe('getTeamMembersByProject error scenarios', () => {
    it('should throw error when database query fails', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Database error' }
        })
      } as any);

      await expect(getTeamMembersByProject('1')).rejects.toThrow(
        'Failed to fetch users: Database error'
      );
    });

    it('should return empty array when no team members exist', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({
          data: null,
          error: null
        })
      } as any);

      const result = await getTeamMembersByProject('1');
      expect(result).toEqual([]);
    });
  });

  // Edge cases for all functions
  describe('Edge cases', () => {
    it('should handle empty project ID in getProjectInfo', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: null,
              error: { message: 'Invalid project ID' }
            })
          })
        })
      } as any);

      await expect(getProjectInfo('')).rejects.toThrow(
        'Failed to fetch project: Invalid project ID'
      );
    });

    it('should handle empty project ID in getTasksByProject', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            order: vi.fn().mockResolvedValue({
              data: [],
              error: null
            })
          })
        })
      } as any);

      const result = await getTasksByProject('');
      expect(result).toEqual([]);
    });

    it('should handle empty project ID in getTeamMembersByProject', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({
          data: [],
          error: null
        })
      } as any);

      const result = await getTeamMembersByProject('');
      expect(result).toEqual([]);
    });
  });

  // Unit tests for autoGenerateTasksFromProject - Function chính để tự động tạo tasks từ project
  describe('autoGenerateTasksFromProject', () => {
    const mockRequest: AutoGenerateTasksRequest = {
      project_id: '1',
      sprint_params: {
        duration_weeks: 2,
        start_date: '2024-01-01'
      }
    };

    // Helper function to setup mock for fallback tasks
    const setupFallbackTasksMock = () => {
      vi.mocked(supabase.from).mockImplementation((table: string) => {
        if (table === 'projects') {
          return {
            select: vi.fn().mockReturnValue({
              eq: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({
                  data: {
                    id: '1',
                    name: 'Test Project',
                    description: 'Test Description',
                    owner_id: 'user1',
                    created_at: '2024-01-01'
                  },
                  error: null
                })
              })
            })
          } as any;
        } else if (table === 'users') {
          return {
            select: vi.fn().mockResolvedValue({
              data: [
                {
                  id: 'user1',
                  email: 'dev@test.com',
                  display_name: 'Developer',
                  role: 'dev',
                  created_at: '2024-01-01'
                }
              ],
              error: null
            })
          } as any;
        } else if (table === 'tasks') {
          return {
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockResolvedValue({
                data: [
                  {
                    id: 'task1',
                    title: 'Setup Test Project project structure',
                    type: 'infra',
                    estimate_pt: 5,
                    assignee: 'user1',
                    due_date: '2024-01-01',
                    project_id: '1',
                    status: 'todo',
                    created_at: '2024-01-01T00:00:00Z'
                  },
                  {
                    id: 'task2',
                    title: 'Implement core features for Test Project',
                    type: 'feature',
                    estimate_pt: 8,
                    assignee: 'user1',
                    due_date: '2024-01-01',
                    project_id: '1',
                    status: 'todo',
                    created_at: '2024-01-01T00:00:00Z'
                  },
                  {
                    id: 'task3',
                    title: 'Add unit tests for Test Project',
                    type: 'doc',
                    estimate_pt: 3,
                    assignee: 'user1',
                    due_date: '2024-01-01',
                    project_id: '1',
                    status: 'todo',
                    created_at: '2024-01-01T00:00:00Z'
                  },
                  {
                    id: 'task4',
                    title: 'Create documentation for Test Project',
                    type: 'doc',
                    estimate_pt: 2,
                    assignee: 'user1',
                    due_date: '2024-01-01',
                    project_id: '1',
                    status: 'todo',
                    created_at: '2024-01-01T00:00:00Z'
                  }
                ],
                error: null
              })
            })
          } as any;
        }
        return {} as any;
      });
    };

    beforeEach(() => {
      // Reset all mocks
      vi.clearAllMocks();

      // Mock supabase.from to return different mocks based on table name
      vi.mocked(supabase.from).mockImplementation((table: string) => {
        if (table === 'projects') {
          return {
            select: vi.fn().mockReturnValue({
              eq: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({
                  data: {
                    id: '1',
                    name: 'Test Project',
                    description: 'Test Description',
                    owner_id: 'user1',
                    created_at: '2024-01-01'
                  },
                  error: null
                })
              })
            })
          } as any;
        } else if (table === 'users') {
          return {
            select: vi.fn().mockResolvedValue({
              data: [
                {
                  id: 'user1',
                  email: 'dev@test.com',
                  display_name: 'Developer',
                  role: 'dev',
                  created_at: '2024-01-01'
                }
              ],
              error: null
            })
          } as any;
        } else if (table === 'tasks') {
          return {
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockResolvedValue({
                data: [
                  {
                    id: 'task1',
                    title: 'Test Task',
                    type: 'feature',
                    estimate_pt: 5,
                    assignee: 'user1',
                    due_date: '2024-01-15',
                    project_id: '1',
                    status: 'todo',
                    created_at: '2024-01-01T00:00:00Z'
                  }
                ],
                error: null
              })
            })
          } as any;
        }
        return {} as any;
      });

      // Mock fetch for AI call
      global.fetch = vi.fn().mockResolvedValue({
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
                            id: 'task1',
                            title: 'Test Task',
                            type: 'feature',
                            estimate_pt: 5,
                            assignee: 'user1',
                            due_date: '2024-01-15',
                            project_id: '1',
                            status: 'todo',
                            created_at: '2024-01-01T00:00:00Z'
                          }
                        ],
                        task_details: {},
                        warnings: [],
                        sprint_plan: {
                          sprint_number: 1,
                          duration_weeks: 2,
                          start_date: '2024-01-01',
                          end_date: '2024-01-14',
                          total_capacity: 16,
                          total_committed: 5,
                          utilization_percentage: 31.25,
                          tasks: []
                        }
                      })
                    }
                  ]
                }
              }
            ]
          })
      } as Response);
    });

    // Test: Tạo tasks thành công từ project sử dụng AI
    it('should successfully generate tasks from project', async () => {
      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(true);
      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0].title).toBe('Test Task');
      expect(result.warnings).toEqual([]);
      expect(result.sprint_plan).toBeDefined();
    });

    // Test: Xử lý lỗi khi project không tồn tại
    it('should handle project not found error', async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: null,
              error: { message: 'Project not found' }
            })
          })
        })
      } as any);

      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(false);
      expect(result.tasks).toEqual([]);
      expect(result.error).toContain('Project not found');
    });

    // Test: Xử lý lỗi khi không thể lấy team members
    it('should handle team members fetch error', async () => {
      vi.mocked(supabase.from).mockReturnValueOnce({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: {
                id: '1',
                name: 'Test Project',
                description: 'Test Description',
                owner_id: 'user1',
                created_at: '2024-01-01'
              },
              error: null
            })
          })
        })
      } as any);

      vi.mocked(supabase.from).mockReturnValueOnce({
        select: vi.fn().mockResolvedValue({
          data: null,
          error: { message: 'Failed to fetch users' }
        })
      } as any);

      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(false);
      expect(result.tasks).toEqual([]);
      expect(result.error).toContain('Failed to fetch users');
    });

    // Test: Sử dụng sprint params mặc định khi không được cung cấp
    it('should use default sprint params when not provided', async () => {
      const requestWithoutSprint = {
        project_id: '1'
      } as AutoGenerateTasksRequest;

      const result = await autoGenerateTasksFromProject(requestWithoutSprint);

      expect(result.success).toBe(true);
      expect(result.sprint_plan.duration_weeks).toBe(2);
      expect(result.sprint_plan.start_date).toBeDefined();
    });

    // Test: Xử lý khi AI service thất bại và sử dụng fallback
    it('should handle AI service failure and use fallback', async () => {
      global.fetch = vi
        .fn()
        .mockRejectedValue(new Error('AI service unavailable'));
      setupFallbackTasksMock();

      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(true);
      expect(result.tasks).toHaveLength(4); // Fallback tasks
      expect(result.warnings).toContain(
        'Using fallback auto task generation - AI service unavailable'
      );
    });

    // Test: Xử lý khi AI trả về response không hợp lệ
    it('should handle invalid AI response', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve({
            candidates: [
              {
                content: {
                  parts: [
                    {
                      text: 'Invalid JSON response'
                    }
                  ]
                }
              }
            ]
          })
      } as Response);
      setupFallbackTasksMock();

      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(true);
      expect(result.tasks).toHaveLength(4); // Fallback tasks
      expect(result.warnings).toContain(
        'Using fallback auto task generation - AI service unavailable'
      );
    });

    // Test: Xử lý khi AI trả về response rỗng
    it('should handle empty AI response', async () => {
      global.fetch = vi.fn().mockResolvedValue({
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
      setupFallbackTasksMock();

      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(true);
      expect(result.tasks).toHaveLength(4); // Fallback tasks
    });

    // Test: Xử lý khi AI trả về tasks không phải array
    it('should handle AI response with invalid tasks array', async () => {
      global.fetch = vi.fn().mockResolvedValue({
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
      setupFallbackTasksMock();

      const result = await autoGenerateTasksFromProject(mockRequest);

      expect(result.success).toBe(true);
      expect(result.tasks).toHaveLength(4); // Fallback tasks
    });
  });
});
