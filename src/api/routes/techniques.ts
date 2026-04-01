import { Router, Request, Response } from 'express'
import { getSession } from '../../db/driver'
import { getMostFrequentTechniques, getMostConnectedTechniques } from '../../queries/mostFrequent'

const router = Router()

// GET /techniques — all techniques, optionally filtered by type
router.get('/', async (req: Request, res: Response) => {
  const session = getSession()
  try {
    const type = req.query.type as string | undefined
    const typeFilter = type ? 'WHERE t.type = $type' : ''
    const result = await session.run(
      `MATCH (t:Technique) ${typeFilter}
       RETURN t ORDER BY t.competition_frequency DESC`,
      { type: type ?? null }
    )
    res.json(result.records.map(r => r.get('t').properties))
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

// GET /techniques/most-frequent?type=submission&limit=10
router.get('/most-frequent', async (req: Request, res: Response) => {
  try {
    const type  = req.query.type as string | undefined
    const limit = parseInt(req.query.limit as string) || 10
    const techniques = await getMostFrequentTechniques(type, limit)
    res.json(techniques)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

// GET /techniques/most-connected?limit=10
router.get('/most-connected', async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10
    const techniques = await getMostConnectedTechniques(limit)
    res.json(techniques)
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
})

// GET /techniques/:id — single technique with its chains and counters
router.get('/:id', async (req: Request, res: Response) => {
  const session = getSession()
  try {
    const result = await session.run(
      `MATCH (t:Technique {id: $id})
       OPTIONAL MATCH (t)-[c:CHAINS_INTO]->(next:Technique)
       OPTIONAL MATCH (t)-[cnt:COUNTERS]->(countered:Technique)
       OPTIONAL MATCH (pos:Position)-[:AVAILABLE_FROM]->(t)
       RETURN t,
              collect(DISTINCT {technique: next.name, frequency: c.frequency, notes: c.notes}) AS chains,
              collect(DISTINCT {technique: countered.name, frequency: cnt.frequency})           AS counters,
              collect(DISTINCT pos.name) AS available_from`,
      { id: req.params.id }
    )
    if (result.records.length === 0) return res.status(404).json({ error: 'Technique not found' })
    const rec = result.records[0]
    res.json({
      ...rec.get('t').properties,
      chains_into:    rec.get('chains').filter((c: { technique: string }) => c.technique),
      counters:       rec.get('counters').filter((c: { technique: string }) => c.technique),
      available_from: rec.get('available_from').filter(Boolean),
    })
  } catch (err) {
    res.status(500).json({ error: String(err) })
  } finally {
    await session.close()
  }
})

export default router
