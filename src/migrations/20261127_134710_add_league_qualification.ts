import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`leagues\` ADD \`playoff_spots\` numeric;`)
  await db.run(sql`ALTER TABLE \`leagues\` ADD \`wildcard_spots\` numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`leagues\` DROP COLUMN \`playoff_spots\`;`)
  await db.run(sql`ALTER TABLE \`leagues\` DROP COLUMN \`wildcard_spots\`;`)
}
