import { getSession } from '../db/driver'

export async function getTechniquesByPosition(positionId: string) {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (p:Position {id: $positionId})-[r:AVAILABLE_FROM]->(t:Technique)
       RETURN t, r.setup_frequency AS setup_frequency
       ORDER BY r.setup_frequency DESC`,
      { positionId }
    )
    return result.records.map(rec => ({
      ...rec.get('t').properties,
      setup_frequency: rec.get('setup_frequency').toNumber?.() ?? rec.get('setup_frequency'),
    }))
  } finally {
    await session.close()
  }
}

export async function getPositionDanger(positionId: string) {
  const session = getSession()
  try {
    // From bottom: what submissions is the bottom player exposed to?
    const result = await session.run(
      `MATCH (p:Position {id: $positionId})-[r:AVAILABLE_FROM]->(t:Technique)
       WHERE t.type = 'submission'
       RETURN t.name AS name,
              t.competition_frequency AS frequency,
              r.setup_frequency AS setup_frequency,
              t.difficulty AS difficulty
       ORDER BY r.setup_frequency DESC`,
      { positionId }
    )
    return result.records.map(rec => ({
      name:            rec.get('name'),
      frequency:       rec.get('frequency').toNumber?.() ?? rec.get('frequency'),
      setup_frequency: rec.get('setup_frequency').toNumber?.() ?? rec.get('setup_frequency'),
      difficulty:      rec.get('difficulty'),
    }))
  } finally {
    await session.close()
  }
}
