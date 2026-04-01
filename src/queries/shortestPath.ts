import { getSession } from '../db/driver'

/**
 * Find the shortest path between two positions through any technique transitions.
 * Useful for understanding how many moves it takes to get from e.g. closed-guard to back-control.
 */
export async function shortestPath(fromPositionId: string, toPositionId: string) {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (start:Position {id: $fromPositionId}),
             (end:Position   {id: $toPositionId})
       MATCH path = shortestPath((start)-[*..10]-(end))
       RETURN [node IN nodes(path) | coalesce(node.name, '')] AS nodeNames,
              [rel  IN relationships(path) | type(rel)]        AS relTypes,
              length(path) AS pathLength`,
      { fromPositionId, toPositionId }
    )

    if (result.records.length === 0) return null

    const rec = result.records[0]
    return {
      from:        fromPositionId,
      to:          toPositionId,
      path_length: rec.get('pathLength').toNumber?.() ?? rec.get('pathLength'),
      node_names:  rec.get('nodeNames'),
      rel_types:   rec.get('relTypes'),
    }
  } finally {
    await session.close()
  }
}

/**
 * Find all paths from a position to a submission, up to maxDepth steps.
 * Returns up to 5 paths ordered by length.
 */
export async function pathsToSubmission(fromPositionId: string, maxDepth = 6) {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (start:Position {id: $fromPositionId})
       MATCH path = (start)-[*1..${maxDepth}]->(sub:Technique {type: 'submission'})
       RETURN [node IN nodes(path) | coalesce(node.name, '')] AS nodeNames,
              sub.name AS submission,
              sub.competition_frequency AS submission_frequency,
              length(path) AS pathLength
       ORDER BY pathLength ASC, sub.competition_frequency DESC
       LIMIT 5`,
      { fromPositionId }
    )

    return result.records.map(rec => ({
      submission:            rec.get('submission'),
      submission_frequency:  rec.get('submission_frequency').toNumber?.() ?? rec.get('submission_frequency'),
      path_length:           rec.get('pathLength').toNumber?.() ?? rec.get('pathLength'),
      node_names:            rec.get('nodeNames'),
    }))
  } finally {
    await session.close()
  }
}
