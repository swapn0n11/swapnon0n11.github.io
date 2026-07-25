import { sql } from './db'

export async function createSchema() {
  await sql`
    CREATE TABLE IF NOT EXISTS events (
      id          SERIAL PRIMARY KEY,
      type        VARCHAR(50),
      page        VARCHAR(255),
      referrer    VARCHAR(255),
      country     VARCHAR(10),
      device      VARCHAR(20),
      browser     VARCHAR(50),
      os          VARCHAR(50),
      session_id  VARCHAR(64),
      created_at  TIMESTAMPTZ DEFAULT NOW()
    )
  `

  await sql`
    CREATE INDEX IF NOT EXISTS idx_events_page ON events(page)
  `

  await sql`
    CREATE INDEX IF NOT EXISTS idx_events_created_at ON events(created_at)
  `

  await sql`
    CREATE INDEX IF NOT EXISTS idx_events_session ON events(session_id)
  `
}