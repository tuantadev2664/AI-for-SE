// src/features/tasks/components/sprint-config.tsx
'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { SprintParams } from '@/features/tasks/types';

interface SprintConfigProps {
  value: SprintParams;
  onChange: (config: SprintParams) => void;
  disabled?: boolean;
}

export function SprintConfig({ value, onChange, disabled }: SprintConfigProps) {
  const handleDurationChange = (duration: string) => {
    onChange({
      ...value,
      duration_weeks: parseInt(duration)
    });
  };

  const handleStartDateChange = (date: string) => {
    onChange({
      ...value,
      start_date: date
    });
  };

  const calculateEndDate = () => {
    const start = new Date(value.start_date);
    const end = new Date(
      start.getTime() + value.duration_weeks * 7 * 24 * 60 * 60 * 1000
    );
    return end.toISOString().split('T')[0];
  };

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-2 gap-4'>
        <div className='space-y-2'>
          <Label htmlFor='duration'>Sprint Duration</Label>
          <Select
            value={value.duration_weeks.toString()}
            onValueChange={handleDurationChange}
            disabled={disabled}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='1'>1 week</SelectItem>
              <SelectItem value='2'>2 weeks</SelectItem>
              <SelectItem value='3'>3 weeks</SelectItem>
              <SelectItem value='4'>4 weeks</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className='space-y-2'>
          <Label htmlFor='start-date'>Start Date</Label>
          <Input
            id='start-date'
            type='date'
            value={value.start_date}
            onChange={(e) => handleStartDateChange(e.target.value)}
            disabled={disabled}
          />
        </div>
      </div>

      <Card>
        <CardContent className='pt-4'>
          <div className='space-y-2'>
            <h4 className='text-sm font-semibold'>Sprint Timeline</h4>
            <div className='text-muted-foreground text-sm'>
              <div>
                Start: {new Date(value.start_date).toLocaleDateString()}
              </div>
              <div>
                End: {new Date(calculateEndDate()).toLocaleDateString()}
              </div>
              <div>
                Duration: {value.duration_weeks} week
                {value.duration_weeks > 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
