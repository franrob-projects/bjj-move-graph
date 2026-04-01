import express from 'express'
import cors from 'cors'
import path from 'path'
import * as dotenv from 'dotenv'
import positionsRouter  from './routes/positions'
import techniquesRouter from './routes/techniques'
import analysisRouter   from './routes/analysis'

dotenv.config()

const app  = express()
const PORT = parseInt(process.env.PORT ?? '3000', 10)

app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, '../../public')))

app.use('/positions',  positionsRouter)
app.use('/techniques', techniquesRouter)
app.use('/analysis',   analysisRouter)

app.get('/health', (_req, res) => res.json({ status: 'ok' }))

// Catch-all: serve the visualisation UI
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../../public/index.html'))
})

app.listen(PORT, () => {
  console.log(`\n🥋 BJJ Move Graph API running at http://localhost:${PORT}`)
  console.log(`   Graph visualisation  → http://localhost:${PORT}`)
  console.log(`   Neo4j browser        → http://localhost:7474\n`)
})

export default app
