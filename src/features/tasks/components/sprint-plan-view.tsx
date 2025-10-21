// src/features/tasks/components/sprint-plan-view.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { SprintPlan } from '@/features/tasks/types';
import { Calendar, Users, Target, TrendingUp } from 'lucide-react';

interface SprintPlanViewProps {
  sprintPlan: SprintPlan;
}

export function SprintPlanView({ sprintPlan }: SprintPlanViewProps) {
  const utilizationColor =
    sprintPlan.utilization_percentage > 90
      ? 'text-red-600'
      : sprintPlan.utilization_percentage > 70
        ? 'text-yellow-600'
        : 'text-green-600';

  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <Calendar className='h-5 w-5' />
          Sprint {sprintPlan.sprint_number} Plan
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
          <div className='space-y-2'>
            <div className='text-muted-foreground flex items-center gap-2 text-sm'>
              <Calendar className='h-4 w-4' />
              Duration
            </div>
            <div className='text-2xl font-bold'>
              {sprintPlan.duration_weeks} week
              {sprintPlan.duration_weeks > 1 ? 's' : ''}
            </div>
            <div className='text-muted-foreground text-xs'>
              {new Date(sprintPlan.start_date).toLocaleDateString()} -{' '}
              {new Date(sprintPlan.end_date).toLocaleDateString()}
            </div>
          </div>

          <div className='space-y-2'>
            <div className='text-muted-foreground flex items-center gap-2 text-sm'>
              <Target className='h-4 w-4' />
              Capacity
            </div>
            <div className='text-2xl font-bold'>
              {sprintPlan.total_capacity} pts
            </div>
            <div className='text-muted-foreground text-xs'>
              Team total capacity
            </div>
          </div>

          <div className='space-y-2'>
            <div className='text-muted-foreground flex items-center gap-2 text-sm'>
              <TrendingUp className='h-4 w-4' />
              Committed
            </div>
            <div className='text-2xl font-bold'>
              {sprintPlan.total_committed} pts
            </div>
            <div className='text-muted-foreground text-xs'>Tasks assigned</div>
          </div>

          <div className='space-y-2'>
            <div className='text-muted-foreground flex items-center gap-2 text-sm'>
              <Users className='h-4 w-4' />
              Utilization
            </div>
            <div className={`text-2xl font-bold ${utilizationColor}`}>
              {sprintPlan.utilization_percentage.toFixed(1)}%
            </div>
            <Progress
              value={sprintPlan.utilization_percentage}
              className='h-2'
            />
          </div>
        </div>

        {sprintPlan.utilization_percentage > 100 && (
          <div className='mt-4 rounded-lg border border-red-200 bg-red-50 p-3'>
            <div className='flex items-center gap-2 text-red-800'>
              <Target className='h-4 w-4' />
              <span className='font-medium'>Overcommitted!</span>
            </div>
            <p className='mt-1 text-sm text-red-700'>
              Team is overcommitted by {sprintPlan.utilization_percentage - 100}
              %. Consider reducing scope or extending timeline.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
