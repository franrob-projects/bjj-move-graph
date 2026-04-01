import { getSession } from '../db/driver'

export async function getMostFrequentTechniques(type?: string, limit = 10) {
  const session = getSession()
  try {
    const typeFilter = type ? 'WHERE t.type = $type' : ''
    const result = await session.run(
      `MATCH (t:Technique)
       ${typeFilter}
       RETURN t
       ORDER BY t.competition_frequency DESC
       LIMIT $limit`,
      { type: type ?? null, limit }
    )
    return result.records.map(rec => rec.get('t').properties)
  } finally {
    await session.close()
  }
}

export async function getTopSubmissionChains(limit = 10) {
  const session = getSession()
  try {
    // Find pairs of submissions that chain into each other most frequently
    const result = await session.run(
      `MATCH (a:Technique {type: 'submission'})-[r:CHAINS_INTO]->(b:Technique {type: 'submission'})
       RETURN a.name AS from_technique,
              b.name AS to_technique,
              r.frequency AS frequency,
              r.notes AS notes,
              a.competition_frequency AS from_freq,
              b.competition_frequency AS to_freq
       ORDER BY r.frequency DESC
       LIMIT $limit`,
      { limit }
    )
    return result.records.map(rec => ({
      from_technique: rec.get('from_technique'),
      to_technique:   rec.get('to_technique'),
      frequency:      rec.get('frequency').toNumber?.() ?? rec.get('frequency'),
      notes:          rec.get('notes'),
      from_freq:      rec.get('from_freq').toNumber?.() ?? rec.get('from_freq'),
      to_freq:        rec.get('to_freq').toNumber?.() ?? rec.get('to_freq'),
    }))
  } finally {
    await session.close()
  }
}

export async function getMostConnectedTechniques(limit = 10) {
  const session = getSession()
  try {
    // Techniques with the most in + out relationships — the "hub" moves
    const result = await session.run(
      `MATCH (t:Technique)
       OPTIONAL MATCH (t)-[out]->()
       OPTIONAL MATCH ()-[in]->(t)
       WITH t, count(DISTINCT out) AS outDegree, count(DISTINCT in) AS inDegree
       RETURN t.name AS name,
              t.type AS type,
              t.competition_frequency AS competition_frequency,
              inDegree,
              outDegree,
              inDegree + outDegree AS totalDegree
       ORDER BY totalDegree DESC
       LIMIT $limit`,
      { limit }
    )
    return result.records.map(rec => ({
      name:                  rec.get('name'),
      type:                  rec.get('type'),
      competition_frequency: rec.get('competition_frequency').toNumber?.() ?? rec.get('competition_frequency'),
      in_degree:             rec.get('inDegree').toNumber?.() ?? rec.get('inDegree'),
      out_degree:            rec.get('outDegree').toNumber?.() ?? rec.get('outDegree'),
      total_degree:          rec.get('totalDegree').toNumber?.() ?? rec.get('totalDegree'),
    }))
  } finally {
    await session.close()
  }
}
