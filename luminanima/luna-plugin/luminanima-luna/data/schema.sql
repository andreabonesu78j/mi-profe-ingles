-- Madame Luna: custom tables for the "luminanima-luna" WordPress plugin.
-- Engine: MySQL / MariaDB (what WordPress on Hostinger runs). Created with dbDelta() on plugin activation.
-- {prefix} = $wpdb->prefix (usually wp_). Users are WordPress users (wp_users.ID, bigint unsigned).
-- Times: DATETIME stored in UTC (WordPress convention, written with current_time('mysql', true)).
-- Money: integer cents + currency. IDs: bigint auto-increment (dbDelta does not do UUID defaults);
-- public IDs that appear in URLs use a random 22-char token instead.
-- Access rule: no row-level security in MySQL, so every query goes through Luna_Repo, which always
-- filters by the current user_id (see architecture.md, "Access rules").

-- 78 cards, our own texts. Images: public-domain 1909 deck scans or our own art.
CREATE TABLE {prefix}luna_cards (
  id TINYINT UNSIGNED NOT NULL,            -- 0..77
  slug VARCHAR(40) NOT NULL,
  name_es VARCHAR(60) NOT NULL,
  arcana ENUM('major','minor') NOT NULL,
  suit ENUM('none','cups','wands','swords','pentacles') NOT NULL DEFAULT 'none',
  number TINYINT UNSIGNED NOT NULL,
  keywords_up VARCHAR(255) NOT NULL,
  keywords_rev VARCHAR(255) NOT NULL,
  meaning_up TEXT NOT NULL,
  meaning_rev TEXT NOT NULL,
  image_media_id BIGINT UNSIGNED NULL,     -- WordPress media library
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug)
);

CREATE TABLE {prefix}luna_spreads (
  id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(40) NOT NULL,
  name_es VARCHAR(80) NOT NULL,
  topic ENUM('general','love','work','money','spiritual') NOT NULL DEFAULT 'general',
  positions JSON NOT NULL,                 -- [{"i":0,"label":"Pasado"},...]
  card_count TINYINT UNSIGNED NOT NULL,
  tier ENUM('free','paid') NOT NULL DEFAULT 'paid',
  sort SMALLINT NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY  (id),
  UNIQUE KEY slug (slug)
);

CREATE TABLE {prefix}luna_readings (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  token CHAR(22) NOT NULL,                 -- public id for URLs
  user_id BIGINT UNSIGNED NOT NULL,        -- wp_users.ID; deleted with the user (GDPR hook)
  question VARCHAR(600) NOT NULL,
  topic ENUM('general','love','work','money','spiritual') NOT NULL,
  spread_id SMALLINT UNSIGNED NOT NULL,
  cards JSON NOT NULL,                     -- [{"card":12,"pos":0,"rev":true}], drawn server-side
  unlock_type ENUM('daily','ad','credit','subscription','admin') NOT NULL,
  status ENUM('drawn','generating','done','failed','refused') NOT NULL DEFAULT 'drawn',
  ai_model VARCHAR(40) NULL,
  ai_text MEDIUMTEXT NULL,
  input_tokens INT UNSIGNED NULL,
  output_tokens INT UNSIGNED NULL,
  cost_microcents INT UNSIGNED NULL,       -- our cost, for the margin report
  ad_reward_id BIGINT UNSIGNED NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY token (token),
  KEY user_created (user_id, created_at),
  KEY status (status),
  KEY ad_reward (ad_reward_id)
);

CREATE TABLE {prefix}luna_notes (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  reading_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NOT NULL,
  body TEXT NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY  (id),
  KEY reading (reading_id),
  KEY user_id (user_id)
);

-- One card per user per local day. The unique key makes "draw twice" impossible.
CREATE TABLE {prefix}luna_daily_cards (
  user_id BIGINT UNSIGNED NOT NULL,
  local_date DATE NOT NULL,                -- in the user's time zone
  card_id TINYINT UNSIGNED NOT NULL,
  reversed TINYINT(1) NOT NULL,
  ai_text TEXT NULL,
  created_at DATETIME NOT NULL,
  PRIMARY KEY  (user_id, local_date)
);

-- Append-only ledger. Balance = SUM(delta). Never UPDATE or DELETE rows.
-- unique (source, source_ref) makes WooCommerce webhooks and refunds idempotent.
CREATE TABLE {prefix}luna_credit_ledger (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  delta INT NOT NULL,                      -- +5 pack, -1 reading, +1 refund
  reason ENUM('purchase','reading','refund_ai_error','refund_order','gift','expiry_none') NOT NULL,
  source ENUM('wc_order','reading','admin') NOT NULL,
  source_ref VARCHAR(64) NOT NULL,         -- order id / reading token / admin note id
  created_at DATETIME NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY once (source, source_ref, reason),
  KEY user_id (user_id)
);

CREATE TABLE {prefix}luna_subscriptions (
  user_id BIGINT UNSIGNED NOT NULL,
  plan ENUM('monthly','yearly') NOT NULL,
  status ENUM('active','cancelled','past_due','expired') NOT NULL,
  current_period_end DATETIME NOT NULL,
  provider_ref VARCHAR(64) NOT NULL,       -- WooPayments / Woo subscription id
  updated_at DATETIME NOT NULL,
  PRIMARY KEY  (user_id),
  KEY status_end (status, current_period_end)
);

-- One row per rewarded-ad attempt. A reading can only use a reward that is
-- granted (and SSV-verified when SSV is on) and not used yet.
CREATE TABLE {prefix}luna_ad_rewards (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  nonce CHAR(32) NOT NULL,                 -- we create it, pass it to GPT as custom data, SSV echoes it
  ads_required TINYINT UNSIGNED NOT NULL DEFAULT 1,
  ads_granted TINYINT UNSIGNED NOT NULL DEFAULT 0,
  client_granted_at DATETIME NULL,         -- rewardedSlotGranted seen in the browser
  ssv_verified_at DATETIME NULL,           -- Google's server callback checked
  used_by_reading_id BIGINT UNSIGNED NULL,
  ip_hash CHAR(64) NOT NULL,               -- salted hash, for abuse limits only
  created_at DATETIME NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY nonce (nonce),
  KEY user_created (user_id, created_at),
  KEY ip_created (ip_hash, created_at)
);

CREATE TABLE {prefix}luna_streaks (
  user_id BIGINT UNSIGNED NOT NULL,
  current SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  best SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  last_local_date DATE NULL,
  PRIMARY KEY  (user_id)
);

-- Profile lives in wp_usermeta: luna_birth_date, luna_sign, luna_tz, luna_reminder (on/off),
-- luna_adult_confirmed_at (18+ confirmation before paid readings).
