-- FleetView database schema (MySQL 5.7+ / MariaDB 10.2+).
-- Run once, either in phpMyAdmin (Import) or by opening /fleetview/api/setup in the browser.
-- All tables are prefixed fv_ so they never clash with anything else in the database.

CREATE TABLE IF NOT EXISTS fv_companies (
  id                   VARCHAR(40)  NOT NULL PRIMARY KEY,
  name                 VARCHAR(160) NOT NULL,
  plan_id              VARCHAR(20)  NOT NULL DEFAULT 'GROWTH',
  status               VARCHAR(20)  NOT NULL DEFAULT 'TRIALING',   -- TRIALING | ACTIVE | CANCELED
  trial_ends_at        DATE         NULL,
  current_period_end   DATE         NULL,
  cancel_at_period_end TINYINT(1)   NOT NULL DEFAULT 0,
  suspended            TINYINT(1)   NOT NULL DEFAULT 0,
  requested_plan       VARCHAR(20)  NULL,                         -- set when the company asks to upgrade
  requested_at         DATETIME     NULL,
  brand_color          VARCHAR(7)   NULL,                         -- company colour, e.g. #7b1e2e (NULL = FleetView blue)
  locale               TEXT         NULL,                         -- currency, units, date format, time zone (JSON; NULL = Kenya defaults)
  notes                LONGTEXT     NULL,                         -- platform admin support notes (JSON array)
  created_at           DATETIME     NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fv_users (
  id             VARCHAR(40)  NOT NULL PRIMARY KEY,
  company_id     VARCHAR(40)  NOT NULL,
  email          VARCHAR(190) NOT NULL,
  password_hash  VARCHAR(255) NOT NULL,
  full_name      VARCHAR(160) NOT NULL,
  role           VARCHAR(20)  NOT NULL,
  phone          VARCHAR(40)  NULL,
  department     VARCHAR(120) NULL,
  active         TINYINT(1)   NOT NULL DEFAULT 1,
  platform_admin TINYINT(1)   NOT NULL DEFAULT 0,
  last_login_at  DATETIME     NULL,
  created_at     DATETIME     NOT NULL,
  updated_at     DATETIME     NOT NULL,
  created_by     VARCHAR(60)  NOT NULL,
  UNIQUE KEY uq_users_email (email),
  KEY ix_users_company (company_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sign-in sessions. Only a SHA-256 hash of each token is stored.
CREATE TABLE IF NOT EXISTS fv_sessions (
  token_hash CHAR(64)    NOT NULL PRIMARY KEY,
  user_id    VARCHAR(40) NOT NULL,
  expires_at DATETIME    NOT NULL,
  created_at DATETIME    NOT NULL,
  KEY ix_sessions_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Every fleet record (vehicles, fuel, repairs, ...) as JSON, kept per company and collection.
CREATE TABLE IF NOT EXISTS fv_records (
  company_id VARCHAR(40) NOT NULL,
  collection VARCHAR(40) NOT NULL,
  id         VARCHAR(80) NOT NULL,
  data       LONGTEXT    NOT NULL,
  created_at DATETIME    NOT NULL,
  updated_at DATETIME    NOT NULL,
  updated_by VARCHAR(40) NOT NULL,
  PRIMARY KEY (company_id, collection, id),
  KEY ix_records_updated (company_id, updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Ids of deleted records, so other open apps can drop them too (GET /changes).
CREATE TABLE IF NOT EXISTS fv_deletions (
  company_id VARCHAR(40) NOT NULL,
  collection VARCHAR(40) NOT NULL,
  id         VARCHAR(80) NOT NULL,
  deleted_at DATETIME    NOT NULL,
  PRIMARY KEY (company_id, collection, id),
  KEY ix_deletions_time (company_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fv_password_resets (
  token_hash CHAR(64)    NOT NULL PRIMARY KEY,
  user_id    VARCHAR(40) NOT NULL,
  expires_at DATETIME    NOT NULL,
  used       TINYINT(1)  NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS fv_login_attempts (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip           VARCHAR(64)  NOT NULL,
  email        VARCHAR(190) NOT NULL,
  attempted_at DATETIME     NOT NULL,
  KEY ix_attempts_ip (ip, attempted_at),
  KEY ix_attempts_email (email, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
