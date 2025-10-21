// src/features/tasks/components/generated-tasks-list.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Task, AITaskResponse } from '@/features/tasks/types';
import { CheckCircle, Clock, User, AlertTriangle, Save } from 'lucide-react';
import { useState } from 'react';
import { useTeamMembers } from '@/features/tasks/hooks/use-tasks.query';

interface GeneratedTasksListProps {
  tasks: Task[];
  taskDetails: AITaskResponse['task_details'];
  warnings: string[];
}

export function GeneratedTasksList({
  tasks,
  taskDetails,
  warnings
}: GeneratedTasksListProps) {
  const [savedTasks, setSavedTasks] = useState<Set<string>>(new Set());
  const { teamMembers, loading: teamLoading } = useTeamMembers('project_id');

  const getTaskTypeColor = (type: string) => {
    switch (type) {
      case 'feature':
        return 'bg-blue-100 text-blue-800';
      case 'bug':
        return 'bg-red-100 text-red-800';
      case 'doc':
        return 'bg-green-100 text-green-800';
      case 'infra':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'P0':
        return 'bg-red-100 text-red-800';
      case 'P1':
        return 'bg-yellow-100 text-yellow-800';
      case 'P2':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  const getAssigneeName = (assigneeId: string | null) => {
    if (!assigneeId) return null;
    const member = teamMembers.find((m) => m.id === assigneeId);
    return member ? member.display_name || member.email : 'Unknown User';
  };

  const handleSaveTask = async (taskId: string) => {
    // Implement save task logic
    setSavedTasks((prev) => new Set([...Array.from(prev), taskId]));
  };

  return (
    <div className='space-y-4'>
      {/* Warnings */}
      {warnings.length > 0 && (
        <Alert>
          <AlertTriangle className='h-4 w-4' />
          <AlertDescription>
            <div className='space-y-1'>
              <strong>Warnings:</strong>
              <ul className='list-inside list-disc space-y-1'>
                {warnings.map((warning, index) => (
                  <li key={index} className='text-sm'>
                    {warning}
                  </li>
                ))}
              </ul>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Tasks List */}
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center justify-between'>
            <span>Generated Tasks ({tasks.length})</span>
            <Button size='sm' variant='outline'>
              <Save className='mr-2 h-4 w-4' />
              Save All Tasks
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            {tasks.map((task) => {
              const details = taskDetails[task.id];
              const isSaved = savedTasks.has(task.id);
              const assigneeName = getAssigneeName(task.assignee);

              return (
                <Card
                  key={task.id}
                  className={`${isSaved ? 'border-green-200 bg-green-50' : ''}`}
                >
                  <CardContent className='pt-4'>
                    <div className='flex items-start justify-between'>
                      <div className='flex-1 space-y-2'>
                        <div className='flex items-center gap-2'>
                          <h4 className='font-semibold'>{task.title}</h4>
                          {isSaved && (
                            <CheckCircle className='h-4 w-4 text-green-600' />
                          )}
                        </div>

                        {details?.description && (
                          <p className='text-muted-foreground text-sm'>
                            {details.description}
                          </p>
                        )}

                        <div className='flex flex-wrap items-center gap-2'>
                          <Badge className={getTaskTypeColor(task.type)}>
                            {task.type}
                          </Badge>

                          {details?.priority && (
                            <Badge
                              className={getPriorityColor(details.priority)}
                            >
                              {details.priority}
                            </Badge>
                          )}

                          {task.estimate_pt && (
                            <Badge variant='outline'>
                              {task.estimate_pt} pts
                            </Badge>
                          )}

                          {task.assignee && assigneeName && (
                            <div className='text-muted-foreground flex items-center gap-1 text-sm'>
                              <User className='h-3 w-3' />
                              <span className='font-medium'>
                                {assigneeName}
                              </span>
                            </div>
                          )}

                          {!task.assignee && (
                            <div className='text-muted-foreground flex items-center gap-1 text-sm'>
                              <User className='h-3 w-3' />
                              <span className='italic'>Unassigned</span>
                            </div>
                          )}

                          {task.due_date && (
                            <div className='text-muted-foreground flex items-center gap-1 text-sm'>
                              <Clock className='h-3 w-3' />
                              {new Date(task.due_date).toLocaleDateString()}
                            </div>
                          )}
                        </div>

                        {details?.reasoning && (
                          <div className='text-muted-foreground bg-muted rounded p-2 text-xs'>
                            <strong>AI Reasoning:</strong> {details.reasoning}
                          </div>
                        )}

                        {details?.dependencies &&
                          details.dependencies.length > 0 && (
                            <div className='text-muted-foreground text-xs'>
                              <strong>Dependencies:</strong>{' '}
                              {details.dependencies.join(', ')}
                            </div>
                          )}
                      </div>

                      <Button
                        size='sm'
                        variant={isSaved ? 'outline' : 'default'}
                        onClick={() => handleSaveTask(task.id)}
                        disabled={isSaved}
                      >
                        {isSaved ? 'Saved' : 'Save Task'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
