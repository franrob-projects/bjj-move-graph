import { Router, Request, Response } from 'express'
import { getSession } from '../../db/driver'
import { shortestPath } from '../../queries/shortestPath'
import { getTopSubmissionChains } from '../../queries/mostFrequent'

const router = Router()

// GET /analysis/graph — full graph for visualisation (nodes + edges)
router.get('/graph', async (_req: Request, res: Response) => {
  const session = getSession()
  try {
    const nodesResult = await session.run(
      `MATCH (n) WHERE n:Position OR n:Technique
       RETURN n, labels(n)[0] AS label`
    )
    const edgesResult = await session.run(
      `MATCH (a)-[r]->(b)
       WHERE (a:Position OR a:Technique) AND (b:Position OR b:Technique)
       RETURN id(a) AS from, id(b) AS to,
              type(r) AS type,
              coalesce(r.frequency, r.setup_frequency, 0) AS weight,
              coalesce(r.notes, '') AS notes`
    )

    const nodes = nodesResult.records.map(rec => {
      const node = rec.get('n')
      return {
        id:    node.identity.toNumber(),
        label: rec.get('label'),
        ...node.properties,
      }
    })

    const edges = edgesResult.records.map(rec => ({
      from:   rec.get('from').toNumber(),
      to:     rec.get('to').toNumber(),
      type:   rec.get('type'),
      weight: rec.get('weight').toNumber?.() ?? rec.get('weight'),
      notes:  rec.get('notes'),
    }))

    res.json({ nodes, edges })
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

// GET /analysis/path?from=closed-guard&to=back-control
router.get('/path', async (req: Request, res: Response) => {
  const { from, to } = req.query
  if (!from || !to) return res.status(400).json({ error: 'from and to position IDs are required' })
  try {
    const path = await shortestPath(from as string, to as string)
    if (!path) return res.status(404).json({ error: 'No path found between these positions' })
    res.json(path)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

// GET /analysis/submission-chains?limit=10
router.get('/submission-chains', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10
    const chains = await getTopSubmissionChains(limit)
    res.json(chains)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

// GET /analysis/sector-stats — breakdown of technique types
router.get('/sector-stats', async (_req: Request, res: Response) => {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (t:Technique)
       RETURN t.type AS type,
              count(t) AS count,
              avg(t.competition_frequency) AS avg_frequency,
              max(t.competition_frequency) AS max_frequency
       ORDER BY avg_frequency DESC`
    )
    res.json(result.records.map(rec => ({
      type:          rec.get('type'),
      count:         rec.get('count').toNumber?.()         ?? rec.get('count'),
      avg_frequency: Math.round(rec.get('avg_frequency')),
      max_frequency: rec.get('max_frequency').toNumber?.() ?? rec.get('max_frequency'),
    })))
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

// GET /analysis/position-connectivity — positions ranked by how many techniques they offer
router.get('/position-connectivity', async (_req: Request, res: Response) => {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (p:Position)
       OPTIONAL MATCH (p)-[:AVAILABLE_FROM]->(t:Technique)
       WITH p, count(t) AS techniqueCount, avg(t.competition_frequency) AS avgFreq
       RETURN p.name AS position,
              p.dominant AS dominant,
              techniqueCount,
              round(avgFreq) AS avg_technique_frequency
       ORDER BY techniqueCount DESC`
    )
    res.json(result.records.map(rec => ({
      position:               rec.get('position'),
      dominant:               rec.get('dominant'),
      technique_count:        rec.get('techniqueCount').toNumber?.() ?? rec.get('techniqueCount'),
      avg_technique_frequency:rec.get('avg_technique_frequency'),
    })))
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

export default router
