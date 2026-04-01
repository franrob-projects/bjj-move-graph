import { Router, Request, Response } from 'express'
import { getSession } from '../../db/driver'
import { getTechniquesByPosition, getPositionDanger } from '../../queries/byPosition'
import { pathsToSubmission } from '../../queries/shortestPath'

const router = Router()

// GET /positions — all positions
router.get('/', async (_req: Request, res: Response) => {
  const session = getSession()
  try {
    const result = await session.run(
      'MATCH (p:Position) RETURN p ORDER BY p.difficulty, p.name'
    )
    res.json(result.records.map(r => r.get('p').properties))
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

// GET /positions/:id — single position with technique count
router.get('/:id', async (req: Request, res: Response) => {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (p:Position {id: $id})
       OPTIONAL MATCH (p)-[:AVAILABLE_FROM]->(t:Technique)
       RETURN p, count(t) AS techniqueCount`,
      { id: req.params.id }
    )
    if (result.records.length === 0) return res.status(404).json({ error: 'Position not found' })
    const rec = result.records[0]
    res.json({
      ...rec.get('p').properties,
      technique_count: rec.get('techniqueCount').toNumber?.() ?? rec.get('techniqueCount'),
    })
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

// GET /positions/:id/techniques — techniques available from this position
router.get('/:id/techniques', async (req: Request, res: Response) => {
  try {
    const techniques = await getTechniquesByPosition(req.params.id)
    res.json(techniques)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

// GET /positions/:id/danger — submission threats from this position
router.get('/:id/danger', async (req: Request, res: Response) => {
  try {
    const threats = await getPositionDanger(req.params.id)
    res.json(threats)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

// GET /positions/:id/paths-to-submission — how to finish from this position
router.get('/:id/paths-to-submission', async (req: Request, res: Response) => {
  try {
    const maxDepth = parseInt(req.query.maxDepth as string) || 6
    const paths = await pathsToSubmission(req.params.id, maxDepth)
    res.json(paths)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

export default router
