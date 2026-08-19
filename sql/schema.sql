-- PayrollX Pro PH — MySQL schema
-- Import this in phpMyAdmin (or `mysql -u root -p < schema.sql`) before using the PHP backend.

CREATE DATABASE IF NOT EXISTS payrollx CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE payrollx;

CREATE TABLE IF NOT EXISTS settings (
  id TINYINT PRIMARY KEY DEFAULT 1,
  company_name VARCHAR(255), company_short VARCHAR(100), company_addr VARCHAR(255),
  company_tin VARCHAR(50), company_phone VARCHAR(50), company_email VARCHAR(150),
  theme VARCHAR(10) DEFAULT 'dark', divisor INT DEFAULT 26, gov_sched VARCHAR(20) DEFAULT 'second',
  leave_credits JSON, holidays JSON, gov_rates JSON,
  -- {empId: {wk, sat, satShift}} — HR's shift assignments; see shiftPlanFor() in app.js
  shift_plan JSON NULL
) ENGINE=InnoDB;

-- Existing installs predate shift_plan; CREATE TABLE IF NOT EXISTS will not add it.
-- Run once (harmless to skip if the column is already there):
--   ALTER TABLE settings ADD COLUMN shift_plan JSON NULL;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(20) PRIMARY KEY, role VARCHAR(20), username VARCHAR(50) UNIQUE, pass VARCHAR(100), name VARCHAR(150),
  hue INT, face_descriptor JSON NULL, face_enrolled_at BIGINT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS employees (
  id VARCHAR(20) PRIMARY KEY, emp_no VARCHAR(30) UNIQUE, status VARCHAR(20), nationality VARCHAR(50),
  pass VARCHAR(100), archived TINYINT(1) DEFAULT 0, hue INT,
  first_name VARCHAR(100), last_name VARCHAR(100), pos VARCHAR(100), dept VARCHAR(100),
  salary_type VARCHAR(20), monthly DECIMAL(12,2) NULL, daily DECIMAL(12,2) NULL, hourly DECIMAL(12,2) NULL,
  allowances JSON, tin VARCHAR(50), sss VARCHAR(50), phic VARCHAR(50), hdmf VARCHAR(50),
  bday DATE NULL, gender VARCHAR(20), civil VARCHAR(20), address VARCHAR(255),
  email VARCHAR(150), phone VARCHAR(50), emerg_name VARCHAR(150), emerg_phone VARCHAR(50),
  supervisor VARCHAR(150), date_hired DATE NULL, bank_method VARCHAR(20), bank_acct VARCHAR(100),
  docs JSON, sig_style INT DEFAULT 1, face_descriptor JSON NULL, face_enrolled_at BIGINT NULL,
  photo LONGTEXT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS attendance (
  emp_id VARCHAR(20) NOT NULL, att_date DATE NOT NULL, data JSON,
  PRIMARY KEY(emp_id, att_date),
  FOREIGN KEY(emp_id) REFERENCES employees(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS leaves (
  id VARCHAR(40) PRIMARY KEY, emp_id VARCHAR(20), type VARCHAR(50), start_date DATE, end_date DATE, days INT,
  reason TEXT, attach VARCHAR(255) NULL, status VARCHAR(20), stage VARCHAR(20), filed_at BIGINT,
  history JSON
) ENGINE=InnoDB;

-- Shift change requests. `mode` is 'reassign' (employee moves to another watch)
-- or 'swap' (employee trades watches with with_emp_id on the same date).
-- Re-run this file on an existing install: every statement is IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS shift_requests (
  id VARCHAR(40) PRIMARY KEY, emp_id VARCHAR(20), mode VARCHAR(20),
  -- A request covers a period; a single-day request has start_date = end_date.
  start_date DATE, end_date DATE,
  from_shift VARCHAR(20), to_shift VARCHAR(20), with_emp_id VARCHAR(20) NULL,
  reason TEXT, status VARCHAR(30), filed_at BIGINT, history JSON,
  INDEX idx_shift_emp (emp_id), INDEX idx_shift_date (start_date, end_date)
) ENGINE=InnoDB;

-- Installs created before periods existed have a single `req_date` column. Run once:
--   ALTER TABLE shift_requests CHANGE COLUMN req_date start_date DATE,
--     ADD COLUMN end_date DATE AFTER start_date;
--   UPDATE shift_requests SET end_date = start_date WHERE end_date IS NULL;

CREATE TABLE IF NOT EXISTS loans (
  id VARCHAR(40) PRIMARY KEY, emp_id VARCHAR(20), type VARCHAR(50), principal DECIMAL(12,2),
  balance DECIMAL(12,2), per_cutoff DECIMAL(12,2), started DATE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payroll_runs (
  id VARCHAR(40) PRIMARY KEY, period JSON, status VARCHAR(20), created_at BIGINT, created_by VARCHAR(150),
  approved_by VARCHAR(150) NULL, payroll_no VARCHAR(30), items JSON, totals JSON
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS th13_runs (
  id VARCHAR(40) PRIMARY KEY, year VARCHAR(4), status VARCHAR(20), created_at BIGINT, created_by VARCHAR(150),
  approved_by VARCHAR(150) NULL, run_no VARCHAR(30), items JSON, totals JSON
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS announcements (
  id VARCHAR(40) PRIMARY KEY, title VARCHAR(255), body TEXT, ann_date DATE, by_whom VARCHAR(150)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS notifications (
  id VARCHAR(40) PRIMARY KEY, to_whom VARCHAR(30), icon VARCHAR(30), title VARCHAR(255), body TEXT,
  at BIGINT, is_read TINYINT(1) DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_log (
  seq INT AUTO_INCREMENT PRIMARY KEY, at BIGINT, who VARCHAR(100), role VARCHAR(30), action VARCHAR(150), detail TEXT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS kv_store (
  name VARCHAR(50) PRIMARY KEY, value LONGTEXT, updated_at BIGINT
) ENGINE=InnoDB;
