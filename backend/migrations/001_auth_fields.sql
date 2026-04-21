-- Migration auth : ajoute les colonnes nécessaires à l'auth JWT.
-- À exécuter manuellement sur la base `fond_opcvm`.

ALTER TABLE `users`
  ADD COLUMN `password_set_at`     DATETIME NULL AFTER `typeusers_id`,
  ADD COLUMN `failed_attempts`     INT NOT NULL DEFAULT 0 AFTER `password_set_at`,
  ADD COLUMN `locked_until`        DATETIME NULL AFTER `failed_attempts`,
  ADD COLUMN `reset_token_hash`    VARCHAR(255) NULL AFTER `locked_until`,
  ADD COLUMN `reset_token_expires` DATETIME NULL AFTER `reset_token_hash`,
  ADD COLUMN `refresh_token_hash`  VARCHAR(255) NULL AFTER `reset_token_expires`,
  ADD COLUMN `last_login_at`       DATETIME NULL AFTER `refresh_token_hash`,
  ADD COLUMN `created_at`          DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN `updated_at`          DATETIME NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

CREATE INDEX `idx_users_email`             ON `users` (`email`);
CREATE INDEX `idx_users_reset_token_hash`  ON `users` (`reset_token_hash`);
