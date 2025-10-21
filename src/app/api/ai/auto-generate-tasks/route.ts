// src/app/api/test/auto-generate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { autoGenerateTasksFromProject } from '@/features/tasks/services/tasks.services';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId =
    searchParams.get('project_id') || '660e8400-e29b-41d4-a716-446655440001'; // E-commerce project

  try {
    console.log('🚀 Testing Auto Generate Tasks for project:', projectId);

    const result = await autoGenerateTasksFromProject({
      project_id: projectId,
      sprint_params: {
        duration_weeks: 2,
        start_date: '2024-01-15'
      }
    });

    console.log('✅ Result:', JSON.stringify(result, null, 2));

    return NextResponse.json({
      success: true,
      project_id: projectId,
      result
    });
  } catch (error) {
    console.error('❌ Test Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}
