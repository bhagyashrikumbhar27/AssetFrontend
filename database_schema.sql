--
-- Database: `asset_tracker_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--
CREATE TABLE `users` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(255) NOT NULL UNIQUE,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL
);

--
-- Sample data for table `users`
--
-- Passwords will be encoded by Spring Security upon registration.
-- For demonstration, we'll insert them as plain text.
-- In a real scenario, you would register users through the API.
--
-- Roles: 'ROLE_ADMIN', 'ROLE_STORE_MANAGER', 'ROLE_EMPLOYEE'
--

INSERT INTO `users` (`username`, `email`, `password`, `role`) VALUES
('admin_user', 'admin@example.com', 'admin_password', 'ROLE_ADMIN'),
('storemanager_user', 'manager@example.com', 'manager_password', 'ROLE_STORE_MANAGER'),
('employee_user', 'employee@example.com', 'employee_password', 'ROLE_EMPLOYEE');
