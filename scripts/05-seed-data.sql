-- Seed data for testing

-- Insert a default school
INSERT INTO schools (id, name, address, phone, email, website)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Springfield High School',
  '123 Education Lane, Springfield, ST 12345',
  '+1-555-0100',
  'info@springfieldhigh.edu',
  'https://springfieldhigh.edu'
) ON CONFLICT DO NOTHING;

-- Insert demo users
INSERT INTO users (id, email, role, first_name, last_name, phone)
VALUES 
  ('10000000-0000-0000-0000-000000000001', 'admin@school.com', 'admin', 'Admin', 'User', '+1-555-0101'),
  ('20000000-0000-0000-0000-000000000001', 'teacher@school.com', 'teacher', 'John', 'Smith', '+1-555-0102'),
  ('30000000-0000-0000-0000-000000000001', 'student@school.com', 'student', 'Emma', 'Johnson', '+1-555-0103'),
  ('40000000-0000-0000-0000-000000000001', 'parent@school.com', 'parent', 'Michael', 'Johnson', '+1-555-0104')
ON CONFLICT DO NOTHING;

-- Insert demo teacher
INSERT INTO teachers (user_id, school_id, employee_number, department, subjects, hire_date, status)
VALUES (
  '20000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000001',
  'T001',
  'Mathematics',
  ARRAY['Mathematics', 'Physics'],
  '2020-08-01',
  'active'
) ON CONFLICT DO NOTHING;

-- Insert demo student
INSERT INTO students (id, user_id, school_id, student_number, date_of_birth, grade, enrollment_date, status, emergency_contact)
VALUES (
  '30000000-0000-0000-0000-000000000001',
  '30000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000001',
  'S001',
  '2008-05-15',
  '10',
  '2023-08-01',
  'active',
  '{"name": "Michael Johnson", "phone": "+1-555-0104", "relationship": "Father"}'::jsonb
) ON CONFLICT DO NOTHING;

-- Insert demo parent
INSERT INTO parents (user_id, school_id, student_ids, relationship, occupation)
VALUES (
  '40000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000001',
  ARRAY['30000000-0000-0000-0000-000000000001']::UUID[],
  'father',
  'Engineer'
) ON CONFLICT DO NOTHING;

-- Insert demo subjects
INSERT INTO subjects (school_id, name, code, description, credits)
VALUES 
  ('00000000-0000-0000-0000-000000000001', 'Mathematics', 'MATH101', 'Algebra and Geometry', 4),
  ('00000000-0000-0000-0000-000000000001', 'Physics', 'PHYS101', 'Introduction to Physics', 4),
  ('00000000-0000-0000-0000-000000000001', 'English', 'ENG101', 'English Literature', 3),
  ('00000000-0000-0000-0000-000000000001', 'History', 'HIST101', 'World History', 3),
  ('00000000-0000-0000-0000-000000000001', 'Chemistry', 'CHEM101', 'General Chemistry', 4)
ON CONFLICT DO NOTHING;

-- Insert demo classes
INSERT INTO classes (school_id, name, grade, section, academic_year, teacher_id, room, capacity, schedule)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Mathematics 10A',
  '10',
  'A',
  '2024-2025',
  (SELECT id FROM teachers WHERE employee_number = 'T001'),
  '101',
  30,
  '[
    {"dayOfWeek": "monday", "startTime": "09:00", "endTime": "10:00", "subject": "Mathematics"},
    {"dayOfWeek": "wednesday", "startTime": "09:00", "endTime": "10:00", "subject": "Mathematics"},
    {"dayOfWeek": "friday", "startTime": "09:00", "endTime": "10:00", "subject": "Mathematics"}
  ]'::jsonb
) ON CONFLICT DO NOTHING;

-- Insert demo enrollment
INSERT INTO enrollments (student_id, class_id, enrollment_date, status)
VALUES (
  '30000000-0000-0000-0000-000000000001',
  (SELECT id FROM classes WHERE name = 'Mathematics 10A'),
  '2024-08-01',
  'active'
) ON CONFLICT DO NOTHING;

-- Insert demo attendance records
INSERT INTO attendance (student_id, class_id, date, status, marked_by)
SELECT 
  '30000000-0000-0000-0000-000000000001',
  (SELECT id FROM classes WHERE name = 'Mathematics 10A'),
  CURRENT_DATE - (n || ' days')::interval,
  CASE WHEN random() < 0.9 THEN 'present' ELSE 'absent' END,
  '20000000-0000-0000-0000-000000000001'
FROM generate_series(1, 30) n
ON CONFLICT DO NOTHING;

-- Insert demo grades
INSERT INTO grades (student_id, class_id, subject_id, assessment_type, assessment_name, score, max_score, percentage, letter_grade, date, teacher_id)
VALUES 
  (
    '30000000-0000-0000-0000-000000000001',
    (SELECT id FROM classes WHERE name = 'Mathematics 10A'),
    (SELECT id FROM subjects WHERE code = 'MATH101'),
    'quiz',
    'Quiz 1: Algebra Basics',
    85,
    100,
    85.00,
    'B',
    CURRENT_DATE - 20,
    '20000000-0000-0000-0000-000000000001'
  ),
  (
    '30000000-0000-0000-0000-000000000001',
    (SELECT id FROM classes WHERE name = 'Mathematics 10A'),
    (SELECT id FROM subjects WHERE code = 'MATH101'),
    'test',
    'Test 1: Geometry',
    92,
    100,
    92.00,
    'A',
    CURRENT_DATE - 10,
    '20000000-0000-0000-0000-000000000001'
  )
ON CONFLICT DO NOTHING;

-- Insert demo payments
INSERT INTO payments (student_id, school_id, amount, currency, type, status, due_date, description)
VALUES 
  (
    '30000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001',
    5000.00,
    'USD',
    'tuition',
    'completed',
    CURRENT_DATE - 30,
    'Fall Semester Tuition 2024'
  ),
  (
    '30000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001',
    5000.00,
    'USD',
    'tuition',
    'pending',
    CURRENT_DATE + 30,
    'Spring Semester Tuition 2025'
  )
ON CONFLICT DO NOTHING;

-- Insert demo announcements
INSERT INTO announcements (school_id, title, content, author_id, target_roles, priority, publish_date)
VALUES 
  (
    '00000000-0000-0000-0000-000000000001',
    'Welcome to the New Academic Year',
    'We are excited to welcome all students and parents to the 2024-2025 academic year. Classes begin on August 1st.',
    '10000000-0000-0000-0000-000000000001',
    ARRAY['student', 'parent', 'teacher'],
    'high',
    CURRENT_DATE - 5
  ),
  (
    '00000000-0000-0000-0000-000000000001',
    'Parent-Teacher Conference',
    'Parent-teacher conferences will be held on October 15th. Please schedule your appointments through the portal.',
    '10000000-0000-0000-0000-000000000001',
    ARRAY['parent', 'teacher'],
    'medium',
    CURRENT_DATE - 2
  )
ON CONFLICT DO NOTHING;

-- Insert demo events
INSERT INTO events (school_id, title, description, event_type, start_date, end_date, location, organizer_id, target_roles)
VALUES 
  (
    '00000000-0000-0000-0000-000000000001',
    'Science Fair',
    'Annual science fair showcasing student projects',
    'Academic',
    CURRENT_DATE + 15,
    CURRENT_DATE + 15,
    'Main Auditorium',
    '10000000-0000-0000-0000-000000000001',
    ARRAY['student', 'parent', 'teacher']
  ),
  (
    '00000000-0000-0000-0000-000000000001',
    'Sports Day',
    'Inter-class sports competition',
    'Sports',
    CURRENT_DATE + 30,
    CURRENT_DATE + 30,
    'School Grounds',
    '10000000-0000-0000-0000-000000000001',
    ARRAY['student', 'parent', 'teacher']
  )
ON CONFLICT DO NOTHING;
