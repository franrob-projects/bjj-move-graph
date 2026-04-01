import { getDriver, closeDriver } from '../db/driver'
import { POSITIONS } from './data/positions'
import { TECHNIQUES } from './data/techniques'
import { AVAILABLE_FROM, TRANSITIONS_TO, CHAINS_INTO, COUNTERS } from './data/relationships'

async function clearDatabase(session: ReturnType<ReturnType<typeof getDriver>['session']>) {
  console.log('🗑️  Clearing existing data...')
  await session.run('MATCH (n) DETACH DELETE n')
}

async function createConstraints(session: ReturnType<ReturnType<typeof getDriver>['session']>) {
  console.log('📐 Creating constraints and indexes...')
  await session.run('CREATE CONSTRAINT position_id IF NOT EXISTS FOR (p:Position) REQUIRE p.id IS UNIQUE')
  await session.run('CREATE CONSTRAINT technique_id IF NOT EXISTS FOR (t:Technique) REQUIRE t.id IS UNIQUE')
}

async function seedPositions(session: ReturnType<ReturnType<typeof getDriver>['session']>) {
  console.log(`🥋 Seeding ${POSITIONS.length} positions...`)
  for (const p of POSITIONS) {
    await session.run(
      `MERGE (p:Position {id: $id})
       SET p.name        = $name,
           p.description = $description,
           p.difficulty  = $difficulty,
           p.dominant    = $dominant`,
      p
    )
  }
}

async function seedTechniques(session: ReturnType<ReturnType<typeof getDriver>['session']>) {
  console.log(`⚡ Seeding ${TECHNIQUES.length} techniques...`)
  for (const t of TECHNIQUES) {
    await session.run(
      `MERGE (t:Technique {id: $id})
       SET t.name                  = $name,
           t.type                  = $type,
           t.description           = $description,
           t.difficulty            = $difficulty,
           t.gi_only               = $gi_only,
           t.competition_frequency = $competition_frequency`,
      t
    )
  }
}

async function seedRelationships(session: ReturnType<ReturnType<typeof getDriver>['session']>) {
  console.log(`🔗 Seeding ${AVAILABLE_FROM.length} AVAILABLE_FROM relationships...`)
  for (const r of AVAILABLE_FROM) {
    await session.run(
      `MATCH (p:Position {id: $positionId}), (t:Technique {id: $techniqueId})
       MERGE (p)-[rel:AVAILABLE_FROM]->(t)
       SET rel.setup_frequency = $setup_frequency`,
      r
    )
  }

  console.log(`🔗 Seeding ${TRANSITIONS_TO.length} TRANSITIONS_TO relationships...`)
  for (const r of TRANSITIONS_TO) {
    await session.run(
      `MATCH (t:Technique {id: $techniqueId}), (p:Position {id: $positionId})
       MERGE (t)-[rel:TRANSITIONS_TO]->(p)
       SET rel.frequency = $frequency`,
      r
    )
  }

  console.log(`🔗 Seeding ${CHAINS_INTO.length} CHAINS_INTO relationships...`)
  for (const r of CHAINS_INTO) {
    await session.run(
      `MATCH (a:Technique {id: $fromId}), (b:Technique {id: $toId})
       MERGE (a)-[rel:CHAINS_INTO]->(b)
       SET rel.frequency = $frequency,
           rel.notes     = $notes`,
      r
    )
  }

  console.log(`🔗 Seeding ${COUNTERS.length} COUNTERS relationships...`)
  for (const r of COUNTERS) {
    await session.run(
      `MATCH (a:Technique {id: $fromId}), (b:Technique {id: $toId})
       MERGE (a)-[rel:COUNTERS]->(b)
       SET rel.frequency = $frequency`,
      r
    )
  }
}

async function printStats(session: ReturnType<ReturnType<typeof getDriver>['session']>) {
  const result = await session.run(`
    MATCH (n) WITH labels(n)[0] AS label, count(n) AS count RETURN label, count
    UNION
    MATCH ()-[r]->() WITH type(r) AS label, count(r) AS count RETURN label, count
    ORDER BY count DESC
  `)
  console.log('\n📊 Database summary:')
  result.records.forEach(r => {
    console.log(`   ${r.get('label').padEnd(22)} ${r.get('count')}`)
  })
}

async function main() {
  console.log('\n🥋 BJJ Move Graph — Database Seeder\n')
  const driver = getDriver()
  const session = driver.session()

  try {
    await clearDatabase(session)
    await createConstraints(session)
    await seedPositions(session)
    await seedTechniques(session)
    await seedRelationships(session)
    await printStats(session)
    console.log('\n✅ Seed complete. Open http://localhost:7474 to explore.\n')
  } catch (err) {
    console.error('❌ Seed failed:', err)
    process.exit(1)
  } finally {
    await session.close()
    await closeDriver()
  }
}

main()
