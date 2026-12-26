import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`enquiries_services\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`enquiries_services_order_idx\` ON \`enquiries_services\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`enquiries_services_parent_idx\` ON \`enquiries_services\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`enquiries\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`email\` text,
  	\`company\` text,
  	\`country\` text,
  	\`website\` text,
  	\`details\` text,
  	\`topic\` text,
  	\`support\` text,
  	\`timing\` text,
  	\`notes\` text,
  	\`status\` text DEFAULT 'new' NOT NULL,
  	\`assignee_id\` integer,
  	\`purpose\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	FOREIGN KEY (\`assignee_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`enquiries_assignee_idx\` ON \`enquiries\` (\`assignee_id\`);`)
  await db.run(sql`CREATE INDEX \`enquiries_updated_at_idx\` ON \`enquiries\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`enquiries_created_at_idx\` ON \`enquiries\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`enquiries_deleted_at_idx\` ON \`enquiries\` (\`deleted_at\`);`)
  await db.run(sql`CREATE TABLE \`posts_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`posts_related_order_idx\` ON \`posts_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`posts_related_parent_id_idx\` ON \`posts_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`posts\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`intro\` text,
  	\`body\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`slug\` text,
  	\`date\` text,
  	\`category\` text,
  	\`featured\` integer DEFAULT false,
  	\`image_id\` integer,
  	\`cover\` text DEFAULT 'brief',
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`posts_slug_idx\` ON \`posts\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`posts_image_idx\` ON \`posts\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_updated_at_idx\` ON \`posts\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`posts_created_at_idx\` ON \`posts\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`posts_deleted_at_idx\` ON \`posts\` (\`deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`posts__status_idx\` ON \`posts\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_posts_v_version_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`href\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_posts_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_posts_v_version_related_order_idx\` ON \`_posts_v_version_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_related_parent_id_idx\` ON \`_posts_v_version_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_posts_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_intro\` text,
  	\`version_body\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_slug\` text,
  	\`version_date\` text,
  	\`version_category\` text,
  	\`version_featured\` integer DEFAULT false,
  	\`version_image_id\` integer,
  	\`version_cover\` text DEFAULT 'brief',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version_deleted_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_posts_v_parent_idx\` ON \`_posts_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_slug_idx\` ON \`_posts_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_image_idx\` ON \`_posts_v\` (\`version_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_updated_at_idx\` ON \`_posts_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_created_at_idx\` ON \`_posts_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version_deleted_at_idx\` ON \`_posts_v\` (\`version_deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_version_version__status_idx\` ON \`_posts_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_created_at_idx\` ON \`_posts_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_updated_at_idx\` ON \`_posts_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_latest_idx\` ON \`_posts_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_brief_plan\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_brief_plan_order_idx\` ON \`service_pages_brief_plan\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_brief_plan_parent_id_idx\` ON \`service_pages_brief_plan\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_work\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_work_order_idx\` ON \`service_pages_work\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_work_parent_id_idx\` ON \`service_pages_work\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_yes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_yes_order_idx\` ON \`service_pages_yes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_yes_parent_id_idx\` ON \`service_pages_yes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_no\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_no_order_idx\` ON \`service_pages_no\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_no_parent_id_idx\` ON \`service_pages_no\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_need\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_need_order_idx\` ON \`service_pages_need\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_need_parent_id_idx\` ON \`service_pages_need\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_checks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_checks_order_idx\` ON \`service_pages_checks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_checks_parent_id_idx\` ON \`service_pages_checks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_faqs_order_idx\` ON \`service_pages_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_faqs_parent_id_idx\` ON \`service_pages_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_pricing_plans_includes_order_idx\` ON \`service_pages_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_pricing_plans_includes_parent_id_idx\` ON \`service_pages_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_pricing_plans_order_idx\` ON \`service_pages_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_pricing_plans_parent_id_idx\` ON \`service_pages_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_pages_pricing_factors_order_idx\` ON \`service_pages_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_pricing_factors_parent_id_idx\` ON \`service_pages_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text,
  	\`hero_h1\` text,
  	\`hero_intro\` text,
  	\`hero_short\` text,
  	\`brief_ask\` text,
  	\`point_title\` text,
  	\`point_body\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`service\` text,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	\`_status\` text DEFAULT 'draft'
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`service_pages_slug_idx\` ON \`service_pages\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_updated_at_idx\` ON \`service_pages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_created_at_idx\` ON \`service_pages\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`service_pages_deleted_at_idx\` ON \`service_pages\` (\`deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`service_pages__status_idx\` ON \`service_pages\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_brief_plan\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_brief_plan_order_idx\` ON \`_service_pages_v_version_brief_plan\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_brief_plan_parent_id_idx\` ON \`_service_pages_v_version_brief_plan\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_work\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_work_order_idx\` ON \`_service_pages_v_version_work\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_work_parent_id_idx\` ON \`_service_pages_v_version_work\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_yes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_yes_order_idx\` ON \`_service_pages_v_version_yes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_yes_parent_id_idx\` ON \`_service_pages_v_version_yes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_no\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_no_order_idx\` ON \`_service_pages_v_version_no\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_no_parent_id_idx\` ON \`_service_pages_v_version_no\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_need\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_need_order_idx\` ON \`_service_pages_v_version_need\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_need_parent_id_idx\` ON \`_service_pages_v_version_need\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_checks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_checks_order_idx\` ON \`_service_pages_v_version_checks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_checks_parent_id_idx\` ON \`_service_pages_v_version_checks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_faqs_order_idx\` ON \`_service_pages_v_version_faqs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_faqs_parent_id_idx\` ON \`_service_pages_v_version_faqs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_pricing_plans_includes_order_idx\` ON \`_service_pages_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_pages_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_pricing_plans_order_idx\` ON \`_service_pages_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_pricing_plans_parent_id_idx\` ON \`_service_pages_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_pages_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_pricing_factors_order_idx\` ON \`_service_pages_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_pricing_factors_parent_id_idx\` ON \`_service_pages_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_label\` text,
  	\`version_hero_h1\` text,
  	\`version_hero_intro\` text,
  	\`version_hero_short\` text,
  	\`version_brief_ask\` text,
  	\`version_point_title\` text,
  	\`version_point_body\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_service\` text,
  	\`version_slug\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version_deleted_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_pages_v_parent_idx\` ON \`_service_pages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_version_slug_idx\` ON \`_service_pages_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_version_updated_at_idx\` ON \`_service_pages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_version_created_at_idx\` ON \`_service_pages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_version_deleted_at_idx\` ON \`_service_pages_v\` (\`version_deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_version_version__status_idx\` ON \`_service_pages_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_created_at_idx\` ON \`_service_pages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_updated_at_idx\` ON \`_service_pages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_pages_v_latest_idx\` ON \`_service_pages_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`case_studies_services\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`case_studies\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`case_studies_services_order_idx\` ON \`case_studies_services\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_services_parent_idx\` ON \`case_studies_services\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`case_studies_problem\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`case_studies\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`case_studies_problem_order_idx\` ON \`case_studies_problem\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_problem_parent_id_idx\` ON \`case_studies_problem\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`case_studies_work\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`case_studies\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`case_studies_work_order_idx\` ON \`case_studies_work\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_work_parent_id_idx\` ON \`case_studies_work\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`case_studies_outcome\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`case_studies\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`case_studies_outcome_order_idx\` ON \`case_studies_outcome\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_outcome_parent_id_idx\` ON \`case_studies_outcome\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`case_studies\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`title\` text,
  	\`summary\` text,
  	\`client\` text,
  	\`image_id\` integer,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`slug\` text,
  	\`permission\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`case_studies__order_idx\` ON \`case_studies\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_image_idx\` ON \`case_studies\` (\`image_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`case_studies_slug_idx\` ON \`case_studies\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_updated_at_idx\` ON \`case_studies\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_created_at_idx\` ON \`case_studies\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`case_studies_deleted_at_idx\` ON \`case_studies\` (\`deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`case_studies__status_idx\` ON \`case_studies\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_case_studies_v_version_services\` (
  	\`order\` integer NOT NULL,
  	\`parent_id\` integer NOT NULL,
  	\`value\` text,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_case_studies_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_services_order_idx\` ON \`_case_studies_v_version_services\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_services_parent_idx\` ON \`_case_studies_v_version_services\` (\`parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_case_studies_v_version_problem\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_case_studies_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_problem_order_idx\` ON \`_case_studies_v_version_problem\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_problem_parent_id_idx\` ON \`_case_studies_v_version_problem\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_case_studies_v_version_work\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_case_studies_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_work_order_idx\` ON \`_case_studies_v_version_work\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_work_parent_id_idx\` ON \`_case_studies_v_version_work\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_case_studies_v_version_outcome\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_case_studies_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_outcome_order_idx\` ON \`_case_studies_v_version_outcome\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_outcome_parent_id_idx\` ON \`_case_studies_v_version_outcome\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_case_studies_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version__order\` text,
  	\`version_title\` text,
  	\`version_summary\` text,
  	\`version_client\` text,
  	\`version_image_id\` integer,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_slug\` text,
  	\`version_permission\` integer DEFAULT false,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version_deleted_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`case_studies\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_case_studies_v_parent_idx\` ON \`_case_studies_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version__order_idx\` ON \`_case_studies_v\` (\`version__order\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version_image_idx\` ON \`_case_studies_v\` (\`version_image_id\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version_slug_idx\` ON \`_case_studies_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version_updated_at_idx\` ON \`_case_studies_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version_created_at_idx\` ON \`_case_studies_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version_deleted_at_idx\` ON \`_case_studies_v\` (\`version_deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_version_version__status_idx\` ON \`_case_studies_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_created_at_idx\` ON \`_case_studies_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_updated_at_idx\` ON \`_case_studies_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_case_studies_v_latest_idx\` ON \`_case_studies_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`pages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`intro\` text,
  	\`body\` text,
  	\`show_form\` integer DEFAULT true,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	\`_status\` text DEFAULT 'draft'
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`pages_slug_idx\` ON \`pages\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`pages_updated_at_idx\` ON \`pages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`pages_created_at_idx\` ON \`pages\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`pages_deleted_at_idx\` ON \`pages\` (\`deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`pages__status_idx\` ON \`pages\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_pages_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_title\` text,
  	\`version_intro\` text,
  	\`version_body\` text,
  	\`version_show_form\` integer DEFAULT true,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_slug\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version_deleted_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_pages_v_parent_idx\` ON \`_pages_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_slug_idx\` ON \`_pages_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_updated_at_idx\` ON \`_pages_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_created_at_idx\` ON \`_pages_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version_deleted_at_idx\` ON \`_pages_v\` (\`version_deleted_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_version_version__status_idx\` ON \`_pages_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_created_at_idx\` ON \`_pages_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_updated_at_idx\` ON \`_pages_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_pages_v_latest_idx\` ON \`_pages_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`media\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE TABLE \`team\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`name\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`bio\` text,
  	\`photo_id\` integer,
  	\`linkedin\` text,
  	\`visible\` integer DEFAULT true,
  	\`permission\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	FOREIGN KEY (\`photo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`team__order_idx\` ON \`team\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`team_photo_idx\` ON \`team\` (\`photo_id\`);`)
  await db.run(sql`CREATE INDEX \`team_updated_at_idx\` ON \`team\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`team_created_at_idx\` ON \`team\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`team_deleted_at_idx\` ON \`team\` (\`deleted_at\`);`)
  await db.run(sql`CREATE TABLE \`testimonials\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`quote\` text NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text NOT NULL,
  	\`visible\` integer DEFAULT true,
  	\`permission\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`testimonials__order_idx\` ON \`testimonials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`testimonials_updated_at_idx\` ON \`testimonials\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`testimonials_created_at_idx\` ON \`testimonials\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`testimonials_deleted_at_idx\` ON \`testimonials\` (\`deleted_at\`);`)
  await db.run(sql`CREATE TABLE \`partners\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`_order\` text,
  	\`name\` text NOT NULL,
  	\`logo_id\` integer NOT NULL,
  	\`visible\` integer DEFAULT true,
  	\`permission\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`deleted_at\` text,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`partners__order_idx\` ON \`partners\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`partners_logo_idx\` ON \`partners\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`partners_updated_at_idx\` ON \`partners\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`partners_created_at_idx\` ON \`partners\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`partners_deleted_at_idx\` ON \`partners\` (\`deleted_at\`);`)
  await db.run(sql`CREATE TABLE \`redirects\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`from\` text NOT NULL,
  	\`to\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`redirects_from_idx\` ON \`redirects\` (\`from\`);`)
  await db.run(sql`CREATE INDEX \`redirects_updated_at_idx\` ON \`redirects\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`redirects_created_at_idx\` ON \`redirects\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`role\` text DEFAULT 'editor',
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`enquiries_id\` integer,
  	\`posts_id\` integer,
  	\`service_pages_id\` integer,
  	\`case_studies_id\` integer,
  	\`pages_id\` integer,
  	\`media_id\` integer,
  	\`team_id\` integer,
  	\`testimonials_id\` integer,
  	\`partners_id\` integer,
  	\`redirects_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`enquiries_id\`) REFERENCES \`enquiries\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`posts_id\`) REFERENCES \`posts\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`service_pages_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`case_studies_id\`) REFERENCES \`case_studies\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`pages_id\`) REFERENCES \`pages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`team_id\`) REFERENCES \`team\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`testimonials_id\`) REFERENCES \`testimonials\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`partners_id\`) REFERENCES \`partners\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`redirects_id\`) REFERENCES \`redirects\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_enquiries_id_idx\` ON \`payload_locked_documents_rels\` (\`enquiries_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_posts_id_idx\` ON \`payload_locked_documents_rels\` (\`posts_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_service_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`service_pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_case_studies_id_idx\` ON \`payload_locked_documents_rels\` (\`case_studies_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_pages_id_idx\` ON \`payload_locked_documents_rels\` (\`pages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_team_id_idx\` ON \`payload_locked_documents_rels\` (\`team_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_testimonials_id_idx\` ON \`payload_locked_documents_rels\` (\`testimonials_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_partners_id_idx\` ON \`payload_locked_documents_rels\` (\`partners_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_redirects_id_idx\` ON \`payload_locked_documents_rels\` (\`redirects_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`page_home_facts_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` numeric,
  	\`label\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_facts_items_order_idx\` ON \`page_home_facts_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_facts_items_parent_id_idx\` ON \`page_home_facts_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_services_items_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home_services_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_services_items_items_order_idx\` ON \`page_home_services_items_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_services_items_items_parent_id_idx\` ON \`page_home_services_items_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_services_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`title\` text,
  	\`summary\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_services_items_order_idx\` ON \`page_home_services_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_services_items_parent_id_idx\` ON \`page_home_services_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_split_you\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_split_you_order_idx\` ON \`page_home_split_you\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_split_you_parent_id_idx\` ON \`page_home_split_you\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_split_us\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_split_us_order_idx\` ON \`page_home_split_us\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_split_us_parent_id_idx\` ON \`page_home_split_us\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_why_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_why_items_order_idx\` ON \`page_home_why_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_why_items_parent_id_idx\` ON \`page_home_why_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_quality_items_checks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home_quality_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_quality_items_checks_order_idx\` ON \`page_home_quality_items_checks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_quality_items_checks_parent_id_idx\` ON \`page_home_quality_items_checks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_quality_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_quality_items_order_idx\` ON \`page_home_quality_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_quality_items_parent_id_idx\` ON \`page_home_quality_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_process_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_process_items_order_idx\` ON \`page_home_process_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_process_items_parent_id_idx\` ON \`page_home_process_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_engagement_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`fit\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_engagement_items_order_idx\` ON \`page_home_engagement_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_engagement_items_parent_id_idx\` ON \`page_home_engagement_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home_platforms_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`use\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home_platforms_items_order_idx\` ON \`page_home_platforms_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_home_platforms_items_parent_id_idx\` ON \`page_home_platforms_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_home\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title_light\` text,
  	\`hero_title\` text,
  	\`hero_intro\` text,
  	\`hero_primary_button\` text,
  	\`hero_secondary_button\` text,
  	\`partners_title\` text,
  	\`facts_title\` text,
  	\`facts_title_highlight\` text,
  	\`facts_intro\` text,
  	\`services_title\` text,
  	\`services_title_second_line\` text,
  	\`services_intro\` text,
  	\`split_title\` text,
  	\`split_title_second_line\` text,
  	\`split_intro\` text,
  	\`split_you_title\` text,
  	\`split_us_title\` text,
  	\`why_title\` text,
  	\`why_intro\` text,
  	\`quality_title\` text,
  	\`quality_intro\` text,
  	\`process_title\` text,
  	\`process_title_second_line\` text,
  	\`process_intro\` text,
  	\`engagement_title\` text,
  	\`engagement_title_second_line\` text,
  	\`platforms_title\` text,
  	\`platforms_intro\` text,
  	\`blog_title\` text,
  	\`blog_intro\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_home__status_idx\` ON \`page_home\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_facts_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`value\` numeric,
  	\`label\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_facts_items_order_idx\` ON \`_page_home_v_version_facts_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_facts_items_parent_id_idx\` ON \`_page_home_v_version_facts_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_services_items_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v_version_services_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_services_items_items_order_idx\` ON \`_page_home_v_version_services_items_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_services_items_items_parent_id_idx\` ON \`_page_home_v_version_services_items_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_services_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`title\` text,
  	\`summary\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_services_items_order_idx\` ON \`_page_home_v_version_services_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_services_items_parent_id_idx\` ON \`_page_home_v_version_services_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_split_you\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_split_you_order_idx\` ON \`_page_home_v_version_split_you\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_split_you_parent_id_idx\` ON \`_page_home_v_version_split_you\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_split_us\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_split_us_order_idx\` ON \`_page_home_v_version_split_us\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_split_us_parent_id_idx\` ON \`_page_home_v_version_split_us\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_why_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_why_items_order_idx\` ON \`_page_home_v_version_why_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_why_items_parent_id_idx\` ON \`_page_home_v_version_why_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_quality_items_checks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v_version_quality_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_quality_items_checks_order_idx\` ON \`_page_home_v_version_quality_items_checks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_quality_items_checks_parent_id_idx\` ON \`_page_home_v_version_quality_items_checks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_quality_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_quality_items_order_idx\` ON \`_page_home_v_version_quality_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_quality_items_parent_id_idx\` ON \`_page_home_v_version_quality_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_process_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_process_items_order_idx\` ON \`_page_home_v_version_process_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_process_items_parent_id_idx\` ON \`_page_home_v_version_process_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_engagement_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`fit\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_engagement_items_order_idx\` ON \`_page_home_v_version_engagement_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_engagement_items_parent_id_idx\` ON \`_page_home_v_version_engagement_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v_version_platforms_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`use\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_platforms_items_order_idx\` ON \`_page_home_v_version_platforms_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_platforms_items_parent_id_idx\` ON \`_page_home_v_version_platforms_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_home_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title_light\` text,
  	\`version_hero_title\` text,
  	\`version_hero_intro\` text,
  	\`version_hero_primary_button\` text,
  	\`version_hero_secondary_button\` text,
  	\`version_partners_title\` text,
  	\`version_facts_title\` text,
  	\`version_facts_title_highlight\` text,
  	\`version_facts_intro\` text,
  	\`version_services_title\` text,
  	\`version_services_title_second_line\` text,
  	\`version_services_intro\` text,
  	\`version_split_title\` text,
  	\`version_split_title_second_line\` text,
  	\`version_split_intro\` text,
  	\`version_split_you_title\` text,
  	\`version_split_us_title\` text,
  	\`version_why_title\` text,
  	\`version_why_intro\` text,
  	\`version_quality_title\` text,
  	\`version_quality_intro\` text,
  	\`version_process_title\` text,
  	\`version_process_title_second_line\` text,
  	\`version_process_intro\` text,
  	\`version_engagement_title\` text,
  	\`version_engagement_title_second_line\` text,
  	\`version_platforms_title\` text,
  	\`version_platforms_intro\` text,
  	\`version_blog_title\` text,
  	\`version_blog_intro\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_home_v_version_version__status_idx\` ON \`_page_home_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_created_at_idx\` ON \`_page_home_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_updated_at_idx\` ON \`_page_home_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_home_v_latest_idx\` ON \`_page_home_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_about_story_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_about\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_about_story_paragraphs_order_idx\` ON \`page_about_story_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_about_story_paragraphs_parent_id_idx\` ON \`page_about_story_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_about_team_disciplines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`service\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_about\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_about_team_disciplines_order_idx\` ON \`page_about_team_disciplines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_about_team_disciplines_parent_id_idx\` ON \`page_about_team_disciplines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_about_principles_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_about\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_about_principles_items_order_idx\` ON \`page_about_principles_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_about_principles_items_parent_id_idx\` ON \`page_about_principles_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_about\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`story_title\` text,
  	\`team_title\` text,
  	\`team_intro\` text,
  	\`principles_title\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_about__status_idx\` ON \`page_about\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_about_v_version_story_paragraphs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_about_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_story_paragraphs_order_idx\` ON \`_page_about_v_version_story_paragraphs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_story_paragraphs_parent_id_idx\` ON \`_page_about_v_version_story_paragraphs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_about_v_version_team_disciplines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`service\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_about_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_team_disciplines_order_idx\` ON \`_page_about_v_version_team_disciplines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_team_disciplines_parent_id_idx\` ON \`_page_about_v_version_team_disciplines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_about_v_version_principles_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_about_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_principles_items_order_idx\` ON \`_page_about_v_version_principles_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_principles_items_parent_id_idx\` ON \`_page_about_v_version_principles_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_about_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_story_title\` text,
  	\`version_team_title\` text,
  	\`version_team_intro\` text,
  	\`version_principles_title\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_about_v_version_version__status_idx\` ON \`_page_about_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_about_v_created_at_idx\` ON \`_page_about_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_about_v_updated_at_idx\` ON \`_page_about_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_about_v_latest_idx\` ON \`_page_about_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_services_requests_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`says\` text,
  	\`start\` text,
  	\`service\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_services_requests_items_order_idx\` ON \`page_services_requests_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_services_requests_items_parent_id_idx\` ON \`page_services_requests_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_services\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`list_title\` text,
  	\`requests_title\` text,
  	\`requests_intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_services__status_idx\` ON \`page_services\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_services_v_version_requests_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`says\` text,
  	\`start\` text,
  	\`service\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_services_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_services_v_version_requests_items_order_idx\` ON \`_page_services_v_version_requests_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_services_v_version_requests_items_parent_id_idx\` ON \`_page_services_v_version_requests_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_services_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_list_title\` text,
  	\`version_requests_title\` text,
  	\`version_requests_intro\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_services_v_version_version__status_idx\` ON \`_page_services_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_services_v_created_at_idx\` ON \`_page_services_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_services_v_updated_at_idx\` ON \`_page_services_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_services_v_latest_idx\` ON \`_page_services_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_solutions_ways_examples\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_solutions_ways\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_solutions_ways_examples_order_idx\` ON \`page_solutions_ways_examples\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_solutions_ways_examples_parent_id_idx\` ON \`page_solutions_ways_examples\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_solutions_ways\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`anchor\` text,
  	\`name\` text,
  	\`heading\` text,
  	\`fit\` text,
  	\`body\` text,
  	\`scope\` text,
  	\`price\` text,
  	\`change\` text,
  	\`start\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_solutions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_solutions_ways_order_idx\` ON \`page_solutions_ways\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_solutions_ways_parent_id_idx\` ON \`page_solutions_ways\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_solutions_signs_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`says\` text,
  	\`anchor\` text,
  	\`why\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_solutions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_solutions_signs_items_order_idx\` ON \`page_solutions_signs_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_solutions_signs_items_parent_id_idx\` ON \`page_solutions_signs_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_solutions\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`compare_title\` text,
  	\`compare_scope\` text,
  	\`compare_price\` text,
  	\`compare_change\` text,
  	\`compare_start\` text,
  	\`signs_title\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_solutions__status_idx\` ON \`page_solutions\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_solutions_v_version_ways_examples\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_solutions_v_version_ways\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_ways_examples_order_idx\` ON \`_page_solutions_v_version_ways_examples\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_ways_examples_parent_id_idx\` ON \`_page_solutions_v_version_ways_examples\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_solutions_v_version_ways\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`anchor\` text,
  	\`name\` text,
  	\`heading\` text,
  	\`fit\` text,
  	\`body\` text,
  	\`scope\` text,
  	\`price\` text,
  	\`change\` text,
  	\`start\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_solutions_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_ways_order_idx\` ON \`_page_solutions_v_version_ways\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_ways_parent_id_idx\` ON \`_page_solutions_v_version_ways\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_solutions_v_version_signs_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`says\` text,
  	\`anchor\` text,
  	\`why\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_solutions_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_signs_items_order_idx\` ON \`_page_solutions_v_version_signs_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_signs_items_parent_id_idx\` ON \`_page_solutions_v_version_signs_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_solutions_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_compare_title\` text,
  	\`version_compare_scope\` text,
  	\`version_compare_price\` text,
  	\`version_compare_change\` text,
  	\`version_compare_start\` text,
  	\`version_signs_title\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_version_version__status_idx\` ON \`_page_solutions_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_created_at_idx\` ON \`_page_solutions_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_updated_at_idx\` ON \`_page_solutions_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_solutions_v_latest_idx\` ON \`_page_solutions_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_partner_reasons_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_partner\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner_reasons_items_order_idx\` ON \`page_partner_reasons_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_partner_reasons_items_parent_id_idx\` ON \`page_partner_reasons_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_partner_start_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_partner\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner_start_steps_order_idx\` ON \`page_partner_start_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_partner_start_steps_parent_id_idx\` ON \`page_partner_start_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_partner_agreements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`short\` text,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_partner\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner_agreements_items_order_idx\` ON \`page_partner_agreements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_partner_agreements_items_parent_id_idx\` ON \`page_partner_agreements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_partner_fit_good\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_partner\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner_fit_good_order_idx\` ON \`page_partner_fit_good\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_partner_fit_good_parent_id_idx\` ON \`page_partner_fit_good\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_partner_fit_poor\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_partner\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner_fit_poor_order_idx\` ON \`page_partner_fit_poor\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_partner_fit_poor_parent_id_idx\` ON \`page_partner_fit_poor\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_partner_form_hints\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_partner\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner_form_hints_order_idx\` ON \`page_partner_form_hints\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_partner_form_hints_parent_id_idx\` ON \`page_partner_form_hints\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_partner\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`reasons_title\` text,
  	\`start_title\` text,
  	\`start_intro\` text,
  	\`agreements_title\` text,
  	\`agreements_intro\` text,
  	\`fit_title\` text,
  	\`fit_good_title\` text,
  	\`fit_poor_title\` text,
  	\`form_title\` text,
  	\`form_intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_partner__status_idx\` ON \`page_partner\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v_version_reasons_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_partner_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_reasons_items_order_idx\` ON \`_page_partner_v_version_reasons_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_reasons_items_parent_id_idx\` ON \`_page_partner_v_version_reasons_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v_version_start_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_partner_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_start_steps_order_idx\` ON \`_page_partner_v_version_start_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_start_steps_parent_id_idx\` ON \`_page_partner_v_version_start_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v_version_agreements_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`short\` text,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_partner_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_agreements_items_order_idx\` ON \`_page_partner_v_version_agreements_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_agreements_items_parent_id_idx\` ON \`_page_partner_v_version_agreements_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v_version_fit_good\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_partner_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_fit_good_order_idx\` ON \`_page_partner_v_version_fit_good\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_fit_good_parent_id_idx\` ON \`_page_partner_v_version_fit_good\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v_version_fit_poor\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_partner_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_fit_poor_order_idx\` ON \`_page_partner_v_version_fit_poor\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_fit_poor_parent_id_idx\` ON \`_page_partner_v_version_fit_poor\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v_version_form_hints\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_partner_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_form_hints_order_idx\` ON \`_page_partner_v_version_form_hints\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_form_hints_parent_id_idx\` ON \`_page_partner_v_version_form_hints\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_partner_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_reasons_title\` text,
  	\`version_start_title\` text,
  	\`version_start_intro\` text,
  	\`version_agreements_title\` text,
  	\`version_agreements_intro\` text,
  	\`version_fit_title\` text,
  	\`version_fit_good_title\` text,
  	\`version_fit_poor_title\` text,
  	\`version_form_title\` text,
  	\`version_form_intro\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_partner_v_version_version__status_idx\` ON \`_page_partner_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_created_at_idx\` ON \`_page_partner_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_updated_at_idx\` ON \`_page_partner_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_partner_v_latest_idx\` ON \`_page_partner_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_quote_next_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_quote\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_quote_next_steps_order_idx\` ON \`page_quote_next_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_quote_next_steps_parent_id_idx\` ON \`page_quote_next_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_quote_factors_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_quote\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_quote_factors_items_order_idx\` ON \`page_quote_factors_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_quote_factors_items_parent_id_idx\` ON \`page_quote_factors_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_quote\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`next_title\` text,
  	\`factors_title\` text,
  	\`faqs_title\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_quote__status_idx\` ON \`page_quote\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_quote_v_version_next_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_quote_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_quote_v_version_next_steps_order_idx\` ON \`_page_quote_v_version_next_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_quote_v_version_next_steps_parent_id_idx\` ON \`_page_quote_v_version_next_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_quote_v_version_factors_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_quote_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_quote_v_version_factors_items_order_idx\` ON \`_page_quote_v_version_factors_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_quote_v_version_factors_items_parent_id_idx\` ON \`_page_quote_v_version_factors_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_quote_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_next_title\` text,
  	\`version_factors_title\` text,
  	\`version_faqs_title\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_quote_v_version_version__status_idx\` ON \`_page_quote_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_quote_v_created_at_idx\` ON \`_page_quote_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_quote_v_updated_at_idx\` ON \`_page_quote_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_quote_v_latest_idx\` ON \`_page_quote_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_contact_routes_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_contact\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_contact_routes_items_order_idx\` ON \`page_contact_routes_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_contact_routes_items_parent_id_idx\` ON \`page_contact_routes_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_contact\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`routes_title\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_contact__status_idx\` ON \`page_contact\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_contact_v_version_routes_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`href\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_contact_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_contact_v_version_routes_items_order_idx\` ON \`_page_contact_v_version_routes_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_contact_v_version_routes_items_parent_id_idx\` ON \`_page_contact_v_version_routes_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_contact_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_routes_title\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_contact_v_version_version__status_idx\` ON \`_page_contact_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_contact_v_created_at_idx\` ON \`_page_contact_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_contact_v_updated_at_idx\` ON \`_page_contact_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_contact_v_latest_idx\` ON \`_page_contact_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`link_label\` text,
  	\`link_href\` text,
  	\`on_home\` integer DEFAULT false,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_faqs_groups_questions_order_idx\` ON \`page_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_faqs_groups_questions_parent_id_idx\` ON \`page_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_faqs_groups_order_idx\` ON \`page_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_faqs_groups_parent_id_idx\` ON \`page_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_faqs_form_hints\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`page_faqs\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`page_faqs_form_hints_order_idx\` ON \`page_faqs_form_hints\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`page_faqs_form_hints_parent_id_idx\` ON \`page_faqs_form_hints\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`page_faqs\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`form_title\` text,
  	\`form_intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_faqs__status_idx\` ON \`page_faqs\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_faqs_v_version_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`link_label\` text,
  	\`link_href\` text,
  	\`on_home\` integer DEFAULT false,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_faqs_v_version_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_groups_questions_order_idx\` ON \`_page_faqs_v_version_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_groups_questions_parent_id_idx\` ON \`_page_faqs_v_version_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_faqs_v_version_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_faqs_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_groups_order_idx\` ON \`_page_faqs_v_version_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_groups_parent_id_idx\` ON \`_page_faqs_v_version_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_faqs_v_version_form_hints\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_page_faqs_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_form_hints_order_idx\` ON \`_page_faqs_v_version_form_hints\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_form_hints_parent_id_idx\` ON \`_page_faqs_v_version_form_hints\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_page_faqs_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_form_title\` text,
  	\`version_form_intro\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_version_version__status_idx\` ON \`_page_faqs_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_created_at_idx\` ON \`_page_faqs_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_updated_at_idx\` ON \`_page_faqs_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_faqs_v_latest_idx\` ON \`_page_faqs_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_blog\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_blog__status_idx\` ON \`page_blog\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_blog_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_intro\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_blog_v_version_version__status_idx\` ON \`_page_blog_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_blog_v_created_at_idx\` ON \`_page_blog_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_blog_v_updated_at_idx\` ON \`_page_blog_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_blog_v_latest_idx\` ON \`_page_blog_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`page_case_studies\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`page_case_studies__status_idx\` ON \`page_case_studies\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_page_case_studies_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_page_case_studies_v_version_version__status_idx\` ON \`_page_case_studies_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_page_case_studies_v_created_at_idx\` ON \`_page_case_studies_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_case_studies_v_updated_at_idx\` ON \`_page_case_studies_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_page_case_studies_v_latest_idx\` ON \`_page_case_studies_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_web_builds_items_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web_builds_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_builds_items_items_order_idx\` ON \`service_web_builds_items_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_builds_items_items_parent_id_idx\` ON \`service_web_builds_items_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_builds_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`topic\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_builds_items_order_idx\` ON \`service_web_builds_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_builds_items_parent_id_idx\` ON \`service_web_builds_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_situations_items_order_idx\` ON \`service_web_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_situations_items_parent_id_idx\` ON \`service_web_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_platforms_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`icon\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_platforms_items_order_idx\` ON \`service_web_platforms_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_platforms_items_parent_id_idx\` ON \`service_web_platforms_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_support_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon\` text,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_support_items_order_idx\` ON \`service_web_support_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_support_items_parent_id_idx\` ON \`service_web_support_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_handover_items_order_idx\` ON \`service_web_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_handover_items_parent_id_idx\` ON \`service_web_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_checks_items_order_idx\` ON \`service_web_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_checks_items_parent_id_idx\` ON \`service_web_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_process_steps_order_idx\` ON \`service_web_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_process_steps_parent_id_idx\` ON \`service_web_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_reasons_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_reasons_items_order_idx\` ON \`service_web_reasons_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_reasons_items_parent_id_idx\` ON \`service_web_reasons_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_faqs_groups_questions_order_idx\` ON \`service_web_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_faqs_groups_questions_parent_id_idx\` ON \`service_web_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_faqs_groups_order_idx\` ON \`service_web_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_faqs_groups_parent_id_idx\` ON \`service_web_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_pricing_plans_includes_order_idx\` ON \`service_web_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_pricing_plans_includes_parent_id_idx\` ON \`service_web_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_pricing_plans_order_idx\` ON \`service_web_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_pricing_plans_parent_id_idx\` ON \`service_web_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_web\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web_pricing_factors_order_idx\` ON \`service_web_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_web_pricing_factors_parent_id_idx\` ON \`service_web_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_web\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`builds_title\` text,
  	\`builds_lead\` text,
  	\`situations_title\` text,
  	\`situations_lead\` text,
  	\`platforms_title\` text,
  	\`specialisms_title\` text,
  	\`specialisms_lead\` text,
  	\`support_title\` text,
  	\`handover_title\` text,
  	\`handover_lead\` text,
  	\`checks_title\` text,
  	\`process_title\` text,
  	\`process_lead\` text,
  	\`reasons_title\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`service_web__status_idx\` ON \`service_web\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_builds_items_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v_version_builds_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_builds_items_items_order_idx\` ON \`_service_web_v_version_builds_items_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_builds_items_items_parent_id_idx\` ON \`_service_web_v_version_builds_items_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_builds_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`topic\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_builds_items_order_idx\` ON \`_service_web_v_version_builds_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_builds_items_parent_id_idx\` ON \`_service_web_v_version_builds_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_situations_items_order_idx\` ON \`_service_web_v_version_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_situations_items_parent_id_idx\` ON \`_service_web_v_version_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_platforms_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`icon\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_platforms_items_order_idx\` ON \`_service_web_v_version_platforms_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_platforms_items_parent_id_idx\` ON \`_service_web_v_version_platforms_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_support_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`icon\` text,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_support_items_order_idx\` ON \`_service_web_v_version_support_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_support_items_parent_id_idx\` ON \`_service_web_v_version_support_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_handover_items_order_idx\` ON \`_service_web_v_version_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_handover_items_parent_id_idx\` ON \`_service_web_v_version_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_checks_items_order_idx\` ON \`_service_web_v_version_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_checks_items_parent_id_idx\` ON \`_service_web_v_version_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_process_steps_order_idx\` ON \`_service_web_v_version_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_process_steps_parent_id_idx\` ON \`_service_web_v_version_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_reasons_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_reasons_items_order_idx\` ON \`_service_web_v_version_reasons_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_reasons_items_parent_id_idx\` ON \`_service_web_v_version_reasons_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v_version_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_faqs_groups_questions_order_idx\` ON \`_service_web_v_version_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_faqs_groups_questions_parent_id_idx\` ON \`_service_web_v_version_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_faqs_groups_order_idx\` ON \`_service_web_v_version_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_faqs_groups_parent_id_idx\` ON \`_service_web_v_version_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_pricing_plans_includes_order_idx\` ON \`_service_web_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_web_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_pricing_plans_order_idx\` ON \`_service_web_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_pricing_plans_parent_id_idx\` ON \`_service_web_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_web_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_pricing_factors_order_idx\` ON \`_service_web_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_pricing_factors_parent_id_idx\` ON \`_service_web_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_web_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_builds_title\` text,
  	\`version_builds_lead\` text,
  	\`version_situations_title\` text,
  	\`version_situations_lead\` text,
  	\`version_platforms_title\` text,
  	\`version_specialisms_title\` text,
  	\`version_specialisms_lead\` text,
  	\`version_support_title\` text,
  	\`version_handover_title\` text,
  	\`version_handover_lead\` text,
  	\`version_checks_title\` text,
  	\`version_process_title\` text,
  	\`version_process_lead\` text,
  	\`version_reasons_title\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_web_v_version_version__status_idx\` ON \`_service_web_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_created_at_idx\` ON \`_service_web_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_updated_at_idx\` ON \`_service_web_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_web_v_latest_idx\` ON \`_service_web_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_design_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_scope_items_tags_order_idx\` ON \`service_design_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_scope_items_tags_parent_id_idx\` ON \`service_design_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_scope_items_order_idx\` ON \`service_design_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_scope_items_parent_id_idx\` ON \`service_design_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_situations_items_order_idx\` ON \`service_design_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_situations_items_parent_id_idx\` ON \`service_design_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_tools_items_order_idx\` ON \`service_design_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_tools_items_parent_id_idx\` ON \`service_design_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_process_steps_order_idx\` ON \`service_design_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_process_steps_parent_id_idx\` ON \`service_design_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_handover_items_order_idx\` ON \`service_design_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_handover_items_parent_id_idx\` ON \`service_design_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_checks_items_order_idx\` ON \`service_design_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_checks_items_parent_id_idx\` ON \`service_design_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_related_order_idx\` ON \`service_design_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_related_parent_id_idx\` ON \`service_design_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_faqs_groups_questions_order_idx\` ON \`service_design_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_faqs_groups_questions_parent_id_idx\` ON \`service_design_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_faqs_groups_order_idx\` ON \`service_design_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_faqs_groups_parent_id_idx\` ON \`service_design_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_pricing_plans_includes_order_idx\` ON \`service_design_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_pricing_plans_includes_parent_id_idx\` ON \`service_design_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_pricing_plans_order_idx\` ON \`service_design_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_pricing_plans_parent_id_idx\` ON \`service_design_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_design\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design_pricing_factors_order_idx\` ON \`service_design_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_design_pricing_factors_parent_id_idx\` ON \`service_design_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_design\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`names_name\` text,
  	\`names_crumb\` text,
  	\`scope_title\` text,
  	\`scope_lead\` text,
  	\`situations_title\` text,
  	\`tools_title\` text,
  	\`tools_lead\` text,
  	\`process_title\` text,
  	\`process_lead\` text,
  	\`handover_title\` text,
  	\`handover_lead\` text,
  	\`checks_title\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`specialisms_title\` text,
  	\`specialisms_lead\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`service_design__status_idx\` ON \`service_design\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v_version_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_scope_items_tags_order_idx\` ON \`_service_design_v_version_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_scope_items_tags_parent_id_idx\` ON \`_service_design_v_version_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_scope_items_order_idx\` ON \`_service_design_v_version_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_scope_items_parent_id_idx\` ON \`_service_design_v_version_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_situations_items_order_idx\` ON \`_service_design_v_version_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_situations_items_parent_id_idx\` ON \`_service_design_v_version_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_tools_items_order_idx\` ON \`_service_design_v_version_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_tools_items_parent_id_idx\` ON \`_service_design_v_version_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_process_steps_order_idx\` ON \`_service_design_v_version_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_process_steps_parent_id_idx\` ON \`_service_design_v_version_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_handover_items_order_idx\` ON \`_service_design_v_version_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_handover_items_parent_id_idx\` ON \`_service_design_v_version_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_checks_items_order_idx\` ON \`_service_design_v_version_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_checks_items_parent_id_idx\` ON \`_service_design_v_version_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_related_order_idx\` ON \`_service_design_v_version_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_related_parent_id_idx\` ON \`_service_design_v_version_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v_version_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_faqs_groups_questions_order_idx\` ON \`_service_design_v_version_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_faqs_groups_questions_parent_id_idx\` ON \`_service_design_v_version_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_faqs_groups_order_idx\` ON \`_service_design_v_version_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_faqs_groups_parent_id_idx\` ON \`_service_design_v_version_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_pricing_plans_includes_order_idx\` ON \`_service_design_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_design_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_pricing_plans_order_idx\` ON \`_service_design_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_pricing_plans_parent_id_idx\` ON \`_service_design_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_design_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_pricing_factors_order_idx\` ON \`_service_design_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_pricing_factors_parent_id_idx\` ON \`_service_design_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_design_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_names_name\` text,
  	\`version_names_crumb\` text,
  	\`version_scope_title\` text,
  	\`version_scope_lead\` text,
  	\`version_situations_title\` text,
  	\`version_tools_title\` text,
  	\`version_tools_lead\` text,
  	\`version_process_title\` text,
  	\`version_process_lead\` text,
  	\`version_handover_title\` text,
  	\`version_handover_lead\` text,
  	\`version_checks_title\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_specialisms_title\` text,
  	\`version_specialisms_lead\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_design_v_version_version__status_idx\` ON \`_service_design_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_created_at_idx\` ON \`_service_design_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_updated_at_idx\` ON \`_service_design_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_design_v_latest_idx\` ON \`_service_design_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_scope_items_tags_order_idx\` ON \`service_seo_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_scope_items_tags_parent_id_idx\` ON \`service_seo_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_scope_items_order_idx\` ON \`service_seo_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_scope_items_parent_id_idx\` ON \`service_seo_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_situations_items_order_idx\` ON \`service_seo_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_situations_items_parent_id_idx\` ON \`service_seo_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_tools_items_order_idx\` ON \`service_seo_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_tools_items_parent_id_idx\` ON \`service_seo_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_process_steps_order_idx\` ON \`service_seo_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_process_steps_parent_id_idx\` ON \`service_seo_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_handover_items_order_idx\` ON \`service_seo_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_handover_items_parent_id_idx\` ON \`service_seo_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_checks_items_order_idx\` ON \`service_seo_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_checks_items_parent_id_idx\` ON \`service_seo_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_related_order_idx\` ON \`service_seo_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_related_parent_id_idx\` ON \`service_seo_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_faqs_groups_questions_order_idx\` ON \`service_seo_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_faqs_groups_questions_parent_id_idx\` ON \`service_seo_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_faqs_groups_order_idx\` ON \`service_seo_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_faqs_groups_parent_id_idx\` ON \`service_seo_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_pricing_plans_includes_order_idx\` ON \`service_seo_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_pricing_plans_includes_parent_id_idx\` ON \`service_seo_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_pricing_plans_order_idx\` ON \`service_seo_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_pricing_plans_parent_id_idx\` ON \`service_seo_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_seo\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo_pricing_factors_order_idx\` ON \`service_seo_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_seo_pricing_factors_parent_id_idx\` ON \`service_seo_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_seo\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`names_name\` text,
  	\`names_crumb\` text,
  	\`scope_title\` text,
  	\`scope_lead\` text,
  	\`situations_title\` text,
  	\`tools_title\` text,
  	\`tools_lead\` text,
  	\`process_title\` text,
  	\`process_lead\` text,
  	\`handover_title\` text,
  	\`handover_lead\` text,
  	\`checks_title\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`specialisms_title\` text,
  	\`specialisms_lead\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`service_seo__status_idx\` ON \`service_seo\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v_version_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_scope_items_tags_order_idx\` ON \`_service_seo_v_version_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_scope_items_tags_parent_id_idx\` ON \`_service_seo_v_version_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_scope_items_order_idx\` ON \`_service_seo_v_version_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_scope_items_parent_id_idx\` ON \`_service_seo_v_version_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_situations_items_order_idx\` ON \`_service_seo_v_version_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_situations_items_parent_id_idx\` ON \`_service_seo_v_version_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_tools_items_order_idx\` ON \`_service_seo_v_version_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_tools_items_parent_id_idx\` ON \`_service_seo_v_version_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_process_steps_order_idx\` ON \`_service_seo_v_version_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_process_steps_parent_id_idx\` ON \`_service_seo_v_version_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_handover_items_order_idx\` ON \`_service_seo_v_version_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_handover_items_parent_id_idx\` ON \`_service_seo_v_version_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_checks_items_order_idx\` ON \`_service_seo_v_version_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_checks_items_parent_id_idx\` ON \`_service_seo_v_version_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_related_order_idx\` ON \`_service_seo_v_version_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_related_parent_id_idx\` ON \`_service_seo_v_version_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v_version_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_faqs_groups_questions_order_idx\` ON \`_service_seo_v_version_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_faqs_groups_questions_parent_id_idx\` ON \`_service_seo_v_version_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_faqs_groups_order_idx\` ON \`_service_seo_v_version_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_faqs_groups_parent_id_idx\` ON \`_service_seo_v_version_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_pricing_plans_includes_order_idx\` ON \`_service_seo_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_seo_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_pricing_plans_order_idx\` ON \`_service_seo_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_pricing_plans_parent_id_idx\` ON \`_service_seo_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_seo_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_pricing_factors_order_idx\` ON \`_service_seo_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_pricing_factors_parent_id_idx\` ON \`_service_seo_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_seo_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_names_name\` text,
  	\`version_names_crumb\` text,
  	\`version_scope_title\` text,
  	\`version_scope_lead\` text,
  	\`version_situations_title\` text,
  	\`version_tools_title\` text,
  	\`version_tools_lead\` text,
  	\`version_process_title\` text,
  	\`version_process_lead\` text,
  	\`version_handover_title\` text,
  	\`version_handover_lead\` text,
  	\`version_checks_title\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_specialisms_title\` text,
  	\`version_specialisms_lead\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_seo_v_version_version__status_idx\` ON \`_service_seo_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_created_at_idx\` ON \`_service_seo_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_updated_at_idx\` ON \`_service_seo_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_seo_v_latest_idx\` ON \`_service_seo_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_scope_items_tags_order_idx\` ON \`service_ppc_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_scope_items_tags_parent_id_idx\` ON \`service_ppc_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_scope_items_order_idx\` ON \`service_ppc_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_scope_items_parent_id_idx\` ON \`service_ppc_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_situations_items_order_idx\` ON \`service_ppc_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_situations_items_parent_id_idx\` ON \`service_ppc_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_tools_items_order_idx\` ON \`service_ppc_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_tools_items_parent_id_idx\` ON \`service_ppc_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_process_steps_order_idx\` ON \`service_ppc_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_process_steps_parent_id_idx\` ON \`service_ppc_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_handover_items_order_idx\` ON \`service_ppc_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_handover_items_parent_id_idx\` ON \`service_ppc_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_checks_items_order_idx\` ON \`service_ppc_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_checks_items_parent_id_idx\` ON \`service_ppc_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_related_order_idx\` ON \`service_ppc_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_related_parent_id_idx\` ON \`service_ppc_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_faqs_groups_questions_order_idx\` ON \`service_ppc_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_faqs_groups_questions_parent_id_idx\` ON \`service_ppc_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_faqs_groups_order_idx\` ON \`service_ppc_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_faqs_groups_parent_id_idx\` ON \`service_ppc_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_pricing_plans_includes_order_idx\` ON \`service_ppc_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_pricing_plans_includes_parent_id_idx\` ON \`service_ppc_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_pricing_plans_order_idx\` ON \`service_ppc_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_pricing_plans_parent_id_idx\` ON \`service_ppc_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ppc\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc_pricing_factors_order_idx\` ON \`service_ppc_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ppc_pricing_factors_parent_id_idx\` ON \`service_ppc_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ppc\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`names_name\` text,
  	\`names_crumb\` text,
  	\`scope_title\` text,
  	\`scope_lead\` text,
  	\`situations_title\` text,
  	\`tools_title\` text,
  	\`tools_lead\` text,
  	\`process_title\` text,
  	\`process_lead\` text,
  	\`handover_title\` text,
  	\`handover_lead\` text,
  	\`checks_title\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`specialisms_title\` text,
  	\`specialisms_lead\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ppc__status_idx\` ON \`service_ppc\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v_version_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_scope_items_tags_order_idx\` ON \`_service_ppc_v_version_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_scope_items_tags_parent_id_idx\` ON \`_service_ppc_v_version_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_scope_items_order_idx\` ON \`_service_ppc_v_version_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_scope_items_parent_id_idx\` ON \`_service_ppc_v_version_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_situations_items_order_idx\` ON \`_service_ppc_v_version_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_situations_items_parent_id_idx\` ON \`_service_ppc_v_version_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_tools_items_order_idx\` ON \`_service_ppc_v_version_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_tools_items_parent_id_idx\` ON \`_service_ppc_v_version_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_process_steps_order_idx\` ON \`_service_ppc_v_version_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_process_steps_parent_id_idx\` ON \`_service_ppc_v_version_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_handover_items_order_idx\` ON \`_service_ppc_v_version_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_handover_items_parent_id_idx\` ON \`_service_ppc_v_version_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_checks_items_order_idx\` ON \`_service_ppc_v_version_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_checks_items_parent_id_idx\` ON \`_service_ppc_v_version_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_related_order_idx\` ON \`_service_ppc_v_version_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_related_parent_id_idx\` ON \`_service_ppc_v_version_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v_version_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_faqs_groups_questions_order_idx\` ON \`_service_ppc_v_version_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_faqs_groups_questions_parent_id_idx\` ON \`_service_ppc_v_version_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_faqs_groups_order_idx\` ON \`_service_ppc_v_version_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_faqs_groups_parent_id_idx\` ON \`_service_ppc_v_version_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_pricing_plans_includes_order_idx\` ON \`_service_ppc_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_ppc_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_pricing_plans_order_idx\` ON \`_service_ppc_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_pricing_plans_parent_id_idx\` ON \`_service_ppc_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ppc_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_pricing_factors_order_idx\` ON \`_service_ppc_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_pricing_factors_parent_id_idx\` ON \`_service_ppc_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ppc_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_names_name\` text,
  	\`version_names_crumb\` text,
  	\`version_scope_title\` text,
  	\`version_scope_lead\` text,
  	\`version_situations_title\` text,
  	\`version_tools_title\` text,
  	\`version_tools_lead\` text,
  	\`version_process_title\` text,
  	\`version_process_lead\` text,
  	\`version_handover_title\` text,
  	\`version_handover_lead\` text,
  	\`version_checks_title\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_specialisms_title\` text,
  	\`version_specialisms_lead\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_version_version__status_idx\` ON \`_service_ppc_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_created_at_idx\` ON \`_service_ppc_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_updated_at_idx\` ON \`_service_ppc_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_ppc_v_latest_idx\` ON \`_service_ppc_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_social_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_scope_items_tags_order_idx\` ON \`service_social_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_scope_items_tags_parent_id_idx\` ON \`service_social_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_scope_items_order_idx\` ON \`service_social_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_scope_items_parent_id_idx\` ON \`service_social_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_situations_items_order_idx\` ON \`service_social_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_situations_items_parent_id_idx\` ON \`service_social_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_tools_items_order_idx\` ON \`service_social_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_tools_items_parent_id_idx\` ON \`service_social_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_process_steps_order_idx\` ON \`service_social_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_process_steps_parent_id_idx\` ON \`service_social_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_handover_items_order_idx\` ON \`service_social_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_handover_items_parent_id_idx\` ON \`service_social_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_checks_items_order_idx\` ON \`service_social_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_checks_items_parent_id_idx\` ON \`service_social_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_related_order_idx\` ON \`service_social_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_related_parent_id_idx\` ON \`service_social_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_faqs_groups_questions_order_idx\` ON \`service_social_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_faqs_groups_questions_parent_id_idx\` ON \`service_social_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_faqs_groups_order_idx\` ON \`service_social_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_faqs_groups_parent_id_idx\` ON \`service_social_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_pricing_plans_includes_order_idx\` ON \`service_social_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_pricing_plans_includes_parent_id_idx\` ON \`service_social_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_pricing_plans_order_idx\` ON \`service_social_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_pricing_plans_parent_id_idx\` ON \`service_social_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_social\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social_pricing_factors_order_idx\` ON \`service_social_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_social_pricing_factors_parent_id_idx\` ON \`service_social_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_social\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`names_name\` text,
  	\`names_crumb\` text,
  	\`scope_title\` text,
  	\`scope_lead\` text,
  	\`situations_title\` text,
  	\`tools_title\` text,
  	\`tools_lead\` text,
  	\`process_title\` text,
  	\`process_lead\` text,
  	\`handover_title\` text,
  	\`handover_lead\` text,
  	\`checks_title\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`specialisms_title\` text,
  	\`specialisms_lead\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`service_social__status_idx\` ON \`service_social\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v_version_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_scope_items_tags_order_idx\` ON \`_service_social_v_version_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_scope_items_tags_parent_id_idx\` ON \`_service_social_v_version_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_scope_items_order_idx\` ON \`_service_social_v_version_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_scope_items_parent_id_idx\` ON \`_service_social_v_version_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_situations_items_order_idx\` ON \`_service_social_v_version_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_situations_items_parent_id_idx\` ON \`_service_social_v_version_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_tools_items_order_idx\` ON \`_service_social_v_version_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_tools_items_parent_id_idx\` ON \`_service_social_v_version_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_process_steps_order_idx\` ON \`_service_social_v_version_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_process_steps_parent_id_idx\` ON \`_service_social_v_version_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_handover_items_order_idx\` ON \`_service_social_v_version_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_handover_items_parent_id_idx\` ON \`_service_social_v_version_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_checks_items_order_idx\` ON \`_service_social_v_version_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_checks_items_parent_id_idx\` ON \`_service_social_v_version_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_related_order_idx\` ON \`_service_social_v_version_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_related_parent_id_idx\` ON \`_service_social_v_version_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v_version_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_faqs_groups_questions_order_idx\` ON \`_service_social_v_version_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_faqs_groups_questions_parent_id_idx\` ON \`_service_social_v_version_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_faqs_groups_order_idx\` ON \`_service_social_v_version_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_faqs_groups_parent_id_idx\` ON \`_service_social_v_version_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_pricing_plans_includes_order_idx\` ON \`_service_social_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_social_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_pricing_plans_order_idx\` ON \`_service_social_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_pricing_plans_parent_id_idx\` ON \`_service_social_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_social_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_pricing_factors_order_idx\` ON \`_service_social_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_pricing_factors_parent_id_idx\` ON \`_service_social_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_social_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_names_name\` text,
  	\`version_names_crumb\` text,
  	\`version_scope_title\` text,
  	\`version_scope_lead\` text,
  	\`version_situations_title\` text,
  	\`version_tools_title\` text,
  	\`version_tools_lead\` text,
  	\`version_process_title\` text,
  	\`version_process_lead\` text,
  	\`version_handover_title\` text,
  	\`version_handover_lead\` text,
  	\`version_checks_title\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_specialisms_title\` text,
  	\`version_specialisms_lead\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_social_v_version_version__status_idx\` ON \`_service_social_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_created_at_idx\` ON \`_service_social_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_updated_at_idx\` ON \`_service_social_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_social_v_latest_idx\` ON \`_service_social_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_scope_items_tags_order_idx\` ON \`service_ai_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_scope_items_tags_parent_id_idx\` ON \`service_ai_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_scope_items_order_idx\` ON \`service_ai_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_scope_items_parent_id_idx\` ON \`service_ai_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_situations_items_order_idx\` ON \`service_ai_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_situations_items_parent_id_idx\` ON \`service_ai_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_tools_items_order_idx\` ON \`service_ai_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_tools_items_parent_id_idx\` ON \`service_ai_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_process_steps_order_idx\` ON \`service_ai_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_process_steps_parent_id_idx\` ON \`service_ai_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_handover_items_order_idx\` ON \`service_ai_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_handover_items_parent_id_idx\` ON \`service_ai_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_checks_items_order_idx\` ON \`service_ai_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_checks_items_parent_id_idx\` ON \`service_ai_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_related_order_idx\` ON \`service_ai_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_related_parent_id_idx\` ON \`service_ai_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_faqs_groups_questions_order_idx\` ON \`service_ai_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_faqs_groups_questions_parent_id_idx\` ON \`service_ai_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`category\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_faqs_groups_order_idx\` ON \`service_ai_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_faqs_groups_parent_id_idx\` ON \`service_ai_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_pricing_plans_includes_order_idx\` ON \`service_ai_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_pricing_plans_includes_parent_id_idx\` ON \`service_ai_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_pricing_plans_order_idx\` ON \`service_ai_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_pricing_plans_parent_id_idx\` ON \`service_ai_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`service_ai\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai_pricing_factors_order_idx\` ON \`service_ai_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`service_ai_pricing_factors_parent_id_idx\` ON \`service_ai_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`service_ai\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_title\` text,
  	\`hero_title_light\` text,
  	\`hero_intro\` text,
  	\`names_name\` text,
  	\`names_crumb\` text,
  	\`scope_title\` text,
  	\`scope_lead\` text,
  	\`situations_title\` text,
  	\`tools_title\` text,
  	\`tools_lead\` text,
  	\`process_title\` text,
  	\`process_lead\` text,
  	\`handover_title\` text,
  	\`handover_lead\` text,
  	\`checks_title\` text,
  	\`faqs_title\` text,
  	\`faqs_intro\` text,
  	\`specialisms_title\` text,
  	\`specialisms_lead\` text,
  	\`pricing_show_prices\` integer DEFAULT false,
  	\`pricing_per\` text,
  	\`pricing_note\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`_status\` text DEFAULT 'draft',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`service_ai__status_idx\` ON \`service_ai\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_scope_items_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v_version_scope_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_scope_items_tags_order_idx\` ON \`_service_ai_v_version_scope_items_tags\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_scope_items_tags_parent_id_idx\` ON \`_service_ai_v_version_scope_items_tags\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_scope_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_scope_items_order_idx\` ON \`_service_ai_v_version_scope_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_scope_items_parent_id_idx\` ON \`_service_ai_v_version_scope_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_situations_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_situations_items_order_idx\` ON \`_service_ai_v_version_situations_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_situations_items_parent_id_idx\` ON \`_service_ai_v_version_situations_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_tools_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_tools_items_order_idx\` ON \`_service_ai_v_version_tools_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_tools_items_parent_id_idx\` ON \`_service_ai_v_version_tools_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_process_steps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`you\` text,
  	\`us\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_process_steps_order_idx\` ON \`_service_ai_v_version_process_steps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_process_steps_parent_id_idx\` ON \`_service_ai_v_version_process_steps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_handover_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_handover_items_order_idx\` ON \`_service_ai_v_version_handover_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_handover_items_parent_id_idx\` ON \`_service_ai_v_version_handover_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_checks_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_checks_items_order_idx\` ON \`_service_ai_v_version_checks_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_checks_items_parent_id_idx\` ON \`_service_ai_v_version_checks_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_related\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`option\` text,
  	\`body\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_related_order_idx\` ON \`_service_ai_v_version_related\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_related_parent_id_idx\` ON \`_service_ai_v_version_related\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_faqs_groups_questions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`q\` text,
  	\`a\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v_version_faqs_groups\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_faqs_groups_questions_order_idx\` ON \`_service_ai_v_version_faqs_groups_questions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_faqs_groups_questions_parent_id_idx\` ON \`_service_ai_v_version_faqs_groups_questions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_faqs_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`category\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_faqs_groups_order_idx\` ON \`_service_ai_v_version_faqs_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_faqs_groups_parent_id_idx\` ON \`_service_ai_v_version_faqs_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_pricing_plans_includes\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v_version_pricing_plans\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_pricing_plans_includes_order_idx\` ON \`_service_ai_v_version_pricing_plans_includes\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_pricing_plans_includes_parent_id_idx\` ON \`_service_ai_v_version_pricing_plans_includes\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_pricing_plans\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`fit\` text,
  	\`price\` numeric,
  	\`amount\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_pricing_plans_order_idx\` ON \`_service_ai_v_version_pricing_plans\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_pricing_plans_parent_id_idx\` ON \`_service_ai_v_version_pricing_plans\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v_version_pricing_factors\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_service_ai_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_pricing_factors_order_idx\` ON \`_service_ai_v_version_pricing_factors\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_pricing_factors_parent_id_idx\` ON \`_service_ai_v_version_pricing_factors\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_service_ai_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_hero_title\` text,
  	\`version_hero_title_light\` text,
  	\`version_hero_intro\` text,
  	\`version_names_name\` text,
  	\`version_names_crumb\` text,
  	\`version_scope_title\` text,
  	\`version_scope_lead\` text,
  	\`version_situations_title\` text,
  	\`version_tools_title\` text,
  	\`version_tools_lead\` text,
  	\`version_process_title\` text,
  	\`version_process_lead\` text,
  	\`version_handover_title\` text,
  	\`version_handover_lead\` text,
  	\`version_checks_title\` text,
  	\`version_faqs_title\` text,
  	\`version_faqs_intro\` text,
  	\`version_specialisms_title\` text,
  	\`version_specialisms_lead\` text,
  	\`version_pricing_show_prices\` integer DEFAULT false,
  	\`version_pricing_per\` text,
  	\`version_pricing_note\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer
  );
  `)
  await db.run(sql`CREATE INDEX \`_service_ai_v_version_version__status_idx\` ON \`_service_ai_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_created_at_idx\` ON \`_service_ai_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_updated_at_idx\` ON \`_service_ai_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_service_ai_v_latest_idx\` ON \`_service_ai_v\` (\`latest\`);`)
  await db.run(sql`CREATE TABLE \`navigation_services_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`column\` text DEFAULT '1' NOT NULL,
  	\`icon\` text DEFAULT 'Layers' NOT NULL,
  	\`blurb\` text NOT NULL,
  	\`service\` text NOT NULL,
  	\`page_id\` integer,
  	FOREIGN KEY (\`page_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`navigation_services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_services_groups_order_idx\` ON \`navigation_services_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_services_groups_parent_id_idx\` ON \`navigation_services_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`navigation_services_groups_page_idx\` ON \`navigation_services_groups\` (\`page_id\`);`)
  await db.run(sql`CREATE TABLE \`navigation_services\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_services_order_idx\` ON \`navigation_services\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_services_parent_id_idx\` ON \`navigation_services\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`navigation_company_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`navigation_company\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_company_items_order_idx\` ON \`navigation_company_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_company_items_parent_id_idx\` ON \`navigation_company_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`navigation_company\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`column\` text DEFAULT '1' NOT NULL,
  	\`blurb\` text NOT NULL,
  	\`icon\` text DEFAULT 'Layers' NOT NULL,
  	\`scene\` text DEFAULT 'about' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_company_order_idx\` ON \`navigation_company\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_company_parent_id_idx\` ON \`navigation_company\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`navigation_header\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_header_order_idx\` ON \`navigation_header\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_header_parent_id_idx\` ON \`navigation_header\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`navigation_footer\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_footer_order_idx\` ON \`navigation_footer\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_footer_parent_id_idx\` ON \`navigation_footer\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`navigation\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`navigation_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`service_pages_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`navigation\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`service_pages_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`navigation_rels_order_idx\` ON \`navigation_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`navigation_rels_parent_idx\` ON \`navigation_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`navigation_rels_path_idx\` ON \`navigation_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`navigation_rels_service_pages_id_idx\` ON \`navigation_rels\` (\`service_pages_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_version_services_groups\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`column\` text DEFAULT '1' NOT NULL,
  	\`icon\` text DEFAULT 'Layers' NOT NULL,
  	\`blurb\` text NOT NULL,
  	\`service\` text NOT NULL,
  	\`page_id\` integer,
  	\`_uuid\` text,
  	FOREIGN KEY (\`page_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_navigation_v_version_services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_services_groups_order_idx\` ON \`_navigation_v_version_services_groups\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_services_groups_parent_id_idx\` ON \`_navigation_v_version_services_groups\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_services_groups_page_idx\` ON \`_navigation_v_version_services_groups\` (\`page_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_version_services\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_navigation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_services_order_idx\` ON \`_navigation_v_version_services\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_services_parent_id_idx\` ON \`_navigation_v_version_services\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_version_company_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_navigation_v_version_company\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_company_items_order_idx\` ON \`_navigation_v_version_company_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_company_items_parent_id_idx\` ON \`_navigation_v_version_company_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_version_company\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`column\` text DEFAULT '1' NOT NULL,
  	\`blurb\` text NOT NULL,
  	\`icon\` text DEFAULT 'Layers' NOT NULL,
  	\`scene\` text DEFAULT 'about' NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_navigation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_company_order_idx\` ON \`_navigation_v_version_company\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_company_parent_id_idx\` ON \`_navigation_v_version_company\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_version_header\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_navigation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_header_order_idx\` ON \`_navigation_v_version_header\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_header_parent_id_idx\` ON \`_navigation_v_version_header\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_version_footer\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_navigation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_footer_order_idx\` ON \`_navigation_v_version_footer\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_version_footer_parent_id_idx\` ON \`_navigation_v_version_footer\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_created_at_idx\` ON \`_navigation_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_updated_at_idx\` ON \`_navigation_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`_navigation_v_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`service_pages_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`_navigation_v\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`service_pages_id\`) REFERENCES \`service_pages\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_navigation_v_rels_order_idx\` ON \`_navigation_v_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_rels_parent_idx\` ON \`_navigation_v_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_rels_path_idx\` ON \`_navigation_v_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`_navigation_v_rels_service_pages_id_idx\` ON \`_navigation_v_rels\` (\`service_pages_id\`);`)
  await db.run(sql`CREATE TABLE \`settings_enquiries_hints\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`settings_enquiries_hints_order_idx\` ON \`settings_enquiries_hints\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`settings_enquiries_hints_parent_id_idx\` ON \`settings_enquiries_hints\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`settings_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` numeric NOT NULL,
  	\`suffix\` text,
  	\`label\` text NOT NULL,
  	\`icon\` text DEFAULT 'Users' NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`settings_stats_order_idx\` ON \`settings_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`settings_stats_parent_id_idx\` ON \`settings_stats\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`contact_email\` text,
  	\`contact_phone\` text,
  	\`contact_whatsapp\` text,
  	\`contact_hours\` text,
  	\`enquiries_notify\` text,
  	\`enquiries_title\` text NOT NULL,
  	\`enquiries_intro\` text NOT NULL,
  	\`social_linkedin\` text,
  	\`social_instagram\` text,
  	\`social_facebook\` text,
  	\`social_youtube\` text,
  	\`footer_intro\` text NOT NULL,
  	\`footer_closing_light\` text,
  	\`footer_closing_bold\` text,
  	\`billing_quarterly\` numeric DEFAULT 0,
  	\`billing_yearly\` numeric DEFAULT 0,
  	\`search_google_verification\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`_settings_v_version_enquiries_hints\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_settings_v_version_enquiries_hints_order_idx\` ON \`_settings_v_version_enquiries_hints\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_version_enquiries_hints_parent_id_idx\` ON \`_settings_v_version_enquiries_hints\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_settings_v_version_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`value\` numeric NOT NULL,
  	\`suffix\` text,
  	\`label\` text NOT NULL,
  	\`icon\` text DEFAULT 'Users' NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_settings_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_settings_v_version_stats_order_idx\` ON \`_settings_v_version_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_version_stats_parent_id_idx\` ON \`_settings_v_version_stats\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_settings_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_contact_email\` text,
  	\`version_contact_phone\` text,
  	\`version_contact_whatsapp\` text,
  	\`version_contact_hours\` text,
  	\`version_enquiries_notify\` text,
  	\`version_enquiries_title\` text NOT NULL,
  	\`version_enquiries_intro\` text NOT NULL,
  	\`version_social_linkedin\` text,
  	\`version_social_instagram\` text,
  	\`version_social_facebook\` text,
  	\`version_social_youtube\` text,
  	\`version_footer_intro\` text NOT NULL,
  	\`version_footer_closing_light\` text,
  	\`version_footer_closing_bold\` text,
  	\`version_billing_quarterly\` numeric DEFAULT 0,
  	\`version_billing_yearly\` numeric DEFAULT 0,
  	\`version_search_google_verification\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`_settings_v_created_at_idx\` ON \`_settings_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_settings_v_updated_at_idx\` ON \`_settings_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE TABLE \`legal_privacy_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`legal\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`legal_privacy_sections_order_idx\` ON \`legal_privacy_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`legal_privacy_sections_parent_id_idx\` ON \`legal_privacy_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`legal_terms_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`legal\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`legal_terms_sections_order_idx\` ON \`legal_terms_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`legal_terms_sections_parent_id_idx\` ON \`legal_terms_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`legal\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`approved\` integer DEFAULT false,
  	\`facts_email\` text,
  	\`facts_legal_name\` text,
  	\`facts_address\` text,
  	\`facts_governing_law\` text,
  	\`facts_hosting_provider\` text,
  	\`facts_enquiry_tool\` text,
  	\`facts_enquiry_retention\` text,
  	\`facts_legal_updated\` text,
  	\`privacy_title\` text NOT NULL,
  	\`privacy_intro\` text NOT NULL,
  	\`privacy_seo_title\` text NOT NULL,
  	\`privacy_seo_description\` text NOT NULL,
  	\`terms_title\` text NOT NULL,
  	\`terms_intro\` text NOT NULL,
  	\`terms_seo_title\` text NOT NULL,
  	\`terms_seo_description\` text NOT NULL,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`_legal_v_version_privacy_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_legal_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_legal_v_version_privacy_sections_order_idx\` ON \`_legal_v_version_privacy_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_legal_v_version_privacy_sections_parent_id_idx\` ON \`_legal_v_version_privacy_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_legal_v_version_terms_sections\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text NOT NULL,
  	\`body\` text NOT NULL,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_legal_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_legal_v_version_terms_sections_order_idx\` ON \`_legal_v_version_terms_sections\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_legal_v_version_terms_sections_parent_id_idx\` ON \`_legal_v_version_terms_sections\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_legal_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`version_approved\` integer DEFAULT false,
  	\`version_facts_email\` text,
  	\`version_facts_legal_name\` text,
  	\`version_facts_address\` text,
  	\`version_facts_governing_law\` text,
  	\`version_facts_hosting_provider\` text,
  	\`version_facts_enquiry_tool\` text,
  	\`version_facts_enquiry_retention\` text,
  	\`version_facts_legal_updated\` text,
  	\`version_privacy_title\` text NOT NULL,
  	\`version_privacy_intro\` text NOT NULL,
  	\`version_privacy_seo_title\` text NOT NULL,
  	\`version_privacy_seo_description\` text NOT NULL,
  	\`version_terms_title\` text NOT NULL,
  	\`version_terms_intro\` text NOT NULL,
  	\`version_terms_seo_title\` text NOT NULL,
  	\`version_terms_seo_description\` text NOT NULL,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`_legal_v_created_at_idx\` ON \`_legal_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_legal_v_updated_at_idx\` ON \`_legal_v\` (\`updated_at\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`enquiries_services\`;`)
  await db.run(sql`DROP TABLE \`enquiries\`;`)
  await db.run(sql`DROP TABLE \`posts_related\`;`)
  await db.run(sql`DROP TABLE \`posts\`;`)
  await db.run(sql`DROP TABLE \`_posts_v_version_related\`;`)
  await db.run(sql`DROP TABLE \`_posts_v\`;`)
  await db.run(sql`DROP TABLE \`service_pages_brief_plan\`;`)
  await db.run(sql`DROP TABLE \`service_pages_work\`;`)
  await db.run(sql`DROP TABLE \`service_pages_yes\`;`)
  await db.run(sql`DROP TABLE \`service_pages_no\`;`)
  await db.run(sql`DROP TABLE \`service_pages_need\`;`)
  await db.run(sql`DROP TABLE \`service_pages_checks\`;`)
  await db.run(sql`DROP TABLE \`service_pages_faqs\`;`)
  await db.run(sql`DROP TABLE \`service_pages_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_pages_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_pages_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_pages\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_brief_plan\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_work\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_yes\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_no\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_need\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_checks\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_faqs\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_pages_v\`;`)
  await db.run(sql`DROP TABLE \`case_studies_services\`;`)
  await db.run(sql`DROP TABLE \`case_studies_problem\`;`)
  await db.run(sql`DROP TABLE \`case_studies_work\`;`)
  await db.run(sql`DROP TABLE \`case_studies_outcome\`;`)
  await db.run(sql`DROP TABLE \`case_studies\`;`)
  await db.run(sql`DROP TABLE \`_case_studies_v_version_services\`;`)
  await db.run(sql`DROP TABLE \`_case_studies_v_version_problem\`;`)
  await db.run(sql`DROP TABLE \`_case_studies_v_version_work\`;`)
  await db.run(sql`DROP TABLE \`_case_studies_v_version_outcome\`;`)
  await db.run(sql`DROP TABLE \`_case_studies_v\`;`)
  await db.run(sql`DROP TABLE \`pages\`;`)
  await db.run(sql`DROP TABLE \`_pages_v\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`team\`;`)
  await db.run(sql`DROP TABLE \`testimonials\`;`)
  await db.run(sql`DROP TABLE \`partners\`;`)
  await db.run(sql`DROP TABLE \`redirects\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`page_home_facts_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_services_items_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_services_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_split_you\`;`)
  await db.run(sql`DROP TABLE \`page_home_split_us\`;`)
  await db.run(sql`DROP TABLE \`page_home_why_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_quality_items_checks\`;`)
  await db.run(sql`DROP TABLE \`page_home_quality_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_process_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_engagement_items\`;`)
  await db.run(sql`DROP TABLE \`page_home_platforms_items\`;`)
  await db.run(sql`DROP TABLE \`page_home\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_facts_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_services_items_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_services_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_split_you\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_split_us\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_why_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_quality_items_checks\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_quality_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_process_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_engagement_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v_version_platforms_items\`;`)
  await db.run(sql`DROP TABLE \`_page_home_v\`;`)
  await db.run(sql`DROP TABLE \`page_about_story_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`page_about_team_disciplines\`;`)
  await db.run(sql`DROP TABLE \`page_about_principles_items\`;`)
  await db.run(sql`DROP TABLE \`page_about\`;`)
  await db.run(sql`DROP TABLE \`_page_about_v_version_story_paragraphs\`;`)
  await db.run(sql`DROP TABLE \`_page_about_v_version_team_disciplines\`;`)
  await db.run(sql`DROP TABLE \`_page_about_v_version_principles_items\`;`)
  await db.run(sql`DROP TABLE \`_page_about_v\`;`)
  await db.run(sql`DROP TABLE \`page_services_requests_items\`;`)
  await db.run(sql`DROP TABLE \`page_services\`;`)
  await db.run(sql`DROP TABLE \`_page_services_v_version_requests_items\`;`)
  await db.run(sql`DROP TABLE \`_page_services_v\`;`)
  await db.run(sql`DROP TABLE \`page_solutions_ways_examples\`;`)
  await db.run(sql`DROP TABLE \`page_solutions_ways\`;`)
  await db.run(sql`DROP TABLE \`page_solutions_signs_items\`;`)
  await db.run(sql`DROP TABLE \`page_solutions\`;`)
  await db.run(sql`DROP TABLE \`_page_solutions_v_version_ways_examples\`;`)
  await db.run(sql`DROP TABLE \`_page_solutions_v_version_ways\`;`)
  await db.run(sql`DROP TABLE \`_page_solutions_v_version_signs_items\`;`)
  await db.run(sql`DROP TABLE \`_page_solutions_v\`;`)
  await db.run(sql`DROP TABLE \`page_partner_reasons_items\`;`)
  await db.run(sql`DROP TABLE \`page_partner_start_steps\`;`)
  await db.run(sql`DROP TABLE \`page_partner_agreements_items\`;`)
  await db.run(sql`DROP TABLE \`page_partner_fit_good\`;`)
  await db.run(sql`DROP TABLE \`page_partner_fit_poor\`;`)
  await db.run(sql`DROP TABLE \`page_partner_form_hints\`;`)
  await db.run(sql`DROP TABLE \`page_partner\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v_version_reasons_items\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v_version_start_steps\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v_version_agreements_items\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v_version_fit_good\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v_version_fit_poor\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v_version_form_hints\`;`)
  await db.run(sql`DROP TABLE \`_page_partner_v\`;`)
  await db.run(sql`DROP TABLE \`page_quote_next_steps\`;`)
  await db.run(sql`DROP TABLE \`page_quote_factors_items\`;`)
  await db.run(sql`DROP TABLE \`page_quote\`;`)
  await db.run(sql`DROP TABLE \`_page_quote_v_version_next_steps\`;`)
  await db.run(sql`DROP TABLE \`_page_quote_v_version_factors_items\`;`)
  await db.run(sql`DROP TABLE \`_page_quote_v\`;`)
  await db.run(sql`DROP TABLE \`page_contact_routes_items\`;`)
  await db.run(sql`DROP TABLE \`page_contact\`;`)
  await db.run(sql`DROP TABLE \`_page_contact_v_version_routes_items\`;`)
  await db.run(sql`DROP TABLE \`_page_contact_v\`;`)
  await db.run(sql`DROP TABLE \`page_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`page_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`page_faqs_form_hints\`;`)
  await db.run(sql`DROP TABLE \`page_faqs\`;`)
  await db.run(sql`DROP TABLE \`_page_faqs_v_version_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_page_faqs_v_version_groups\`;`)
  await db.run(sql`DROP TABLE \`_page_faqs_v_version_form_hints\`;`)
  await db.run(sql`DROP TABLE \`_page_faqs_v\`;`)
  await db.run(sql`DROP TABLE \`page_blog\`;`)
  await db.run(sql`DROP TABLE \`_page_blog_v\`;`)
  await db.run(sql`DROP TABLE \`page_case_studies\`;`)
  await db.run(sql`DROP TABLE \`_page_case_studies_v\`;`)
  await db.run(sql`DROP TABLE \`service_web_builds_items_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_builds_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_situations_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_platforms_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_support_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_handover_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_checks_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_process_steps\`;`)
  await db.run(sql`DROP TABLE \`service_web_reasons_items\`;`)
  await db.run(sql`DROP TABLE \`service_web_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`service_web_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`service_web_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_web_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_web_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_web\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_builds_items_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_builds_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_situations_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_platforms_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_support_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_handover_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_checks_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_process_steps\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_reasons_items\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_web_v\`;`)
  await db.run(sql`DROP TABLE \`service_design_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`service_design_scope_items\`;`)
  await db.run(sql`DROP TABLE \`service_design_situations_items\`;`)
  await db.run(sql`DROP TABLE \`service_design_tools_items\`;`)
  await db.run(sql`DROP TABLE \`service_design_process_steps\`;`)
  await db.run(sql`DROP TABLE \`service_design_handover_items\`;`)
  await db.run(sql`DROP TABLE \`service_design_checks_items\`;`)
  await db.run(sql`DROP TABLE \`service_design_related\`;`)
  await db.run(sql`DROP TABLE \`service_design_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`service_design_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`service_design_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_design_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_design_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_design\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_scope_items\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_situations_items\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_tools_items\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_process_steps\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_handover_items\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_checks_items\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_related\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_design_v\`;`)
  await db.run(sql`DROP TABLE \`service_seo_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`service_seo_scope_items\`;`)
  await db.run(sql`DROP TABLE \`service_seo_situations_items\`;`)
  await db.run(sql`DROP TABLE \`service_seo_tools_items\`;`)
  await db.run(sql`DROP TABLE \`service_seo_process_steps\`;`)
  await db.run(sql`DROP TABLE \`service_seo_handover_items\`;`)
  await db.run(sql`DROP TABLE \`service_seo_checks_items\`;`)
  await db.run(sql`DROP TABLE \`service_seo_related\`;`)
  await db.run(sql`DROP TABLE \`service_seo_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`service_seo_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`service_seo_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_seo_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_seo_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_seo\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_scope_items\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_situations_items\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_tools_items\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_process_steps\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_handover_items\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_checks_items\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_related\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_seo_v\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_scope_items\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_situations_items\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_tools_items\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_process_steps\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_handover_items\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_checks_items\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_related\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_ppc_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_ppc\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_scope_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_situations_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_tools_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_process_steps\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_handover_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_checks_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_related\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_ppc_v\`;`)
  await db.run(sql`DROP TABLE \`service_social_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`service_social_scope_items\`;`)
  await db.run(sql`DROP TABLE \`service_social_situations_items\`;`)
  await db.run(sql`DROP TABLE \`service_social_tools_items\`;`)
  await db.run(sql`DROP TABLE \`service_social_process_steps\`;`)
  await db.run(sql`DROP TABLE \`service_social_handover_items\`;`)
  await db.run(sql`DROP TABLE \`service_social_checks_items\`;`)
  await db.run(sql`DROP TABLE \`service_social_related\`;`)
  await db.run(sql`DROP TABLE \`service_social_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`service_social_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`service_social_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_social_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_social_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_social\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_scope_items\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_situations_items\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_tools_items\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_process_steps\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_handover_items\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_checks_items\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_related\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_social_v\`;`)
  await db.run(sql`DROP TABLE \`service_ai_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`service_ai_scope_items\`;`)
  await db.run(sql`DROP TABLE \`service_ai_situations_items\`;`)
  await db.run(sql`DROP TABLE \`service_ai_tools_items\`;`)
  await db.run(sql`DROP TABLE \`service_ai_process_steps\`;`)
  await db.run(sql`DROP TABLE \`service_ai_handover_items\`;`)
  await db.run(sql`DROP TABLE \`service_ai_checks_items\`;`)
  await db.run(sql`DROP TABLE \`service_ai_related\`;`)
  await db.run(sql`DROP TABLE \`service_ai_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`service_ai_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`service_ai_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`service_ai_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`service_ai_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`service_ai\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_scope_items_tags\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_scope_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_situations_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_tools_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_process_steps\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_handover_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_checks_items\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_related\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_faqs_groups_questions\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_faqs_groups\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_pricing_plans_includes\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_pricing_plans\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v_version_pricing_factors\`;`)
  await db.run(sql`DROP TABLE \`_service_ai_v\`;`)
  await db.run(sql`DROP TABLE \`navigation_services_groups\`;`)
  await db.run(sql`DROP TABLE \`navigation_services\`;`)
  await db.run(sql`DROP TABLE \`navigation_company_items\`;`)
  await db.run(sql`DROP TABLE \`navigation_company\`;`)
  await db.run(sql`DROP TABLE \`navigation_header\`;`)
  await db.run(sql`DROP TABLE \`navigation_footer\`;`)
  await db.run(sql`DROP TABLE \`navigation\`;`)
  await db.run(sql`DROP TABLE \`navigation_rels\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_version_services_groups\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_version_services\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_version_company_items\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_version_company\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_version_header\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_version_footer\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v\`;`)
  await db.run(sql`DROP TABLE \`_navigation_v_rels\`;`)
  await db.run(sql`DROP TABLE \`settings_enquiries_hints\`;`)
  await db.run(sql`DROP TABLE \`settings_stats\`;`)
  await db.run(sql`DROP TABLE \`settings\`;`)
  await db.run(sql`DROP TABLE \`_settings_v_version_enquiries_hints\`;`)
  await db.run(sql`DROP TABLE \`_settings_v_version_stats\`;`)
  await db.run(sql`DROP TABLE \`_settings_v\`;`)
  await db.run(sql`DROP TABLE \`legal_privacy_sections\`;`)
  await db.run(sql`DROP TABLE \`legal_terms_sections\`;`)
  await db.run(sql`DROP TABLE \`legal\`;`)
  await db.run(sql`DROP TABLE \`_legal_v_version_privacy_sections\`;`)
  await db.run(sql`DROP TABLE \`_legal_v_version_terms_sections\`;`)
  await db.run(sql`DROP TABLE \`_legal_v\`;`)
}
