-- src/supabase/migrations/20250117000000_add_test_data.sql

-- Insert test users với roles và skills khác nhau
INSERT INTO public.users (id, email, display_name, role, created_at) VALUES
-- Project Manager
('550e8400-e29b-41d4-a716-446655440001', 'pm@example.com', 'Alice Johnson', 'pm', now()),
-- Senior Developers
('550e8400-e29b-41d4-a716-446655440002', 'john.doe@example.com', 'John Doe', 'dev', now()),
('550e8400-e29b-41d4-a716-446655440003', 'sarah.wilson@example.com', 'Sarah Wilson', 'dev', now()),
-- Junior Developer
('550e8400-e29b-41d4-a716-446655440004', 'mike.chen@example.com', 'Mike Chen', 'dev', now()),
-- QA Engineer
('550e8400-e29b-41d4-a716-446655440005', 'lisa.garcia@example.com', 'Lisa Garcia', 'qa', now()),
-- DevOps Engineer
('550e8400-e29b-41d4-a716-446655440006', 'david.brown@example.com', 'David Brown', 'dev', now()),
-- UI/UX Designer
('550e8400-e29b-41d4-a716-446655440007', 'emma.davis@example.com', 'Emma Davis', 'dev', now()),
-- Admin
('550e8400-e29b-41d4-a716-446655440008', 'admin@example.com', 'Admin User', 'admin', now());

-- Insert test projects với descriptions chi tiết
INSERT INTO public.projects (id, owner_id, name, description, created_at) VALUES
-- E-commerce Platform
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 
 'E-commerce Platform', 
 'Build a modern e-commerce platform with React frontend, Node.js backend, and PostgreSQL database. Features include user authentication, product catalog, shopping cart, payment processing with Stripe, order management, admin dashboard, and mobile responsiveness. The platform should support multiple vendors, inventory management, real-time notifications, and analytics dashboard.',
 now()),

-- Task Management System
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001',
 'AI-Powered Task Management System',
 'Develop an intelligent task management system that uses AI to automatically assign tasks to team members based on their skills, workload, and availability. Features include project management, sprint planning, time tracking, progress monitoring, team collaboration tools, and AI-powered insights for productivity optimization.',
 now()),

-- Mobile Banking App
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001',
 'Mobile Banking Application',
 'Create a secure mobile banking application for iOS and Android with features like account management, money transfers, bill payments, investment tracking, loan applications, biometric authentication, push notifications, and integration with core banking systems. Must comply with financial regulations and security standards.',
 now()),

-- Healthcare Management System
('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440001',
 'Healthcare Patient Management System',
 'Build a comprehensive healthcare management system for hospitals and clinics. Features include patient registration, appointment scheduling, medical records management, prescription management, billing and insurance processing, lab results integration, telemedicine capabilities, and compliance with HIPAA regulations.',
 now()),

-- Learning Management System
('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440001',
 'Online Learning Platform',
 'Develop an online learning management system with course creation tools, video streaming, interactive quizzes, progress tracking, certificate generation, discussion forums, live classes, mobile app, and analytics dashboard. Support for multiple instructors, student enrollment, and payment processing.',
 now()),

-- IoT Smart Home System
('660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440001',
 'Smart Home IoT Platform',
 'Create an IoT platform for smart home automation with device connectivity, real-time monitoring, energy management, security systems, voice control integration, mobile app control, data analytics, and machine learning for predictive maintenance. Support for various IoT protocols and third-party device integrations.',
 now()),

-- Social Media Analytics Tool
('660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440001',
 'Social Media Analytics Dashboard',
 'Build a comprehensive social media analytics tool that aggregates data from multiple platforms (Facebook, Twitter, Instagram, LinkedIn), provides sentiment analysis, engagement metrics, competitor analysis, content performance tracking, influencer identification, and automated reporting with customizable dashboards.',
 now()),

-- Blockchain Voting System
('660e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440001',
 'Blockchain-Based Voting System',
 'Develop a secure and transparent voting system using blockchain technology. Features include voter registration, identity verification, secure voting process, real-time results, audit trails, mobile voting support, and integration with government databases while ensuring anonymity and preventing fraud.',
 now());

-- Insert some existing tasks để test (optional)
INSERT INTO public.tasks (id, project_id, title, type, status, assignee, estimate_pt, due_date, created_at) VALUES
-- E-commerce Platform tasks
('770e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'Setup project infrastructure', 'infra', 'done', '550e8400-e29b-41d4-a716-446655440002', 5, '2024-01-15', now() - interval '10 days'),
('770e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', 'Implement user authentication', 'feature', 'doing', '550e8400-e29b-41d4-a716-446655440003', 8, '2024-01-20', now() - interval '5 days'),
('770e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440001', 'Create product catalog API', 'feature', 'todo', '550e8400-e29b-41d4-a716-446655440004', 13, '2024-01-25', now() - interval '2 days'),

-- Task Management System tasks
('770e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440002', 'Design database schema', 'infra', 'done', '550e8400-e29b-41d4-a716-446655440002', 3, '2024-01-10', now() - interval '15 days'),
('770e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440002', 'Implement AI task assignment algorithm', 'feature', 'todo', '550e8400-e29b-41d4-a716-446655440003', 21, '2024-02-01', now() - interval '1 day');

-- Insert test cases để có context đầy đủ
INSERT INTO public.test_cases (id, project_id, title, area, preconditions, steps, expected, priority, owner, created_at) VALUES
-- E-commerce Platform test cases
('880e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'User Login Test', 'Auth', 'User has valid account', '1. Navigate to login page\n2. Enter valid credentials\n3. Click login button', 'User should be redirected to dashboard', 'P0', '550e8400-e29b-41d4-a716-446655440005', now()),
('880e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', 'Add to Cart Test', 'UI', 'User is logged in and product page is loaded', '1. Select product\n2. Choose quantity\n3. Click add to cart', 'Product should be added to cart with correct quantity', 'P0', '550e8400-e29b-41d4-a716-446655440005', now()),
('880e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440001', 'Payment Processing Test', 'Payment', 'User has items in cart', '1. Proceed to checkout\n2. Enter payment details\n3. Submit payment', 'Payment should be processed successfully', 'P0', '550e8400-e29b-41d4-a716-446655440005', now()),

-- Task Management System test cases
('880e8400-e29b-41d4-a716-446655440004', '660e8400-e29b-41d4-a716-446655440002', 'AI Task Assignment Test', 'AI', 'Project and team members exist', '1. Create new project\n2. Add team members\n3. Generate tasks', 'Tasks should be assigned based on skills and workload', 'P0', '550e8400-e29b-41d4-a716-446655440005', now()),
('880e8400-e29b-41d4-a716-446655440005', '660e8400-e29b-41d4-a716-446655440002', 'Sprint Planning Test', 'Planning', 'Tasks are available', '1. Create new sprint\n2. Add tasks to sprint\n3. Review capacity', 'Sprint should be balanced and within team capacity', 'P1', '550e8400-e29b-41d4-a716-446655440005', now());

-- Insert prompts để có context về AI features
INSERT INTO public.prompts (id, project_id, title, body, tags, created_by, created_at) VALUES
-- E-commerce Platform prompts
('990e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'E-commerce Development Prompt', 
 'You are developing a modern e-commerce platform. Focus on creating a scalable, secure, and user-friendly application. Key considerations: microservices architecture, payment security, mobile responsiveness, SEO optimization, and performance. Use modern technologies like React, Node.js, PostgreSQL, Redis, and Docker.',
 'ecommerce,react,nodejs,postgresql', '550e8400-e29b-41d4-a716-446655440001', now()),

-- Task Management System prompts
('990e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440002', 'AI Task Management Prompt',
 'You are building an AI-powered task management system. The AI should intelligently assign tasks based on team member skills, current workload, project priorities, and dependencies. Consider factors like: skill matching, capacity planning, deadline management, and team collaboration. Use machine learning for continuous improvement.',
 'ai,task-management,ml,productivity', '550e8400-e29b-41d4-a716-446655440001', now()),

-- Mobile Banking App prompts
('990e8400-e29b-41d4-a716-446655440003', '660e8400-e29b-41d4-a716-446655440003', 'Mobile Banking Development Prompt',
 'You are developing a secure mobile banking application. Security is paramount - implement multi-factor authentication, encryption, secure APIs, and compliance with financial regulations. Focus on user experience, performance, and accessibility. Consider both iOS and Android platforms.',
 'mobile,banking,security,fintech', '550e8400-e29b-41d4-a716-446655440001', now());

-- Insert some runs để có context về AI execution
INSERT INTO public.runs (id, prompt_id, run_type, input_json, output_json, status, duration_ms, created_at) VALUES
('aa0e8400-e29b-41d4-a716-446655440001', '990e8400-e29b-41d4-a716-446655440001', 'generate_uc', 
 '{"project_type": "ecommerce", "features": ["auth", "catalog", "cart", "payment"]}',
 '{"user_stories": ["As a user, I want to browse products", "As a user, I want to add items to cart"]}',
 'done', 5000, now() - interval '3 days'),

('aa0e8400-e29b-41d4-a716-446655440002', '990e8400-e29b-41d4-a716-446655440002', 'gen_sequence',
 '{"task": "Implement AI task assignment", "complexity": "high"}',
 '{"sequence": ["Analyze team skills", "Calculate workload", "Assign tasks", "Validate assignment"]}',
 'done', 8000, now() - interval '1 day');

-- Insert artifacts để có context về deliverables
INSERT INTO public.artifacts (id, project_id, run_id, kind, uri, meta, created_at) VALUES
('bb0e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'aa0e8400-e29b-41d4-a716-446655440001', 'uc', 
 'https://docs.example.com/ecommerce-user-stories.pdf', 
 '{"format": "pdf", "pages": 15, "version": "1.0"}', now() - interval '3 days'),

('bb0e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440002', 'aa0e8400-e29b-41d4-a716-446655440002', 'sequence',
 'https://docs.example.com/ai-task-assignment-flow.pdf',
 '{"format": "pdf", "pages": 8, "version": "1.0"}', now() - interval '1 day');