DROP TABLE IF EXISTS "telegram_link_tokens";--> statement-breakpoint
DROP TABLE IF EXISTS "telegram_connections";--> statement-breakpoint
ALTER TABLE "app_settings" DROP COLUMN IF EXISTS "encrypted_telegram_bot_token";--> statement-breakpoint
ALTER TABLE "app_settings" DROP COLUMN IF EXISTS "telegram_bot_token_last4";--> statement-breakpoint
ALTER TABLE "app_settings" DROP COLUMN IF EXISTS "telegram_bot_username";--> statement-breakpoint
ALTER TABLE "app_settings" DROP COLUMN IF EXISTS "encrypted_openai_api_key";--> statement-breakpoint
ALTER TABLE "app_settings" DROP COLUMN IF EXISTS "openai_api_key_last4";--> statement-breakpoint
ALTER TABLE "app_settings" DROP COLUMN IF EXISTS "openai_model";
