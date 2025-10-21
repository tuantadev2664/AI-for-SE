// src/features/tasks/hooks/use-tasks.ts
'use client';

import { useEffect, useState } from 'react';
import {
  autoGenerateTasksFromProject,
  getProjects,
  getTasksByProject,
  getTeamMembersByProject
} from '@/features/tasks/services/tasks.services';
import {
  AutoGenerateTasksRequest,
  GenerateTasksResponse,
  Project,
  Task,
  TeamMember
} from '@/features/tasks/types';

export function useAutoGenerateTasks() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerateTasksResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateTasks = async (request: AutoGenerateTasksRequest) => {
    setIsGenerating(true);
    setError(null);
    setResult(null);

    try {
      const response = await autoGenerateTasksFromProject(request);
      setResult(response);

      if (!response.success) {
        setError(response.error || 'Failed to generate tasks');
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Auto generate tasks error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setIsGenerating(false);
  };

  return {
    generateTasks,
    isGenerating,
    result,
    error,
    reset
  };
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch projects';
      setError(errorMessage);
      console.error('Fetch projects error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const refetch = () => {
    fetchProjects();
  };

  return {
    projects,
    loading,
    error,
    refetch
  };
}

export function useTeamMembers(projectId: string | null) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTeamMembers = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTeamMembersByProject(id);
      setTeamMembers(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch team members';
      setError(errorMessage);
      console.error('Fetch team members error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      fetchTeamMembers(projectId);
    } else {
      setTeamMembers([]);
    }
  }, [projectId]);

  const refetch = () => {
    if (projectId) {
      fetchTeamMembers(projectId);
    }
  };

  return {
    teamMembers,
    loading,
    error,
    refetch
  };
}

export function useTasks(projectId: string | null) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasksByProject(id);
      setTasks(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch tasks';
      setError(errorMessage);
      console.error('Fetch tasks error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      fetchTasks(projectId);
    } else {
      setTasks([]);
    }
  }, [projectId]);

  const refetch = () => {
    if (projectId) {
      fetchTasks(projectId);
    }
  };

  return {
    tasks,
    loading,
    error,
    refetch
  };
}
