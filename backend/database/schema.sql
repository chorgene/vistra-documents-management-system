CREATE DATABASE IF NOT EXISTS vistra;

USE vistra;

CREATE TABLE IF NOT EXISTS items (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  type        ENUM('file', 'folder') NOT NULL,
  file_size   INT NULL,
  created_by  VARCHAR(255) NOT NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  parent_id   INT NULL,
  FOREIGN KEY (parent_id) REFERENCES items(id) ON DELETE CASCADE
);
