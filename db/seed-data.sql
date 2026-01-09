-- Seed data for TaskSwift (dev only)
-- Run: psql -U <user> -d taskswift -f db/seed-data.sql

-- Note: This script assumes uuid-ossp extension is enabled and tables created per project schema.

-- Branches (Masasa, Ruwa, Highlands)
INSERT INTO branches (id, name, location) VALUES
('11111111-1111-1111-1111-111111111111', 'Masasa', 'Masasa Province'),
('22222222-2222-2222-2222-222222222222', 'Ruwa', 'Ruwa Region'),
('33333333-3333-3333-3333-333333333333', 'Highlands', 'Highlands Zone');

-- Users (passwords hashed for 'password123' using bcrypt)
-- Hash example used elsewhere: $2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK

-- Admin (single)
INSERT INTO users (id, email, password, name, role, branch_id) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'admin@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'System Admin', 'admin', '11111111-1111-1111-1111-111111111111');

-- Managers (3 - one per branch)
INSERT INTO users (id, email, password, name, role, branch_id) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'manager.masasa@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Manager Masasa', 'manager', '11111111-1111-1111-1111-111111111111'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'manager.ruwa@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Manager Ruwa', 'manager', '22222222-2222-2222-2222-222222222222'),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'manager.highlands@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Manager Highlands', 'manager', '33333333-3333-3333-3333-333333333333');

-- Team leaders (3)
INSERT INTO users (id, email, password, name, role, branch_id) VALUES
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'lead1@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Team Lead 1', 'team-leader', '11111111-1111-1111-1111-111111111111'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'lead2@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Team Lead 2', 'team-leader', '22222222-2222-2222-2222-222222222222'),
('00000000-0000-0000-0000-000000000000', 'lead3@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Team Lead 3', 'team-leader', '33333333-3333-3333-3333-333333333333');

-- Staff (4) — two in Masasa, one in Ruwa, one in Highlands
INSERT INTO users (id, email, password, name, role, branch_id) VALUES
('12121212-1212-1212-1212-121212121212', 'staff1@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Staff One', 'staff', '11111111-1111-1111-1111-111111111111'),
('13131313-1313-1313-1313-131313131313', 'staff2@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Staff Two', 'staff', '11111111-1111-1111-1111-111111111111'),
('14141414-1414-1414-1414-141414141414', 'staff3@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Staff Three', 'staff', '22222222-2222-2222-2222-222222222222'),
('15151515-1515-1515-1515-151515151515', 'staff4@taskswift.com', '$2b$10$rKvvJQjHPZQXZxJX4YXQVuqP.vTQGHqnMJxKYhPXKPqW7qQz7qzMK', 'Staff Four', 'staff', '33333333-3333-3333-3333-333333333333');

-- Optional: user_branches mappings (if you use multiple-branch assignments)
INSERT INTO user_branches (id, user_id, branch_id) VALUES
(uuid_generate_v4(), '12121212-1212-1212-1212-121212121212', '11111111-1111-1111-1111-111111111111'),
(uuid_generate_v4(), '13131313-1313-1313-1313-131313131313', '11111111-1111-1111-1111-111111111111'),
(uuid_generate_v4(), '14141414-1414-1414-1414-141414141414', '22222222-2222-2222-2222-222222222222'),
(uuid_generate_v4(), '15151515-1515-1515-1515-151515151515', '33333333-3333-3333-3333-333333333333');

-- Set branch managers to the manager users inserted above
UPDATE branches SET manager_id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb' WHERE id = '11111111-1111-1111-1111-111111111111';
UPDATE branches SET manager_id = 'cccccccc-cccc-cccc-cccc-cccccccccccc' WHERE id = '22222222-2222-2222-2222-222222222222';
UPDATE branches SET manager_id = 'dddddddd-dddd-dddd-dddd-dddddddddddd' WHERE id = '33333333-3333-3333-3333-333333333333';

-- Print a short message
SELECT 'Seed completed (dev only)';
