import neo4j, { Driver, Session } from 'neo4j-driver'
import * as dotenv from 'dotenv'

dotenv.config()

let driver: Driver

export function getDriver(): Driver {
  if (!driver) {
    driver = neo4j.driver(
      process.env.NEO4J_URI ?? 'bolt://localhost:7687',
      neo4j.auth.basic(
        process.env.NEO4J_USER ?? 'neo4j',
        process.env.NEO4J_PASSWORD ?? 'bjjgraph123'
      )
    )
  }
  return driver
}

export function getSession(): Session {
  return getDriver().session()
}

export async function closeDriver(): Promise<void> {
  if (driver) await driver.close()
}
