// src/features/tasks/components/project-selector.tsx
'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2 } from 'lucide-react';
import { useProjects } from '@/features/tasks/hooks/use-tasks.query';

interface ProjectSelectorProps {
  value: string;
  onChange: (projectId: string) => void;
  disabled?: boolean;
}

export function ProjectSelector({
  value,
  onChange,
  disabled
}: ProjectSelectorProps) {
  const { projects, loading, error } = useProjects();

  if (loading) {
    return (
      <div className='space-y-2'>
        <div className='bg-muted flex h-10 animate-pulse items-center justify-center rounded'>
          <Loader2 className='h-4 w-4 animate-spin' />
        </div>
        <div className='text-muted-foreground text-sm'>Loading projects...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='space-y-2'>
        <div className='flex h-10 items-center justify-center rounded border border-red-200 bg-red-50 text-red-600'>
          Failed to load projects
        </div>
        <div className='text-sm text-red-600'>{error}</div>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger>
          <SelectValue placeholder='Select a project...' />
        </SelectTrigger>
        <SelectContent>
          {projects.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              <div className='flex w-full items-center justify-between'>
                <span className='font-medium'>{project.name}</span>
                <Badge variant='outline' className='ml-2'>
                  {project.description ? 'Has Description' : 'No Description'}
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {value && (
        <Card>
          <CardContent className='pt-4'>
            {(() => {
              const project = projects.find((p) => p.id === value);
              return project ? (
                <div className='space-y-2'>
                  <h4 className='font-semibold'>{project.name}</h4>
                  <p className='text-muted-foreground text-sm'>
                    {project.description || 'No description available'}
                  </p>
                  <div className='text-muted-foreground flex items-center gap-2 text-xs'>
                    <span>
                      Created:{' '}
                      {new Date(project.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ) : null;
            })()}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
