// src/app/dashboard/ai-tasks/page.tsx
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Loader2,
  Sparkles,
  Users,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { ProjectSelector } from '@/features/tasks/components/project-selector';
import { SprintConfig } from '@/features/tasks/components/sprint-config';
import { GeneratedTasksList } from '@/features/tasks/components/generated-tasks-list';
import { SprintPlanView } from '@/features/tasks/components/sprint-plan-view';
import { useAutoGenerateTasks } from '@/features/tasks/hooks/use-tasks.query';
import { useTeamMembers } from '@/features/tasks/hooks/use-tasks.query';
import { Badge } from '@/components/ui/badge';

export default function AITasksPage() {
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [sprintConfig, setSprintConfig] = useState({
    duration_weeks: 2,
    start_date: new Date().toISOString().split('T')[0]
  });

  // Hooks
  const { teamMembers, loading: teamLoading } = useTeamMembers(selectedProject);
  const { generateTasks, isGenerating, result, error } = useAutoGenerateTasks();

  const handleGenerate = async () => {
    if (!selectedProject) return;

    await generateTasks({
      project_id: selectedProject,
      sprint_params: sprintConfig
    });
  };

  return (
    <div className='container mx-auto space-y-6 p-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='flex items-center gap-2 text-3xl font-bold'>
            <Sparkles className='h-8 w-8 text-purple-600' />
            AI Task Generator
          </h1>
          <p className='text-muted-foreground mt-2'>
            Let AI automatically generate and assign tasks for your project
          </p>
        </div>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
        {/* Configuration Panel */}
        <div className='space-y-6 lg:col-span-1'>
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Users className='h-5 w-5' />
                Project Selection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ProjectSelector
                value={selectedProject}
                onChange={setSelectedProject}
                disabled={isGenerating}
              />
            </CardContent>
          </Card>

          {selectedProject && (
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <Users className='h-5 w-5' />
                  Team Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                {teamLoading ? (
                  <div className='flex items-center gap-2'>
                    <Loader2 className='h-4 w-4 animate-spin' />
                    <span className='text-muted-foreground text-sm'>
                      Loading team...
                    </span>
                  </div>
                ) : (
                  <div className='space-y-2'>
                    {teamMembers.map((member) => (
                      <div
                        key={member.id}
                        className='flex items-center gap-2 text-sm'
                      >
                        <div className='h-2 w-2 rounded-full bg-green-500' />
                        <span className='font-medium'>
                          {member.display_name || member.email}
                        </span>
                        <Badge variant='outline' className='text-xs'>
                          {member.role}
                        </Badge>
                      </div>
                    ))}
                    <div className='text-muted-foreground mt-2 text-xs'>
                      {teamMembers.length} team member
                      {teamMembers.length !== 1 ? 's' : ''} available
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <Calendar className='h-5 w-5' />
                Sprint Configuration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SprintConfig
                value={sprintConfig}
                onChange={setSprintConfig}
                disabled={isGenerating}
              />
            </CardContent>
          </Card>

          <Button
            onClick={handleGenerate}
            disabled={!selectedProject || isGenerating}
            className='w-full'
            size='lg'
          >
            {isGenerating ? (
              <>
                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                Generating Tasks...
              </>
            ) : (
              <>
                <Sparkles className='mr-2 h-4 w-4' />
                Generate Tasks with AI
              </>
            )}
          </Button>

          {error && (
            <Alert variant='destructive'>
              <AlertTriangle className='h-4 w-4' />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        {/* Results Panel */}
        <div className='space-y-6 lg:col-span-2'>
          {result && (
            <>
              {/* Sprint Plan Overview */}
              <SprintPlanView sprintPlan={result.sprint_plan} />

              {/* Generated Tasks */}
              <GeneratedTasksList
                tasks={result.tasks}
                taskDetails={result.task_details}
                warnings={result.warnings}
              />
            </>
          )}

          {!result && !isGenerating && (
            <Card>
              <CardContent className='flex flex-col items-center justify-center py-12'>
                <Sparkles className='text-muted-foreground mb-4 h-12 w-12' />
                <h3 className='mb-2 text-lg font-semibold'>
                  Ready to Generate Tasks
                </h3>
                <p className='text-muted-foreground text-center'>
                  Select a project and configure your sprint to get started with
                  AI-powered task generation.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
